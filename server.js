import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import portfolioRoutes from './routes/portfolio.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// Use the new routes file
app.use('/api/portfolio', portfolioRoutes);

// --- Start the server ---
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});