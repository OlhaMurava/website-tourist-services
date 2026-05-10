const express = require('express');
const router = express.Router();
const checkoutController = require('./checkout.controller');
const { verifyToken } = require('../../middlewares/auth.middleware');

router.post('/process', verifyToken, checkoutController.processCheckout);


router.get('/my-orders', verifyToken, checkoutController.getUserOrders);

router.delete('/my-orders/:id', verifyToken, checkoutController.cancelOrder);

module.exports = router;