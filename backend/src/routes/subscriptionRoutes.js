const express = require('express');
const router = express.Router();
const { subscriptions } = require('../data/mockData');
const checkRole = require('../middleware/checkRole');

// update subscription status (admin only)
router.patch('/:id', checkRole('ADMIN'), (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  
  // quick validation
  if (!status || !['ACTIVE', 'SUSPENDED'].includes(status.toUpperCase())) {
    return res.status(400).json({ message: 'Status must be ACTIVE or SUSPENDED' });
  }
  
  const sub = subscriptions.find(s => s.id === id);
  if (!sub) {
    return res.status(404).json({ message: 'Subscription not found' });
  }
  
  sub.status = status.toUpperCase();
  res.json({ message: 'Updated', subscription: sub });
});

module.exports = router;
