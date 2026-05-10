const db = require('../../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const [existingUser] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ error: "Цей Email вже зайнятий" });
        }

        // Хешуємо пароль
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Зберігаємо
        await db.query(
            'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, "user")',
            [username, email, hashedPassword]
        );

        res.status(201).json({ message: "Реєстрація успішна!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Помилка при реєстрації" });
    }
};


exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {

        const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        
        if (users.length === 0) {
            return res.status(401).json({ error: "Користувача не знайдено" });
        }

        const user = users[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Невірний пароль" });
        }


        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET, 
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Помилка при вході" });
    }
};