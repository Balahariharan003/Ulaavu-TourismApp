import dotenv from "dotenv";
dotenv.config({ path: "./config/.env" });
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import connectDB from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3001',
  credentials: true
}));

connectDB();

app.use('/api/auth', authRoutes);

app.use((req, res) => {
  res.status(404).send({ message: "Route not found" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
