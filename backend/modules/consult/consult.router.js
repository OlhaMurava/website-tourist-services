const express = require('express');
const router = express.Router();
const consultController = require('./consult.controller');

router.post('/ask', consultController.getAiConsultation);

module.exports = router;