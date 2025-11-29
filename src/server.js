import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import swaggerDocs from "./swagger.js";
import studentRouter from "./routes/studentRoutes.js";
dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use('/api/students', studentRouter);
connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
swaggerDocs(app);