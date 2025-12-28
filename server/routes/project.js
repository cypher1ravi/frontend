const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const requireAuth = require('../middleware/auth');

router.post('/', requireAuth, async (req, res) => {
    const { imageLink, link, description } = req.body;

    try {
        const newProject = new Project({
            imageLink,
            link,
            description,
        });

        await newProject.save();
        res.status(201).json({ success: true, message: 'Project added successfully', project: newProject });
    } catch (error) {
        console.error('Error adding project:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// GET single project
router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Not found' });
        res.json({ project });
    } catch (err) {
        console.error('Error fetching project:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Update project
router.put('/:id', requireAuth, async (req, res) => {
    try {
        const { imageLink, link, description } = req.body;
        const project = await Project.findByIdAndUpdate(req.params.id, { imageLink, link, description }, { new: true });
        res.json({ message: 'Updated', project });
    } catch (err) {
        console.error('Error updating project:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Delete project
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        console.error('Error deleting project:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

module.exports = router;
