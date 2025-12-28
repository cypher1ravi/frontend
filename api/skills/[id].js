const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Skill = require('../../server/models/Skills');
    const { id } = req.query || {};

    if (req.method === 'GET') {
        try {
            const skill = await Skill.findById(id);
            if (!skill) return res.status(404).json({ message: 'Not found' });
            res.json({ skill });
        } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        return;
    }

    if (req.method === 'PUT') {
        await requireAuth(req, res, async () => {
            try {
                const { skillName, proficiency } = req.body;
                const skill = await Skill.findByIdAndUpdate(id, { skillName, proficiency }, { new: true });
                res.json({ skill });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    if (req.method === 'DELETE') {
        await requireAuth(req, res, async () => {
            try {
                await Skill.findByIdAndDelete(id);
                res.json({ message: 'Deleted' });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    res.status(405).end();
};