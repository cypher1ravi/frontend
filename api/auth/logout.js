const cookie = require('cookie');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();
    res.setHeader('Set-Cookie', cookie.serialize('token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
    }));
    res.json({ message: 'Logged out' });
};