const db = require('../../config/db');

exports.getAllTours = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tours');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createTour = async (req, res) => {
    const { title, description, price, destination } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO tours (title, description, price, destination) VALUES (?, ?, ?, ?)',
            [title, description, price, destination]
        );
        res.status(201).json({ id: result.insertId, message: 'Тур додано' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteTour = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM tours WHERE id = ?', [id]);
        res.json({ message: 'Тур видалено' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.updateTour = async (req, res) => {
    const { id } = req.params;
    const { title, description, price, duration } = req.body;

    try {
       
        const [result] = await db.query(
            'UPDATE tours SET title = ?, description = ?, price = ?, duration = ? WHERE id = ?',
            [title, description, price, duration || 7, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Тур не знайдено' });
        }

        res.json({ message: 'Тур успішно оновлено' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};