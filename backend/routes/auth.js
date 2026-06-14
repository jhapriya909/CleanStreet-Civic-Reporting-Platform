
import express from "express";
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken'); // 1. Naya Import: JWT ko seedha sign karne ke liye
const User = require('../models/User');
// const { generateToken } = require('../middleware/auth'); // GenerateToken ko ab use nahi karna hai
const { protect } = require('../middleware/auth'); // Sirf protect ko use karenge

// Hardcoded Secret for Fix (Jab .env load na ho)
const JWT_SECRET_FIX = "yeekbahutbadaaurrandomsecretpasswordhai12345";
const JWT_EXPIRE_FIX = '30d';


// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', [
 body('name').notEmpty().trim().withMessage('Name is required'),
 body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
 body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
 try {
 // Check for validation errors
const errors = validationResult(req);
if (!errors.isEmpty()) {
 return res.status(400).json({
 success: false,
 errors: errors.array()
 });
}

 const { name, username, email, password, phoneNumber, location } = req.body;

// Check if user already exists
 let user = await User.findOne({ email }); if (user) {
return res.status(400).json({
 success: false,
 message: 'User already exists with this email'
});
 }

// Check if username already exists (if provided)
 if (username) {
 const existingUsername = await User.findOne({ username });
 if (existingUsername) {
 return res.status(400).json({
success: false,
message: 'Username is already taken'
 });
 }
 }

 // Create user
 user = await User.create({
 name,
 username: username || '',
 email,
 password,
 phoneNumber: phoneNumber || '',
 location: location || ''
});

 // 2. FIX: Generate token directly using jwt.sign (Bypassing failing generateToken function)
 const token = jwt.sign({ id: user._id }, JWT_SECRET_FIX, {
 expiresIn: JWT_EXPIRE_FIX
 });

 res.status(201).json({
 success: true,
token,
 user: {
 id: user._id,
name: user.name,
 username: user.username,
email: user.email,
 phoneNumber: user.phoneNumber,
 role: user.role,
 location: user.location
 }
 });
 } catch (error) {
 console.error('Register error:', error);
 res.status(500).json({
 success: false,
 message: 'Server error during registration'
 });
 }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', [
 body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
 body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
 try {
 // Check for validation errors
 const errors = validationResult(req);
if (!errors.isEmpty()) {
return res.status(400).json({
 success: false,
 errors: errors.array()
});
}

 const { email, password } = req.body;

 // Check if user exists
 const user = await User.findOne({ email }).select('+password');
if (!user) {
 return res.status(401).json({
 success: false,
 message: 'Invalid credentials'
 });
 }

// Check if password matches
 const isMatch = await user.comparePassword(password);
 if (!isMatch) {
 return res.status(401).json({
 success: false,
 message: 'Invalid credentials'
});
 }

 // 3. FIX: Generate token directly using jwt.sign (Bypassing failing generateToken function)
 const token = jwt.sign({ id: user._id }, JWT_SECRET_FIX, {
 expiresIn: JWT_EXPIRE_FIX
 });

 res.status(200).json({
 success: true,
 token,
 user: {
 id: user._id,
 name: user.name,
 username: user.username,
 email: user.email,
 phoneNumber: user.phoneNumber,
 role: user.role,
 location: user.location
 }
});
 } catch (error) {
 console.error('Login error:', error);
 res.status(500).json({
 success: false,
message: 'Server error during login'
 });
 }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access  Private

router.get('/me', protect, async (req, res) => {
 try {
 const user = await User.findById(req.user.id);

 res.status(200).json({
 success: true,
 user: {
 id: user._id,
 name: user.name,
 username: user.username,
 email: user.email,
 phoneNumber: user.phoneNumber,
 role: user.role,
 location: user.location,
 profilePhoto: user.profilePhoto,
 createdAt: user.createdAt
 }
});
 } catch (error) {
 console.error('Get user error:', error);
 res.status(500).json({
 success: false,
 message: 'Server error'
});
 }
});

export default router;

