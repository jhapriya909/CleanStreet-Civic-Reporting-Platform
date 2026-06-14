const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Placeholder routes for users
router.get('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Users route' });
});

export default router;

