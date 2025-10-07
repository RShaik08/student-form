// models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  rollno: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  skills: {
    type: [String], // Array of strings for skills
    required: true,
  },
});

module.exports = mongoose.model('Student', studentSchema);
