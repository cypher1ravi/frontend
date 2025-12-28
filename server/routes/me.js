const express = require('express');
const router = express.Router();

const { verify } = require('../utils/jwt');

router.get('/', (req, res) => {
    try {
        const token = (req.cookies && req.cookies.token) || req.headers['authorization'] && req.headers['authorization'].split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const payload = verify(token);
        res.json({ user: payload });
    } catch (err) {
        console.error('Error verifying token', err);
        res.status(401).json({ message: 'Unauthorized' });
    }
});

module.exports = router;
