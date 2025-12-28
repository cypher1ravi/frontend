const express = require('express');
const router = express.Router();
const Profile = require('../../models/Profile');

router.get('/', async (req, res) => {
    try {
        const profile = await Profile.findOne() || {};
        res.json({ profile });
    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

module.exports = router;
