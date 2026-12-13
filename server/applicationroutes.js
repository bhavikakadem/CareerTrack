
const express = require('express');
const Application = require('./Application');
const verifyToken = require('./middleware');

const router = express.Router();

// 1. ADD APPLICATION
router.post('/', verifyToken, async (req, res) => {
    try {
        const { company, role, status, date } = req.body;

        if (!company || !role || !date) {
            return res.status(400).json({
                message: 'Company, role and date are required'
            });
        }

        const application = new Application({
            userId: req.userId,
            company,
            role,
            status: status || 'Applied',
            date
        });

        await application.save();

        res.status(201).json({
            message: 'Application added successfully',
            application
        });

    } catch (error) {
        console.error('Add Application Error:', error);

        res.status(500).json({
            message: 'Failed to add application'
        });
    }
});

// 2. GET USER APPLICATIONS
router.get('/', verifyToken, async (req, res) => {
    try {
        const applications = await Application.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json(applications);

    } catch (error) {
        console.error('Fetch Applications Error:', error);

        res.status(500).json({
            message: 'Failed to fetch applications'
        });
    }
});

// 3. UPDATE APPLICATION
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const { company, role, status, date } = req.body;

        if (!company || !role || !status || !date) {
            return res.status(400).json({
                message: 'All application fields are required'
            });
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.userId
            },
            {
                company,
                role,
                status,
                date
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }

        res.status(200).json({
            message: 'Application updated successfully',
            application
        });

    } catch (error) {
        console.error('Update Application Error:', error);

        res.status(500).json({
            message: 'Failed to update application'
        });
    }
});

// 4. DELETE APPLICATION
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }

        res.status(200).json({
            message: 'Application deleted successfully'
        });

    } catch (error) {
        console.error('Delete Application Error:', error);

        res.status(500).json({
            message: 'Failed to delete application'
        });
    }
});

module.exports = router;
