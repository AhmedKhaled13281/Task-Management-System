
import express, { type Request, type Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI as string;

// Middleware to parse JSON bodies
app.use(express.json());

// --- Database Connection ---
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch((err : unknown) => console.error('MongoDB connection error:', err));

// --- Basic Route ---
app.use()

// app.get('/', (req: Request, res: Response) => {
//   res.status(200).json({ 
//     message: 'TS-Express server is running!',
//     dbStatus: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
//   });
// });

// --- Server Start ---
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  //console.log('Use "npm run dev" to start in development mode.');
});

