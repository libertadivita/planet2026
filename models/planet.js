var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var planetSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  diameter: String,       // <-- Новое
  distance: String,       // <-- Новое
  moons: Number,          // <-- Новое
  temperature: String,    // <-- Новое
  rotationPeriod: String, // <-- Новое
  axialTilt: String       // <-- Новое
});

var Planet = mongoose.model('Planet', planetSchema);

module.exports.Planet = Planet;