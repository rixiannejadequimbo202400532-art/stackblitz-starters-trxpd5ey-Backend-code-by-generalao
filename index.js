const express = require('express');
const app = express();

app.use(express.json());

// =============================
// SAMPLE DATA
// =============================
let books = [
  {
    id: 1,
    title: 'Noli Me Tangere',
    author: 'Jose Rizal',
    available: true,
  },
];

let borrowings = [];

// =============================
// GET ALL BOOKS
// =============================
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// =============================
// GET SINGLE BOOK
// =============================
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Book not found',
    });
  }

  res.status(200).json(book);
});

// =============================
// ADD NEW BOOK
// =============================
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Title and author are required',
    });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author,
    available: true,
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book added successfully',
    data: newBook,
  });
});

// =============================
// UPDATE BOOK
// =============================
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Book not found',
    });
  }

  const { title, author } = req.body;

  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json({
    success: true,
    message: 'Book updated successfully',
    data: book,
  });
});

// =============================
// DELETE BOOK
// =============================
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Book not found',
    });
  }

  books = books.filter((b) => b.id !== id);

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully',
  });
});

// =============================
// BORROW A BOOK
// =============================
app.post('/borrow', (req, res) => {
  const { bookId, borrower } = req.body;

  if (!bookId || !borrower) {
    return res.status(400).json({
      success: false,
      message: 'Book ID and borrower name are required',
    });
  }

  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Book not found',
    });
  }

  if (!book.available) {
    return res.status(400).json({
      success: false,
      message: 'Book is already borrowed',
    });
  }

  book.available = false;

  const borrowing = {
    id: borrowings.length + 1,
    bookId,
    borrower,
    borrowedAt: new Date(),
    returnedAt: null,
  };

  borrowings.push(borrowing);

  res.status(201).json({
    success: true,
    message: 'Book borrowed successfully',
    data: borrowing,
  });
});

// =============================
// RETURN BOOK
// =============================
app.put('/return/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const record = borrowings.find((r) => r.id === id);

  if (!record) {
    return res.status(404).json({
      success: false,
      message: 'Borrowing record not found',
    });
  }

  const book = books.find((b) => b.id === record.bookId);

  if (book) {
    book.available = true;
  }

  record.returnedAt = new Date();

  res.status(200).json({
    success: true,
    message: 'Book returned successfully',
    data: record,
  });
});

// =============================
// GET ALL BORROWINGS
// =============================
app.get('/borrowings', (req, res) => {
  res.status(200).json(borrowings);
});

// =============================
// SERVER
// =============================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});