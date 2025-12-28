const express = require('express');
const Skill = require('../models/Skills');
const router = express.Router();



router.post('/', require('../middleware/auth'), async (req, res) => {
    try {
        const { skillName, proficiency } = req.body;

        const newSkill = new Skill({
            skillName,
            proficiency
        });


        const savedSkill = await newSkill.save();

        res.status(201).json({ skill: savedSkill, message: 'Skill added successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get single skill
router.get('/:id', async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);
        if (!skill) return res.status(404).json({ message: 'Not found' });
        res.json({ skill });
    } catch (err) {
        console.error('Error fetching skill:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Update skill
router.put('/:id', require('../middleware/auth'), async (req, res) => {
    try {
        const { skillName, proficiency } = req.body;
        const skill = await Skill.findByIdAndUpdate(req.params.id, { skillName, proficiency }, { new: true });
        res.json({ message: 'Updated', skill });
    } catch (err) {
        console.error('Error updating skill:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Delete skill
router.delete('/:id', require('../middleware/auth'), async (req, res) => {
    try {
        await Skill.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        console.error('Error deleting skill:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

module.exports = router;
