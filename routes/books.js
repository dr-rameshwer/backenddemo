import Book from "../models/Book.js";
import express from "express";

const router = express.Router();

// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// GET one book by ID
router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

// POST a new book (no file upload)
router.post("/", async (req, res) => {
  const { title, author, year } = req.body;

  const newBook = new Book({ title, author, year });
  await newBook.save();

  res.json(newBook);
});

// PUT update book info (no file upload)
router.put("/:id", async (req, res) => {
  const { title, author, year } = req.body;

  const updated = await Book.findByIdAndUpdate(
    req.params.id,
    { title, author, year },
    { new: true }
  );

  res.json(updated);
});

// DELETE a book by ID
router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

export default router;
