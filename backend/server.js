const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');
dotenv.config();
const app = express();

// Middleware

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true 
}));

// DB Connection
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));

app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
