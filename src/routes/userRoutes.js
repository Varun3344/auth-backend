// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getMe } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/users/me
router.get('/me', protect, getMe);

module.exports = router;
