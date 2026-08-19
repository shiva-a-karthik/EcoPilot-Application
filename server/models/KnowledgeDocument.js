const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        fileName: {
            type: String,
            required: true,
            trim: true,
        },
        fileSize: {
            type: Number, // in bytes
            required: true,
        },
        uploadDate: {
            type: Date,
            default: Date.now,
        },
        filePath: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('KnowledgeDocument', documentSchema);
