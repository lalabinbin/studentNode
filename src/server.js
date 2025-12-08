import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { swaggerDocs } from "./swagger.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import projectRoutes from "./routes/projectRouter.js";

import cors from "cors";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FE_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

swaggerDocs(app);
