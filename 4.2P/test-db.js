
// Load environment variables from the .env file
require('dotenv').config();

// Import Mongoose
const mongoose = require('mongoose');

// Connect to MongoDB Atlas
async function testConnection() {
  try {
    // Check that the connection string exists
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing from .env');
    }

    // Connect to the database
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('Successfully connected to MongoDB Atlas!');
    console.log('Database:', mongoose.connection.name);

    // Close the connection after testing
    await mongoose.disconnect();
    console.log('Database connection closed.');

  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exitCode = 1;
  }
}

// Run the test
testConnection();
