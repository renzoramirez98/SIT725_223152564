
// Import Express
const express = require('express');

// Create a router
const router = express.Router();

// Import the books controller
const booksController = require('../controllers/books.controller');

// GET /api/books
// Retrieve all books
router.get('/', booksController.getAllBooks);

// GET /api/books/:id
// Retrieve one book using its ID
router.get('/:id', booksController.getBookById);

// Export the router
module.exports = router;
