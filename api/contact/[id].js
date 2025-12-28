const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Contact = require('../../server/models/Contact');
    const { id } = req.query || {};

    if (req.method === 'DELETE') {
        await requireAuth(req, res, async () => {
            try {
                await Contact.findByIdAndDelete(id);
                res.json({ message: 'Deleted' });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    if (req.method === 'PUT') {
        await requireAuth(req, res, async () => {
            try {
                const msg = await Contact.findByIdAndUpdate(id, { read: true }, { new: true });
                res.json({ message: 'Marked read', msg });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    res.status(405).end();
};