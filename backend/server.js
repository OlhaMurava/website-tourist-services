require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRouter = require('./modules/auth/auth.router');
const toursRouter = require('./modules/tours/tours.router');
const hotelsRouter = require('./modules/hotels/hotels.router');
const busRouter = require('./modules/bus-tickets/bus-tickets.router');
const checkoutRouter = require('./modules/checkout/checkout.router');
const consultRouter = require('./modules/consult/consult.router');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/consult', consultRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/bus-tickets', busRouter);
app.use('/api/auth', authRouter);
app.use('/api/tours', toursRouter);
app.use('/api/hotels', hotelsRouter);


app.get('/api/health', (req, res) => {
    res.json({ status: 'API is running' });
});

const PORT = process.env.PORT || 3006;
app.listen(PORT, () => {
    console.log(`🚀 Сервер працює на http://localhost:${PORT}`);
});