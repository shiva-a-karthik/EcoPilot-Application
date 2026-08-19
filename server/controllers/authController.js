const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: false, // Set to true in production with HTTPS
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.register = async (req, res) => {
    try {
        const { fullName, email, password, ownsEV, primaryUsage, preferredVehicleType, city } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'An account with this email already exists.' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            fullName,
            email,
            passwordHash,
            ownsEV: ownsEV === 'owner',
            primaryUsage,
            preferredVehicleType,
            city
        });

        // Generate JWT
        const token = generateToken(user._id);

        // Set Cookie
        res.cookie('token', token, COOKIE_OPTIONS);

        res.status(201).json({
            success: true,
            user
        });
    } catch (err) {
        console.error('Registration Error:', err);
        // Handle Mongoose validation errors gently
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages.join(', ') });
        }
        res.status(500).json({ success: false, error: 'Unable to connect to EcoPilot. Please try again.' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ success: false, error: 'Email or password is incorrect.' });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Email or password is incorrect.' });
        }

        const token = generateToken(user._id);
        res.cookie('token', token, COOKIE_OPTIONS);

        res.status(200).json({
            success: true,
            user
        });
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ success: false, error: 'Unable to connect to EcoPilot. Please try again.' });
    }
};

exports.logout = (req, res) => {
    res.cookie('token', '', { ...COOKIE_OPTIONS, maxAge: 0 });
    res.status(200).json({ success: true, message: 'Logged out successfully' });
};

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        res.status(200).json({
            success: true,
            user
        });
    } catch (err) {
        console.error('GetMe Error:', err);
        res.status(500).json({ success: false, error: 'Unable to connect to EcoPilot. Please try again.' });
    }
};
