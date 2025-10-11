
import express, {  type NextFunction, type Request, type Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import UserRouter from './Core/Routes/user.route.js'
import BoardRouter from './Features/Board/board.route.js'
import TaskRouter from './Features/Task/task.route.js'

interface AppError extends Error {
  statusCode?: number
  status?: string
}

dotenv.config();

const app = express();
const PORT = process.env.PORT
const MONGO_URI = process.env.MONGODB_URI as string;

app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch((err : unknown) => console.error('MongoDB connection error:', err));

app.use('/user' , UserRouter)
app.use('/board' , BoardRouter)
app.use('/task' ,TaskRouter)


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 'fail',
    message: `Cannot find ${req.originalUrl} on this server!`,
  })
})


app.use((err : AppError , req : Request , res : Response , next : NextFunction) => {
    err.status = err.status || 'Error'
    err.statusCode = err.statusCode || 500

    res.status(err.statusCode).json({
        message : err.message,
        status : err.status
    })
})

