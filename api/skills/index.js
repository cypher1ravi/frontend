const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Skill = require('../../server/models/Skills');

    if (req.method === 'GET') {
        try {
            const skills = await Skill.find();
            res.json({ skills });
        } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        return;
    }

    if (req.method === 'POST') {
        await requireAuth(req, res, async () => {
            try {
                const { skillName, proficiency } = req.body;
                const newSkill = new Skill({ skillName, proficiency });
                await newSkill.save();
                res.status(201).json({ skill: newSkill });
            } catch (err) { console.error(err); res.status(500).json({ message: 'Internal Server Error' }); }
        });
        return;
    }

    res.status(405).end();
};