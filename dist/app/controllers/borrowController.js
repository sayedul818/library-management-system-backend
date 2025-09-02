"use strict";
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
exports.borrowRoutes = void 0;
const express_1 = __importDefault(require("express"));
const Borrow_js_1 = require("../models/Borrow.js");
const Book_js_1 = require("../models/Book.js");
exports.borrowRoutes = express_1.default.Router();
// 1️⃣ Borrow a book
exports.borrowRoutes.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { bookId, quantity, dueDate } = req.body;
        const book = yield Book_js_1.Book.findById(bookId);
        if (!book) {
            return res.status(404).json({ success: false, message: 'Book not found' });
        }
        if (!book.available || book.copies < quantity) {
            return res.status(400).json({ success: false, message: 'Book unavailable or not enough copies' });
        }
        book.copies -= quantity;
        if (book.copies === 0)
            book.available = false;
        yield book.save();
        const borrow = yield Borrow_js_1.Borrow.create({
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
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to borrow book' });
    }
}));
// 2️⃣ Get borrow summary
exports.borrowRoutes.get('/summary', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const summary = yield Borrow_js_1.Borrow.aggregate([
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
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch borrow summary' });
    }
}));
