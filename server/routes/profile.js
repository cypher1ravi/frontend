const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// Create or update profile (admin)
router.post('/', require('../middleware/auth'), async (req, res) => {
    try {
        const data = { ...req.body };
        if (typeof data.taglines === 'string') {
            data.taglines = data.taglines.split(',').map(s => s.trim()).filter(Boolean);
        }

        const profile = await Profile.findOneAndUpdate({}, data, {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true,
        });

        res.json({ profile });
    } catch (error) {
        console.error('Error saving profile:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

module.exports = router;
