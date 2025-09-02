import mongoose, { Schema, Document } from 'mongoose';

export interface IBorrow extends Document {
  bookId:  mongoose.Types.ObjectId;
  bookTitle: string;
  isbn: string;
  quantity: number;
  dueDate: Date;
  createdAt: Date;
}

const borrowSchema = new Schema<IBorrow>(
  {
    bookId: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
    bookTitle: { type: String, required: true },
    isbn: { type: String, required: true },
    quantity: { type: Number, required: true },
    dueDate: { type: Date, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Borrow = mongoose.model<IBorrow>('Borrow', borrowSchema);
