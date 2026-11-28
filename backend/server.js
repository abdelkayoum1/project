
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// const authRoutes = require('./routes/authRoutes');
const authRoutes = require('./Route/authroute');

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Authentication routes
// app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'CollabSpace API is running'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
