const nodemailer = require('nodemailer');
const db = require('../../config/db');

const sendConfirmationEmail = async (email, details) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER, 
            pass: process.env.EMAIL_PASS  
        }
    });

    const mailOptions = {
        from: '"TRAVEL Agency" <no-reply@travel.ua>',
        to: email,
        subject: 'Ваше замовлення підтверджено! ✅',
        html: `
            <div style="font-family: Arial, sans-serif; border: 1px solid #ddd; padding: 20px; border-radius: 10px;">
                <h2 style="color: #2ecc71;">Дякуємо за покупку!</h2>
                <p>Ми отримали вашу оплату за замовлення: <b>${details.name}</b></p>
                <p>Сума: <b>${details.price} грн</b></p>
                <hr style="border: none; border-top: 1px solid #eee;" />
                <p>Ваш квиток/бронь активовано. Інформація вже в системі перевізника.</p>
                <p>Гарної подорожі!<br>Команда <b>TRAVEL</b></p>
            </div>
        `
    };

    return transporter.sendMail(mailOptions);
};

exports.processCheckout = async (req, res) => {
    const { email, itemName, price, itemId, type } = req.body;
    const userId = req.user.id; // Отримуємо ID користувача з токена (через verifyToken)

    if (!email || !itemName || !price) {
        return res.status(400).json({ success: false, error: 'Відсутні дані для оплати' });
    }

    try {

        if (type === 'bus' && itemId) {
            const [result] = await db.query(
                'UPDATE bus_tickets SET free_seats = free_seats - 1 WHERE id = ? AND free_seats > 0',
                [itemId]
            );

            if (result.affectedRows === 0) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'На жаль, вільні місця на цей рейс закінчилися.' 
                });
            }
        }

        await db.query(
            'INSERT INTO orders (user_id, item_id, item_name, item_type, total_price) VALUES (?, ?, ?, ?, ?)',
            [userId, itemId || null, itemName, type, price]
        );

        await sendConfirmationEmail(email, { name: itemName, price });
        
        res.json({ 
            success: true, 
            message: 'Оплата успішна, замовлення збережено в кабінеті та лист надіслано!' 
        });

    } catch (error) {
        console.error('Помилка в Checkout Controller:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Сталася помилка при обробці замовлення.' 
        });
    }
};


exports.getUserOrders = async (req, res) => {
    const userId = req.user.id;
    try {
        const [orders] = await db.query(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.cancelOrder = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.id;

    try {
  
        const [orders] = await db.query('SELECT * FROM orders WHERE id = ? AND user_id = ?', [id, userId]);
        
        if (orders.length === 0) {
            return res.status(404).json({ message: "Замовлення не знайдено" });
        }

        const order = orders[0];

       
        if (order.item_type === 'bus' && order.item_id) {
            await db.query('UPDATE bus_tickets SET free_seats = free_seats + 1 WHERE id = ?', [order.item_id]);
        }


        await db.query('DELETE FROM orders WHERE id = ?', [id]);
        
        res.json({ message: "Замовлення скасовано, місце повернуто (якщо це був рейс)" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};