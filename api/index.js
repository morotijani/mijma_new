import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { syncModels } from './models/associations.js';
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profiles.js';
import postRoutes from './routes/posts.js';
import paymentRoutes from './routes/payments.js';
import clanRoutes from './routes/clans.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/clans', clanRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Mijma API is running' });
});

syncModels().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
