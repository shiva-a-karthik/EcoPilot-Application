const KnowledgeDocument = require('../models/KnowledgeDocument');
const fs = require('fs');
const path = require('path');

exports.getDocuments = async (req, res) => {
    try {
        const documents = await KnowledgeDocument.find({ userId: req.userId }).sort({ uploadDate: -1 });
        res.status(200).json({ success: true, documents });
    } catch (err) {
        console.error('getDocuments Error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch documents' });
    }
};

exports.uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No file uploaded' });
        }

        const document = await KnowledgeDocument.create({
            userId: req.userId,
            fileName: req.file.originalname,
            fileSize: req.file.size,
            filePath: `/uploads/knowledge/${req.file.filename}`
        });

        res.status(201).json({ success: true, document });
    } catch (err) {
        console.error('uploadDocument Error:', err);
        res.status(500).json({ success: false, error: 'Failed to upload document' });
    }
};

exports.deleteDocument = async (req, res) => {
    try {
        const document = await KnowledgeDocument.findOne({ _id: req.params.id, userId: req.userId });
        if (!document) {
            return res.status(404).json({ success: false, error: 'Document not found' });
        }

        // Delete physical file
        const fullPath = path.join(__dirname, '../../public', document.filePath);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
        }

        // Delete from DB
        await KnowledgeDocument.findByIdAndDelete(document._id);

        res.status(200).json({ success: true, message: 'Document deleted successfully' });
    } catch (err) {
        console.error('deleteDocument Error:', err);
        res.status(500).json({ success: false, error: 'Failed to delete document' });
    }
};
