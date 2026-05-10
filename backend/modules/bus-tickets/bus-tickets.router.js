const express = require('express');
const router = express.Router();
const busController = require('./bus-tickets.controller');

router.get('/', busController.getBusTickets);

module.exports = router;