const connect = require('../_lib/connect');
const requireAuth = require('../../server/middleware/auth');

module.exports = async function handler(req, res) {
    await connect();
    const Project = require('../../server/models/Project');

    if (req.method === 'GET') {
        try {
            const projects = await Project.find();
            res.json({ projects });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Internal Server Error' });
        }
        return;
    }

    if (req.method === 'POST') {
        try {
            // protected
            await requireAuth(req, res, async () => {
                const { imageLink, link, description } = req.body;
                const newProject = new Project({ imageLink, link, description });
                await newProject.save();
                res.status(201).json({ project: newProject });
            });
        } catch (err) {
            console.error(err);
            if (!res.headersSent) res.status(500).json({ message: 'Internal Server Error' });
        }
        return;
    }

    res.status(405).end();
};