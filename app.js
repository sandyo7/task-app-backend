import express from "express";
import Task from "./router/TaskRouter.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
import ConnectDB from "./config/Database.js";

dotenv.config({ path: "./config/config.env" });

const app = express();
const PORT = process.env.PORT
const NODE_ENV = process.env.NODE_ENV

ConnectDB()

app.use(express.json())
app.use("/api/v1", Task)

app.listen(PORT, () => {
    console.log(`App running on Port: ${PORT} Environment: ${NODE_ENV}`);
});