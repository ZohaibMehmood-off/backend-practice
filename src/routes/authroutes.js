const express = require('express');
const router = express.Router();
const User = require('../models/usermodel');
const authcontrol  = require('../controller/authcontrol');
// Register a new user
router.post('/register', authcontrol.registerUser);
router.get('/feed', authcontrol.getFeed);

module.exports = router;
    