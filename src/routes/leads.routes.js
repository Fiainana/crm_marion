const express = require('express');
const router = express.Router();

const authSession = require('../middlewares/authSession');
const { renderLeadsPage } = require('../controllers/leads.controller');

router.get('/', authSession, renderLeadsPage);

module.exports = router;
