import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import urlRoutes from "./routes/urlRoutes.mjs";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/url-shortner")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.use("/", urlRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});