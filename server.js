import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

import userRoutes from "./routes/users.js";
import connectDb from "./config/connectDb.js";



const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
connectDb();

app.get("/", (req,res)=>res.json({"msg":"Server is Running..."}));
app.use("/user", userRoutes);


app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));
