const express = require('express');
const router = express.Router();
const toursController = require('./tours.controller');
const { verifyToken, isAdmin } = require('../../middlewares/auth.middleware');

router.get('/', toursController.getAllTours);
router.put('/:id', verifyToken, isAdmin, toursController.updateTour);

router.post('/', verifyToken, isAdmin, toursController.createTour);
router.delete('/:id', verifyToken, isAdmin, toursController.deleteTour);
module.exports = router;