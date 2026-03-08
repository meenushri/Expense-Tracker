const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/expensetracker')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/expenses', require('./routes/expenses'));

// Start server
app.listen(5000, () => {
  console.log('✅ Server running on port 5000');
});