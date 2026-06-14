const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Placeholder routes for comments
router.get('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Comments route' });
});

export default router;

