const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        company: {
            type: String,
            required: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
           enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
            default: 'Applied'
        },

        date: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

const Application =
    mongoose.models.Application ||
    mongoose.model('Application', applicationSchema);

module.exports = Application;