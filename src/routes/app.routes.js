const express = require('express');
const router = express.Router();
const authSession = require('../middlewares/authSession');
const { renderDashboard } = require('../controllers/app.controller');

router.get('/dashboard', authSession, renderDashboard);

module.exports = router;
