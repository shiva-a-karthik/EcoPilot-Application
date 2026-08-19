const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        manufacturer: {
            type: String,
            required: [true, 'Manufacturer is required'],
            trim: true,
        },
        modelName: {
            type: String,
            required: [true, 'Model name is required'],
            trim: true,
        },
        registrationNumber: {
            type: String,
            required: [true, 'Registration number is required'],
            trim: true,
        },
        vehicleType: {
            type: String,
            enum: ['Car', 'Bike', 'Scooter', 'Other'],
            required: true,
        },
        batteryCapacity: {
            type: Number, // in kWh
            required: true,
            min: 1,
        },
        currentBatteryLevel: {
            type: Number, // percentage 0-100
            required: true,
            min: 0,
            max: 100,
        },
        estimatedRange: {
            type: Number, // in km (at 100%)
            required: true,
            min: 1,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
