const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const requireAuth = require('../middleware/auth');

// Public: create contact message
router.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const contact = new Contact({ name, email, subject, message });
        await contact.save();
        res.status(201).json({ message: 'Message received' });
    } catch (err) {
        console.error('Error saving contact:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Admin: get all messages
router.get('/', requireAuth, async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 });
        res.json({ messages });
    } catch (err) {
        console.error('Error fetching messages:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Admin: delete message
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        console.error('Error deleting message:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Admin: mark as read
router.put('/:id/read', requireAuth, async (req, res) => {
    try {
        const msg = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
        res.json({ message: 'Marked as read', msg });
    } catch (err) {
        console.error('Error updating message:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

module.exports = router;