const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { registerCustomerSchema, registerVendorSchema, loginSchema, refreshTokenSchema } = require('../validators/auth.validator');
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many login attempts. Please try again after 15 minutes.' },
});

router.post('/register/customer', validate(registerCustomerSchema), ctrl.registerCustomer);
router.post('/register/vendor', validate(registerVendorSchema), ctrl.registerVendor);
router.post('/login', loginLimiter, validate(loginSchema), ctrl.login);
router.get('/me', protect, ctrl.getMyProfile);
router.post('/refresh-token', validate(refreshTokenSchema), ctrl.refreshToken);

// ✅ New routes
router.patch('/profile', protect, ctrl.updateProfile);
router.patch('/change-password', protect, ctrl.changePassword);

module.exports = router;
