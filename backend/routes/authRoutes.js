const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getProfile } = require('../controllers/authController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Public
router.post('/signup', registerUser);
router.post('/login', loginUser);

//  Protected Route to View profile
router.get('/profile', auth, getProfile);



module.exports = router;
