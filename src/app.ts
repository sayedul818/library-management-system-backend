import express, { Request, Response } from 'express';
// import { errorHandler } from './app/middlewares/errorHandler';
// import booksRoutes from './app/routes/books';
// import borrowRoutes from './app/routes/borrow';
import cors from 'cors';
import { booksRoutes } from './app/controllers/bookController';
import { borrowRoutes } from './app/controllers/borrowController';

const app = express();
app.use(express.json());
// app.use(cors());
app.use(cors({
  origin: 'https://library-management-mu-snowy.vercel.app', // frontend origin
}));

app.use('/api/books', booksRoutes);
app.use('/api/borrows', borrowRoutes);

// app.use(errorHandler);

app.get('/', async (req : Request, res : Response) => {
  res.send(' Library API is running');
});

export default app;