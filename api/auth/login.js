const connect = require('../_lib/connect');
const cookie = require('cookie');
const bcrypt = require('bcrypt');
const { sign } = require('../../server/utils/jwt');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    try {
        await connect();
        const User = require('../../server/models/User');
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) return res.status(401).json({ success: false, message: 'Invalid username' });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ success: false, message: 'Invalid password' });

        const token = sign({ id: user._id.toString(), username: user.username });
        res.setHeader('Set-Cookie', cookie.serialize('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
        }));

        res.json({ success: true, route: 'admin', message: `Welcome, ${user.username}!` });
    } catch (err) {
        console.error('Login error', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};