import express from 'express';
import { validateSignup, validateLogin, validateForgotPassword, validateVerifyOtp, validateResetPassword } from '../validations/authValidation.js';
import { login, signup } from '../controllers/authController.js';
import {
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../controllers/authController.js";
import { authLimiter, forgotPasswordLimiter, otpLimiter } from '../middleware/rateLimiter.js';
import { logout } from "../controllers/authController.js";


const router = express.Router();

router.post('/signup', validateSignup, authLimiter, signup);
router.post('/login', validateLogin, authLimiter, login);
router.post("/forgot-password", validateForgotPassword, forgotPasswordLimiter, forgotPassword);
router.post("/verify-otp", validateVerifyOtp, otpLimiter, verifyOtp);
router.post("/reset-password", validateResetPassword, resetPassword);
router.post("/logout", logout);
export default router;