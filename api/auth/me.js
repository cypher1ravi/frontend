const connect = require('../_lib/connect');
const { verify } = require('../../server/utils/jwt');

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') return res.status(405).end();
    try {
        await connect();
        const token = (req.headers.cookie && req.headers.cookie.split(';').map(s => s.trim()).find(s => s.startsWith('token=')) || '').replace('token=', '') || null;
        if (!token) return res.status(401).json({ message: 'Unauthorized' });
        const payload = verify(token);
        res.json({ user: payload });
    } catch (err) {
        console.error('me error', err);
        res.status(401).json({ message: 'Unauthorized' });
    }
};