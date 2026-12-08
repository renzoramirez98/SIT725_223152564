
// Import the books service
const booksService = require('../services/books.service');

// Handle requests to retrieve all books
function getAllBooks(req, res) {
    const books = booksService.getAllBooks();

    res.status(200).json(books);
}

// Handle requests to retrieve one book by ID
function getBookById(req, res) {
    const book = booksService.getBookById(req.params.id);

    // Return an error if the book does not exist
    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    res.status(200).json(book);
}

// Export the controller functions
module.exports = {
    getAllBooks,
    getBookById
};
