import express, { Request, Response } from 'express';
import { Borrow } from '../models/Borrow';
import { Book } from '../models/Book';

export const borrowRoutes = express.Router();

// 1️⃣ Borrow a book
borrowRoutes.post('/', async (req: Request, res: Response) => {
  try {
    const { bookId, quantity, dueDate } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    if (!book.available || book.copies < quantity) {
      return res.status(400).json({ success: false, message: 'Book unavailable or not enough copies' });
    }

    book.copies -= quantity;
    if (book.copies === 0) book.available = false;
    await book.save();

    const borrow = await Borrow.create({
      bookId,
      bookTitle: book.title,
      isbn: book.isbn,
      quantity,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: 'Book borrowed successfully',
      data: borrow,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to borrow book' });
  }
});

// 2️⃣ Get borrow summary
borrowRoutes.get('/summary', async (req: Request, res: Response) => {
  try {
    const summary = await Borrow.aggregate([
      {
        $group: {
          _id: '$bookId',
          bookTitle: { $first: '$bookTitle' },
          isbn: { $first: '$isbn' },
          totalQuantityBorrowed: { $sum: '$quantity' },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      message: 'Borrow summary retrieved successfully',
      data: summary,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch borrow summary' });
  }
});
