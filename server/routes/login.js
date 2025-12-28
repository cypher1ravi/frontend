const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.post('/', async (req, res) => {
    // Login route logic
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (!user) {
            res.status(401).json({ success: false, message: 'Invalid username ' });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (isPasswordValid) {
            // set JWT cookie
            const { sign } = require('../utils/jwt');
            const token = sign({ id: user._id.toString(), username: user.username });
            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
            });

            res.json({
                success: true,
                route: 'admin',
                message: `Welcome, ${user.username}!`,
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid  password' });
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

module.exports = router;
