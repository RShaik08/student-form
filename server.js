const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Create an express app
const app = express();

// Middleware
app.use(express.json()); // To parse JSON data
app.use(cors()); // To handle CORS (Cross-Origin Resource Sharing)

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Define the Student schema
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
    type: [String], // Array of skills (strings)
    required: true,
  },
});

const Student = mongoose.model('Student', studentSchema);

// Routes
// POST route to create a new student
app.post('/students', async (req, res) => {
  const { name, rollno, gender, skills } = req.body;

  try {
    const newStudent = new Student({
      name,
      rollno,
      gender,
      skills,
    });

    await newStudent.save();
    res.status(201).json({ message: 'Student added successfully', student: newStudent });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error adding student' });
  }
});

// GET route to fetch all students (optional)
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching students' });
  }
});

// GET route to fetch a student by ID (optional)
app.get('/students/:id', async (req, res) => {
  const studentId = req.params.id;

  try {
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching student' });
  }
});

// PUT route to update a student's details (optional)
app.put('/students/:id', async (req, res) => {
  const studentId = req.params.id;
  const { name, rollno, gender, skills } = req.body;

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      studentId,
      { name, rollno, gender, skills },
      { new: true } // Return the updated document
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student updated successfully', student: updatedStudent });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating student' });
  }
});

// DELETE route to delete a student (optional)
app.delete('/students/:id', async (req, res) => {
  const studentId = req.params.id;

  try {
    const deletedStudent = await Student.findByIdAndDelete(studentId);
    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting student' });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
