const mongoose = require('mongoose');

// Define the structure of a charging station
const chargerSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  area: {
    type: String,
    required: true
  },
  connector: {
    type: String,
    required: true
  },
  powerKw: {
    type: Number,
    required: true
  },
  priceNote: {
    type: String
  },
  image: {
    type: String
  },
  description: {
    type: String
  }
});

// Create and export the Charger model
module.exports = mongoose.model('Charger', chargerSchema);