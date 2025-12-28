const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Project = require('../../server/models/Project');
    const { id } = req.query || {};

    if (req.method === 'GET') {
        try {
            const project = await Project.findById(id);
            if (!project) return res.status(404).json({ message: 'Not found' });
            res.json({ project });
        } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        return;
    }

    if (req.method === 'PUT') {
        await requireAuth(req, res, async () => {
            try {
                const { imageLink, link, description } = req.body;
                const project = await Project.findByIdAndUpdate(id, { imageLink, link, description }, { new: true });
                res.json({ project });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    if (req.method === 'DELETE') {
        await requireAuth(req, res, async () => {
            try {
                await Project.findByIdAndDelete(id);
                res.json({ message: 'Deleted' });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    res.status(405).end();
};