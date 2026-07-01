const authService = require('../services/auth.service');
const ApiResponse = require('../utils/apiResponse');
const User = require('../models/User');

exports.registerCustomer = async (req, res, next) => {
  try {
    const result = await authService.registerCustomer(req.body);
    return ApiResponse.created(res, result, 'Customer registered successfully');
  } catch (err) { next(err); }
};

exports.registerVendor = async (req, res, next) => {
  try {
    const result = await authService.registerVendor(req.body);
    return ApiResponse.created(res, result, 'Vendor registered. Awaiting admin approval.');
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    return ApiResponse.success(res, result, 'Login successful');
  } catch (err) { next(err); }
};

exports.getMyProfile = async (req, res) => {
  return ApiResponse.success(res, { user: authService.sanitizeUser(req.user) }, 'Profile fetched');
};

exports.refreshToken = async (req, res, next) => {
  try {
    const result = await authService.refreshTokens(req.body.refreshToken);
    return ApiResponse.success(res, result, 'Tokens refreshed');
  } catch (err) { next(err); }
};

// ✅ Update profile
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name', 'phone', 'address', 'businessName', 'businessDescription'];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    return ApiResponse.success(res, { user: authService.sanitizeUser(user) }, 'Profile updated');
  } catch (err) { next(err); }
};

// ✅ Change password
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return ApiResponse.badRequest(res, 'Current and new password required');
    }
    if (newPassword.length < 6) {
      return ApiResponse.badRequest(res, 'New password must be at least 6 characters');
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) return ApiResponse.badRequest(res, 'Current password is incorrect');

    user.password = newPassword;
    await user.save();

    return ApiResponse.success(res, {}, 'Password changed successfully');
  } catch (err) { next(err); }
};
