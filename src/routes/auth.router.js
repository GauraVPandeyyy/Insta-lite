const express = require('express');
const userModel = require('../models/auth.models');
const jwt = require('jsonwebtoken');
const { registerController, loginController, userController, logOutController } = require('../controllers/auth.controller')

const router = express.Router();

router.post('/register', registerController)



router.post('/login', loginController)


router.get('/user', userController )
router.get('/logout', logOutController)

module.exports = router;