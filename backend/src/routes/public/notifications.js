const express = require('express');
const router = express.Router();
const Notification = require('../../models/Notification');

// Get latest active notifications (for homepage)
router.get('/', async (req, res) => {
  try {
    const limit = Number.parseInt(req.query.limit, 10);
    const query = Notification.find({ isActive: true })
      .sort({ date: -1, createdAt: -1, _id: -1 })
      .select('title category link date');
    if (Number.isInteger(limit) && limit > 0) query.limit(limit);
    const notifications = await query;
    
    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ message: 'Error fetching notifications' });
  }
});

module.exports = router;
