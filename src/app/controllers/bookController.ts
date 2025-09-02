// import  express, { Request, Response } from 'express';
// import type { IBook } from '../models/Book.js';
// import { Book } from "../models/Book.js"; // actual runtime import

// export const booksRoutes = express.Router();
// // GET all books
// export const getBooks = async (req: Request, res: Response) => {
//   try {
//     const books = await Book.find();
//     res.json(books);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch books' });
//   }
// };

// // GET single book by ID
// export const getBookById = async (req: Request, res: Response) => {
//   try {
//     const book = await Book.findById(req.params.id);
//     if (!book) return res.status(404).json({ message: 'Book not found' });
//     res.json(book);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch book' });
//   }
// };

// // CREATE new book
// export const createBook = async (req: Request, res: Response) => {
//   try {
//     const newBook: IBook = await Book.create(req.body);
//     res.status(201).json(newBook);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to create book' });
//   }
// };

// // UPDATE book
// export const updateBook = async (req: Request, res: Response) => {
//   try {
//     const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updatedBook) return res.status(404).json({ message: 'Book not found' });
//     res.json(updatedBook);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to update book' });
//   }
// };

// // DELETE book
// export const deleteBook = async (req: Request, res: Response) => {
//   try {
//     const deletedBook = await Book.findByIdAndDelete(req.params.id);
//     if (!deletedBook) return res.status(404).json({ message: 'Book not found' });
//     res.json({ message: 'Book deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to delete book' });
//   }
// };


import  express, { Request, Response } from 'express';
import { IBook } from '../models/Book';
import { Book } from "../models/Book"; // actual runtime import

export const booksRoutes = express.Router();

// 1️⃣ Create a new book
booksRoutes.post('/', async (req: Request, res: Response) => {
  try {
    const body: IBook = req.body;
    const book = await Book.create(body);

    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: book,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to create book' });
  }
});

// 2️⃣ Get all books (with optional filter, sort, limit)
booksRoutes.get('/', async (req: Request, res: Response) => {
  try {
    const { filter, sortBy = 'createdAt', sort = 'desc', limit = '10' } = req.query;

    const query: any = {};
    if (filter) query.genre = filter;

    const books = await Book.find(query)
      .sort({ [sortBy as string]: sort === 'asc' ? 1 : -1 })
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      message: 'Books retrieved successfully',
      data: books,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch books' });
  }
});

// 3️⃣ Get a single book by ID
booksRoutes.get('/:bookId', async (req: Request, res: Response) => {
  try {
    const book = await Book.findById(req.params.bookId);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });

    res.status(200).json({
      success: true,
      message: 'Book retrieved successfully',
      data: book,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch book' });
  }
});

// 4️⃣ Update a book by ID
booksRoutes.patch('/:bookId', async (req: Request, res: Response) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.bookId, req.body, { new: true });
    if (!updatedBook) return res.status(404).json({ success: false, message: 'Book not found' });

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update book' });
  }
});

// 5️⃣ Delete a book by ID
booksRoutes.delete('/:bookId', async (req: Request, res: Response) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.bookId);
    if (!deletedBook) return res.status(404).json({ success: false, message: 'Book not found' });

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: null,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete book' });
  }
});
