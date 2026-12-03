import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import bookRoutes from './routes/books.js';
import auth from './middleware/auth.js';

const { MONGO_URI, JWT_SECRET, CLIENT_URL = 'http://localhost:5173', PORT = 5000 } = process.env;
if (!MONGO_URI || !JWT_SECRET) {
  console.error('Set MONGO_URI and JWT_SECRET');
  process.exit(1);
}

const app = express();
app.use(cors({ origin: CLIENT_URL.split(',').map((u) => u.trim().replace(/\/$/, '')) }));
app.use(express.json());
app.get('/', (req, res) => res.send('Library API running'));
app.use('/api/auth', authRoutes);
app.use('/api/books', auth, bookRoutes);

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError' || err.type === 'entity.parse.failed')
    return res.status(400).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: 'Email already registered' });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

mongoose.connect(MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server on port ${PORT}`)))
  .catch((e) => { console.error(e.message); process.exit(1); });
