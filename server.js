import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';

// Load environmental variables
dotenv.config();

// Run DB connection
connectDB();

const app = express();

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Main MVC API Routes
app.use('/api/auth', authRoutes);
app.use('/api', contentRoutes);

// Basic heartbeat endpoint
app.get('/', (req, res) => {
  res.send('TrendWave AI Creator API is fully operational.');
});

// Error Handler Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Express Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
