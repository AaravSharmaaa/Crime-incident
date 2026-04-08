const mongoose = require('mongoose');

const remarkSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    },
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    addedAt: {
        type: Date,
        default: Date.now
    }
});

const incidentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide incident title'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please provide incident description'],
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['Theft', 'Harassment', 'Bullying', 'Cyber Crime', 'Lost Items', 'Others']
    },
    location: {
        type: String,
        required: [true, 'Please provide incident location'],
        trim: true
    },
    date: {
        type: Date,
        required: [true, 'Please provide incident date'],
        default: Date.now
    },
    severity: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    evidence: [{
        filename: String,
        originalName: String,
        path: String,
        mimetype: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    status: {
        type: String,
        enum: ['pending', 'in-review', 'resolved', 'rejected'],
        default: 'pending'
    },
    reporter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    remarks: [remarkSchema],
    isAnonymous: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Index for efficient querying
incidentSchema.index({ status: 1, category: 1, date: -1 });
incidentSchema.index({ reporter: 1 });
incidentSchema.index({ assignedTo: 1 });

module.exports = mongoose.model('Incident', incidentSchema);
