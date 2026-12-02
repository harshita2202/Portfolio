const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Contact = require('../UserModel');

router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, msg: 'Name, email, and message are required' });
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, msg: 'Database temporarily unavailable' });
  }

  try {
    const newContact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      subject: (subject && subject.trim()) || 'Portfolio Inquiry',
      message: message.trim(),
    });
    res.status(201).json({ success: true, data: newContact });
  } catch (err) {
    res.status(500).json({ success: false, msg: 'Server error', error: err.message });
  }
});

router.get('/', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, msg: 'Database temporarily unavailable' });
  }

  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: contacts.length, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, msg: 'Server error' });
  }
});

module.exports = router;
