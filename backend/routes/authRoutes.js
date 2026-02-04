const express = require('express');
const router = express.Router();
const {
    loginUser,
    registerUser,
    logoutUser,
    refreshToken,
} = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware'); // For future protected routes
const { check } = require('express-validator');

// Validation middleware could be added here
const validateSignup = [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 })
];

const validateLogin = [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
];

// Routes
router.post('/signup', validateSignup, (req, res, next) => {
    // Check validation results
    const { validationResult } = require('express-validator');
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}, registerUser);

router.post('/login', validateLogin, (req, res, next) => {
    const { validationResult } = require('express-validator');
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}, loginUser);

router.post('/logout', logoutUser);
router.post('/refresh', refreshToken);

module.exports = router;
