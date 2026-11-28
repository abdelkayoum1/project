
const express = require('express');
const router = express.Router();
const  {authorizeRoles}=require("../middlwers/authorizeRole")

const  {verifyToken}=require("../Middleware/authMiddleware")


const {
  register,
  login
} = require('../Controller/authController');

// Register
router.post('/register', register);

// Login
router.post('/login', login);

module.exports = router;
