const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Profile = require('../../server/models/Profile');

    if (req.method === 'GET') {
        try {
            const profile = await Profile.findOne() || {};
            res.json({ profile });
        } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        return;
    }

    if (req.method === 'POST') {
        await requireAuth(req, res, async () => {
            try {
                const data = { ...req.body };
                if (typeof data.taglines === 'string') {
                    data.taglines = data.taglines.split(',').map(s => s.trim()).filter(Boolean);
                }
                const profile = await Profile.findOneAndUpdate({}, data, { upsert: true, new: true });
                res.json({ profile });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    res.status(405).end();
};