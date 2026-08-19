const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Maintenance = require('../models/Maintenance');
const KnowledgeDocument = require('../models/KnowledgeDocument');

exports.getStats = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Forbidden: Admin access required' });
        }

        const totalUsers = await User.countDocuments();
        const totalVehicles = await Vehicle.countDocuments();
        const totalMaintenance = await Maintenance.countDocuments();
        const totalDocuments = await KnowledgeDocument.countDocuments();
        // Trips module is future scope, so return 0 for now or placeholder
        const totalTrips = 0;

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalVehicles,
                totalMaintenance,
                totalDocuments,
                totalTrips
            }
        });
    } catch (err) {
        console.error('getStats Error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch admin stats' });
    }
};
