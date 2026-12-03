import { Router } from 'express';
import Book from '../models/Book.js';

const router = Router();
const pick = ({ title, author, category, status } = {}) => ({ title, author, category, status });

router.get('/', async (req, res, next) => {
  try {
    const q = String(req.query.search || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(q, 'i');
    res.json(await Book.find(q ? { $or: [{ title: re }, { author: re }] } : {}).sort('-createdAt'));
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try { res.status(201).json(await Book.create(pick(req.body))); } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const data = Object.fromEntries(Object.entries(pick(req.body)).filter(([, v]) => v !== undefined));
    const book = await Book.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    book ? res.json(book) : res.status(404).json({ message: 'Book not found' });
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    book ? res.json({ message: 'Deleted' }) : res.status(404).json({ message: 'Book not found' });
  } catch (e) { next(e); }
});

export default router;
