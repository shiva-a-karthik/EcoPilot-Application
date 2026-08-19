const Maintenance = require('../models/Maintenance');

exports.getMaintenance = async (req, res) => {
    try {
        const records = await Maintenance.find({ userId: req.userId })
            .populate('vehicleId', 'manufacturer modelName registrationNumber')
            .sort({ date: 1 }); // Ascending order by date
        res.status(200).json({ success: true, records });
    } catch (err) {
        console.error('getMaintenance Error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch maintenance records' });
    }
};

exports.addMaintenance = async (req, res) => {
    try {
        const record = await Maintenance.create({
            ...req.body,
            userId: req.userId
        });
        const populatedRecord = await Maintenance.findById(record._id).populate('vehicleId', 'manufacturer modelName registrationNumber');
        res.status(201).json({ success: true, record: populatedRecord });
    } catch (err) {
        console.error('addMaintenance Error:', err);
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages.join(', ') });
        }
        res.status(500).json({ success: false, error: 'Failed to add maintenance record' });
    }
};

exports.updateMaintenance = async (req, res) => {
    try {
        const record = await Maintenance.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId },
            req.body,
            { new: true, runValidators: true }
        ).populate('vehicleId', 'manufacturer modelName registrationNumber');
        
        if (!record) {
            return res.status(404).json({ success: false, error: 'Maintenance record not found' });
        }
        res.status(200).json({ success: true, record });
    } catch (err) {
        console.error('updateMaintenance Error:', err);
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages.join(', ') });
        }
        res.status(500).json({ success: false, error: 'Failed to update maintenance record' });
    }
};

exports.deleteMaintenance = async (req, res) => {
    try {
        const record = await Maintenance.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        if (!record) {
            return res.status(404).json({ success: false, error: 'Maintenance record not found' });
        }
        res.status(200).json({ success: true, message: 'Maintenance record deleted successfully' });
    } catch (err) {
        console.error('deleteMaintenance Error:', err);
        res.status(500).json({ success: false, error: 'Failed to delete maintenance record' });
    }
};
