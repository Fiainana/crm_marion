const express = require('express');
const router = express.Router();
const { showLogin, login, logout } = require('../controllers/auth.controller');

router.get('/login', showLogin);
router.post('/login', login);
router.get('/logout', logout);

module.exports = router;
