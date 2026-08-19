const Vehicle = require('../models/Vehicle');

exports.getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, vehicles });
    } catch (err) {
        console.error('getVehicles Error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch vehicles' });
    }
};

exports.addVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.create({
            ...req.body,
            userId: req.userId
        });
        res.status(201).json({ success: true, vehicle });
    } catch (err) {
        console.error('addVehicle Error:', err);
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages.join(', ') });
        }
        res.status(500).json({ success: false, error: 'Failed to add vehicle' });
    }
};

exports.updateVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId },
            req.body,
            { new: true, runValidators: true }
        );
        if (!vehicle) {
            return res.status(404).json({ success: false, error: 'Vehicle not found' });
        }
        res.status(200).json({ success: true, vehicle });
    } catch (err) {
        console.error('updateVehicle Error:', err);
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages.join(', ') });
        }
        res.status(500).json({ success: false, error: 'Failed to update vehicle' });
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        if (!vehicle) {
            return res.status(404).json({ success: false, error: 'Vehicle not found' });
        }
        res.status(200).json({ success: true, message: 'Vehicle deleted successfully' });
    } catch (err) {
        console.error('deleteVehicle Error:', err);
        res.status(500).json({ success: false, error: 'Failed to delete vehicle' });
    }
};
