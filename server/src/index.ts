import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import paymentRoutes from './routes/payment';
import orderRoutes from './routes/orders';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mount the implemented routes
app.use('/api/payments', paymentRoutes);

// Placeholders for other routes
app.use('/api/auth', (req, res) => { res.json({ message: 'Auth Routes' }) });
app.use('/api/products', (req, res) => { res.json({ message: 'Product Routes' }) });
app.use('/api/categories', (req, res) => { res.json({ message: 'Category Routes' }) });
app.use('/api/orders', orderRoutes);
app.use('/api/cart', (req, res) => { res.json({ message: 'Cart Routes' }) });
app.use('/api/coupons', (req, res) => { res.json({ message: 'Coupon Routes' }) });

app.get('/', (req, res) => {
  res.send('MRM-Masala API is running 🚀');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
