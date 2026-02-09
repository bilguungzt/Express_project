const express = require('express');
const router = express.Router();
const { users, subscriptions } = require('../data/mockData');

// get all users
router.get('/', (req, res) => {
  res.json(users);
});

// get subscriptions for a user
router.get('/:id/subscriptions', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  
  const subs = subscriptions.filter(s => s.userId === userId);
  res.json(subs);
});

module.exports = router;
