const db = require('../../config/db');

const getBusTickets = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM bus_tickets ORDER BY departure_time ASC');
        res.json(rows);
    } catch (err) {
        console.error('Помилка у bus.controller:', err);
        res.status(500).json({ error: 'Помилка сервера при отриманні квитків' });
    }
};

module.exports = { getBusTickets };