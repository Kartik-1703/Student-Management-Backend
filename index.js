import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes.js";
import dotenv from "dotenv"; 
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/students", studentRoutes);

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentdb";
const PORT = process.env.PORT || 5555;

mongoose
  .connect(MONGO)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("DB connect error:", err.message));
