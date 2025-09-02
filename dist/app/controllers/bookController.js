"use strict";
// import  express, { Request, Response } from 'express';
// import type { IBook } from '../models/Book.js';
// import { Book } from "../models/Book.js"; // actual runtime import
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.booksRoutes = void 0;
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
const express_1 = __importDefault(require("express"));
const Book_1 = require("../models/Book"); // actual runtime import
exports.booksRoutes = express_1.default.Router();
// 1️⃣ Create a new book
exports.booksRoutes.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = req.body;
        const book = yield Book_1.Book.create(body);
        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: book,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to create book' });
    }
}));
// 2️⃣ Get all books (with optional filter, sort, limit)
exports.booksRoutes.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { filter, sortBy = 'createdAt', sort = 'desc', limit = '10' } = req.query;
        const query = {};
        if (filter)
            query.genre = filter;
        const books = yield Book_1.Book.find(query)
            .sort({ [sortBy]: sort === 'asc' ? 1 : -1 })
            .limit(Number(limit));
        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch books' });
    }
}));
// 3️⃣ Get a single book by ID
exports.booksRoutes.get('/:bookId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const book = yield Book_1.Book.findById(req.params.bookId);
        if (!book)
            return res.status(404).json({ success: false, message: 'Book not found' });
        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch book' });
    }
}));
// 4️⃣ Update a book by ID
exports.booksRoutes.patch('/:bookId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const updatedBook = yield Book_1.Book.findByIdAndUpdate(req.params.bookId, req.body, { new: true });
        if (!updatedBook)
            return res.status(404).json({ success: false, message: 'Book not found' });
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: updatedBook,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to update book' });
    }
}));
// 5️⃣ Delete a book by ID
exports.booksRoutes.delete('/:bookId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const deletedBook = yield Book_1.Book.findByIdAndDelete(req.params.bookId);
        if (!deletedBook)
            return res.status(404).json({ success: false, message: 'Book not found' });
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: null,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to delete book' });
    }
}));
