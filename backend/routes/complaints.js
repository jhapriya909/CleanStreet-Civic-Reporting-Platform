const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Complaint = require('../models/Complaint');
const AdminLog = require('../models/AdminLog');

// @route   GET /api/complaints
// @desc    Get all complaints
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, priority } = req.query;
    
    let query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const complaints = await Complaint.find(query)
      .populate('user_id', 'name email')
      .populate('assigned_to', 'name')
      .sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/complaints/user
// @desc    Get logged in user's complaints
// @access  Private
router.get('/user', protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user_id: req.user.id })
      .sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });
  } catch (error) {
    console.error('Get user complaints error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/complaints
// @desc    Create a new complaint
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, address, priority, location_coords } = req.body;

    const complaint = await Complaint.create({
      user_id: req.user.id,
      title,
      description,
      address,
      priority: priority || 'medium',
      location_coords: location_coords || { type: 'Point', coordinates: [0, 0] }
    });

    res.status(201).json({
      success: true,
      complaint
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/complaints/:id
// @desc    Update complaint
// @access  Private (Admin/Volunteer)
router.put('/:id', protect, authorize('admin', 'volunteer'), async (req, res) => {
  try {
    let complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }

    complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    // Log admin action
    await AdminLog.create({
      user_id: req.user.id,
      action: 'Updated complaint',
      details: { complaint_id: complaint._id, changes: req.body }
    });

    res.status(200).json({
      success: true,
      complaint
    });
  } catch (error) {
    console.error('Update complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/complaints/:id
// @desc    Delete complaint
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }

    await complaint.deleteOne();

    // Log admin action
    await AdminLog.create({
      user_id: req.user.id,
      action: 'Deleted complaint',
      details: { complaint_id: req.params.id }
    });

    res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully'
    });
  } catch (error) {
    console.error('Delete complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/complaints/stats
// @desc    Get complaint statistics
// @access  Private
router.get('/stats/overview', protect, async (req, res) => {
  try {
    const userId = req.user.id;

    const stats = await Complaint.aggregate([
      { $match: { user_id: userId } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalIssues = await Complaint.countDocuments({ user_id: userId });
    const pending = stats.find(s => s._id === 'received')?.count || 0;
    const inProgress = stats.find(s => s._id === 'in_review')?.count || 0;
    const resolved = stats.find(s => s._id === 'resolved')?.count || 0;

    res.status(200).json({
      success: true,
      stats: {
        totalIssues,
        pending,
        inProgress,
        resolved
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

export default router;

