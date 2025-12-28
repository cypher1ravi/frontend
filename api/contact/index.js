const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Contact = require('../../server/models/Contact');

    if (req.method === 'POST') {
        try {
            const { name, email, subject, message } = req.body;
            const contact = new Contact({ name, email, subject, message });
            await contact.save();
            res.status(201).json({ message: 'Message received' });
        } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        return;
    }

    if (req.method === 'GET') {
        await requireAuth(req, res, async () => {
            try {
                const messages = await Contact.find().sort({ createdAt: -1 });
                res.json({ messages });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    res.status(405).end();
};