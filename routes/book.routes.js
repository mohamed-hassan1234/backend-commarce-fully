import express from "express";
import Book from "../models/book.model.js";

const router = express.Router();

// 📌 Create a new book
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📌 Get all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📌 Get single book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📌 Update a book by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📌 Delete a book by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📌 Search books by title
router.get("/search/:title", async (req, res) => {
  try {
    const regex = new RegExp(req.params.title, "i"); // case-insensitive
    const books = await Book.find({ title: regex });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// title
router.get("/search/:title", async (req, res) => {
  try {
    const regex = new RegExp(req.params.title, "i");
    const books = await Book.find({ title: regex });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// author
router.get("/search/author", async (req, res) => {
  try {
    const { author } = req.query;
    const regex = new RegExp(author, "i");
    const books = await Book.find({ author: regex });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// genre
router.get("/search/genre", async (req, res) => {
  try {
    const { genre } = req.query;
    const regex = new RegExp(genre, "i");
    const books = await Book.find({ genre: regex });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


export default router;
