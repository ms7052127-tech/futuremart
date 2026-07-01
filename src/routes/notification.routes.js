const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const {
  getUnreadCount,
  getUserNotifications,
  markAllRead,
  markOneRead,
} = require('../services/notification.service');
const ApiResponse = require('../utils/apiResponse');

// Get all notifications
router.get('/', protect, async (req, res, next) => {
  try {
    const notifications = await getUserNotifications(req.user._id);
    return ApiResponse.success(res, notifications, 'Notifications fetched');
  } catch (err) { next(err); }
});

// Get unread count
router.get('/unread-count', protect, async (req, res, next) => {
  try {
    const count = await getUnreadCount(req.user._id);
    return ApiResponse.success(res, { count }, 'Unread count fetched');
  } catch (err) { next(err); }
});

// Mark all as read
router.patch('/mark-all-read', protect, async (req, res, next) => {
  try {
    await markAllRead(req.user._id);
    return ApiResponse.success(res, {}, 'All marked as read');
  } catch (err) { next(err); }
});

// Mark one as read
router.patch('/:id/read', protect, async (req, res, next) => {
  try {
    await markOneRead(req.params.id, req.user._id);
    return ApiResponse.success(res, {}, 'Marked as read');
  } catch (err) { next(err); }
});

module.exports = router;
