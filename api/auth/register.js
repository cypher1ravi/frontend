const connect = require('../_lib/connect');
const cookie = require('cookie');
const bcrypt = require('bcrypt');
const { sign } = require('../../server/utils/jwt');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    try {
        await connect();
        const User = require('../../server/models/User');

        const { username, password, secretKeyEntered } = req.body;
        const secretKey = 'cypher#';

        if (secretKey !== secretKeyEntered) return res.status(401).json({ message: 'Unauthorized: Secret Key is incorrect' });

        const existingUser = await User.findOne({ username });
        if (existingUser) return res.status(409).json({ message: 'Username already exists' });

        const hashed = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashed });
        await newUser.save();

        const token = sign({ id: newUser._id.toString(), username: newUser.username });
        res.setHeader('Set-Cookie', cookie.serialize('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: '/',
        }));

        res.status(201).json({ message: 'User registered', route: 'admin' });
    } catch (err) {
        console.error('Register error', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};