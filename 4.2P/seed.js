
// Load environment variables from .env
require('dotenv').config();

// Import Mongoose and the Charger model
const mongoose = require('mongoose');
const Charger = require('./models/Charger');

// Import the existing sample charging station data
const chargers = require('./data/chargers');

// Transfer the sample data into MongoDB
async function seedDatabase() {
  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Connected to database: ${mongoose.connection.name}`);

    // Remove existing records to avoid duplicates
    await Charger.deleteMany({});

    // Insert the sample charging stations
    const insertedChargers = await Charger.insertMany(chargers);

    console.log(`Successfully inserted ${insertedChargers.length} charging stations.`);
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    // Close the database connection
    await mongoose.disconnect();
  }
}

// Run the function
seedDatabase();
