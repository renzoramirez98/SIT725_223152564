
// SIT725 4.2P: Express server connected to MongoDB Atlas.

// Load environment variables from .env
require('dotenv').config();

// Import required packages and the Charger model
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const Charger = require('./models/Charger');

const app = express();
const port = process.env.PORT || 3000;

// Serve the website's HTML, CSS, JavaScript and images
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Retrieve charging stations from MongoDB
app.get('/api/chargers', async (req, res) => {
  try {
    const chargers = await Charger.find();
    res.json(chargers);
  } catch (error) {
    console.error('Failed to retrieve chargers:', error.message);
    res.status(500).json({ error: 'Unable to retrieve charging stations' });
  }
});

// Check that the Express server is responding
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', application: 'Locate a Socket' });
});

// Connect to MongoDB before starting the server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);

    app.listen(port, () => {
      console.log(`Locate a Socket is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

startServer();
