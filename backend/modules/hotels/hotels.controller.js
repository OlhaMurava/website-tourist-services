const db = require('../../config/db');


exports.getAllHotels = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM hotels');
        res.json(rows);
    } catch (err) {
        console.error('Помилка в hotels.controller:', err);
        res.status(500).json({ error: 'Помилка сервера при отриманні готелів' });
    }
};

exports.updateHotel = async (req, res) => {
    const { id } = req.params;
    const { name, location, price_per_night, description } = req.body;

    try {
        const [result] = await db.query(
            'UPDATE hotels SET name = ?, location = ?, price_per_night = ?, description = ? WHERE id = ?',
            [name, location, price_per_night, description, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Готель не знайдено" });
        }

        res.json({ message: "Дані готелю оновлено! 🏨" });
    } catch (err) {
        console.error('Помилка оновлення готелю:', err);
        res.status(500).json({ error: err.message });
    }
};