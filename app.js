// Completed backend for Employee App (do not change dist files)
// Usage: set MONGODB_URI environment variable to your Atlas connection string
// Example: export MONGODB_URI="mongodb+srv://<user>:<password>@cluster0.u7ubhru.mongodb.net/employeeDB?retryWrites=true&w=majority"
// Then run: npm install && node app.js

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Basic middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend build (do not edit dist files)
const distDir = path.join(__dirname, 'dist', 'Frontend');
app.use(express.static(distDir));

// MongoDB connection - use environment variable or placeholder
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://user:user@cluster0.u7ubhru.mongodb.net/employeeDB?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err.message);
});

// Define Mongoose schema & model for Employee
const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: false },
  location: { type: String, required: false },
  salary: { type: Number, required: false }
}, { timestamps: true });

const Employee = mongoose.model('Employee', employeeSchema);

// API routes - base path: /api/employees

// GET all employees
app.get('/api/employees', async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while fetching employees' });
  }
});

// GET single employee by id
app.get('/api/employees/:id', async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ error: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    console.error(err);
    if (err.kind === 'ObjectId') return res.status(400).json({ error: 'Invalid employee id' });
    res.status(500).json({ error: 'Server error while fetching employee' });
  }
});

// POST add new employee
app.post('/api/employees', async (req, res) => {
  try {
    const { name, designation, location, salary } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const newEmp = new Employee({ name, designation, location, salary });
    const saved = await newEmp.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while creating employee' });
  }
});

// PUT update employee by id
app.put('/api/employees/:id', async (req, res) => {
  try {
    const updates = req.body;
    const updated = await Employee.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Employee not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    if (err.kind === 'ObjectId') return res.status(400).json({ error: 'Invalid employee id' });
    res.status(500).json({ error: 'Server error while updating employee' });
  }
});

// DELETE single employee by id
app.delete('/api/employees/:id', async (req, res) => {
  try {
    const removed = await Employee.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    console.error(err);
    if (err.kind === 'ObjectId') return res.status(400).json({ error: 'Invalid employee id' });
    res.status(500).json({ error: 'Server error while deleting employee' });
  }
});

// Fallback: serve index.html for any other routes (so frontend routing works)
app.get('*', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
  console.log('Make sure MONGODB_URI environment variable is set to your Atlas connection string.');
});