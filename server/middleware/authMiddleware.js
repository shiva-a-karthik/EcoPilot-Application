const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // Expect the token in HTTP-only cookie named 'token'
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ success: false, error: 'Unauthorized: No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (err) {
        return res.status(401).json({ success: false, error: 'Unauthorized: Invalid or expired token' });
    }
};

module.exports = authMiddleware;
