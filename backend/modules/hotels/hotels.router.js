const express = require('express');
const router = express.Router();
const db = require('../../config/db'); 
const { verifyToken, isAdmin } = require('../../middlewares/auth.middleware');
const hotelsController = require('./hotels.controller');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM hotels');
        res.json(rows);
    } catch (err) {
        console.error('Помилка в hotels.router:', err);
        res.status(500).json({ error: 'Помилка сервера при завантаженні готелів' });
    }
});

router.put('/:id', verifyToken, isAdmin, hotelsController.updateHotel);

module.exports = router;