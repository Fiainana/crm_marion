const express = require('express');
const router = express.Router();

const webhookAuth = require('../middlewares/webhookAuth');
const { receiveElementorLead } = require('../controllers/webhook.controller');

// 🔐 TOKEN + CONTROLLER
router.post('/lead', webhookAuth, receiveElementorLead);

module.exports = router;
