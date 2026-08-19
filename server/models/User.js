const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        passwordHash: {
            type: String,
            required: [true, 'Password hash is required'],
        },
        ownsEV: {
            type: Boolean,
            required: [true, 'EV ownership status is required'],
        },
        primaryUsage: {
            type: String,
            enum: {
                values: ['Personal', 'Family', 'Business', 'Fleet'],
                message: '{VALUE} is not a valid primary usage option',
            },
            required: [true, 'Primary usage is required'],
        },
        preferredVehicleType: {
            type: String,
            enum: {
                values: ['Car', 'Bike', 'Scooter', 'Other'],
                message: '{VALUE} is not a valid vehicle type option',
            },
            required: [true, 'Preferred vehicle type is required'],
        },
        city: {
            type: String,
            trim: true,
            default: '',
        },
        role: {
            type: String,
            enum: {
                values: ['user', 'admin'],
                message: '{VALUE} is not a valid role',
            },
            default: 'user',
        },
    },
    {
        timestamps: true,
    }
);

// Prevent returning passwordHash in JSON responses by default when using res.json()
userSchema.methods.toJSON = function () {
    const user = this.toObject();
    delete user.passwordHash;
    return user;
};

const User = mongoose.model('User', userSchema);
module.exports = User;
