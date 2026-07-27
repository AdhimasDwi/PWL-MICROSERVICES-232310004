const Book = require("../models/Book");
const rabbitmq = require("../config/rabbitmq");

// CREATE BOOK
exports.createBook = async (req, res) => {
  try {
    const { title, author, published_year, genre, stock } = req.body;

    if (!title || !author || !published_year || !genre) {
      return res.status(400).json({
        success: false,
        message: "Title, author, published_year, dan genre wajib diisi",
      });
    }

    const book = await Book.create({
      title,
      author,
      published_year,
      genre,
      stock,
    });

    // send event to message broker
    await rabbitmq.sendToQueue("book_created", {
      event: "book.created",
      timestamp: new Date().toISOString(),
      data: {
        id: book._id,
        title: book.title,
        author: book.author,
        genre: book.genre,
        stock: book.stock,
      },
    });
    // end of message broker

    res.status(201).json({
      success: true,
      message: "Book berhasil ditambahkan",
      data: book,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// GET ALL BOOKS
exports.getAllBooks = async (req, res) => {

  try {

    const books = await Book.find();

    res.json({
      success: true,
      total: books.length,
      data: books,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// GET BOOK BY ID
exports.getBookById = async (req, res) => {

  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book tidak ditemukan",
      });
    }

    res.json({
      success: true,
      data: book,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// UPDATE BOOK
exports.updateBook = async (req, res) => {

  try {

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Book berhasil diupdate",
      data: book,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// DELETE BOOK
exports.deleteBook = async (req, res) => {

  try {

    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Book berhasil dihapus",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};