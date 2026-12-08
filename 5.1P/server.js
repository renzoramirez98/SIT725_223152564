
// Import the Express framework
const express = require('express');

// Import Node.js path utilities
const path = require('path');

// Import our books routes
const booksRoutes = require('./routes/books.routes');

// Create the Express application
const app = express();

// Define the port the server will use
const PORT = 3000;

// Allow the server to read JSON data from requests
app.use(express.json());

// Make files inside the public folder available to the browser
app.use(express.static(path.join(__dirname, 'public')));

// Connect the books routes to the /api/books URL
app.use('/api/books', booksRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
