import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRouter from "./routes/user.route.js";
import path from 'path';
import { fileURLToPath } from "url";
import * as ServerHelpers from "./app/helpers/server.helper.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MONGO_URI = "mongodb://localhost:27017/summa";
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/videos", express.static(path.resolve(__dirname, "downloads")));
app.use(express.json());
app.use(cors());

app.use('/user', userRouter);

const startServer = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected!');
        // await ServerHelpers.insertDummyUsers();
        app.listen(PORT, '0.0.0.0', () => {
            console.log("Server Initiated @Port: ", PORT);
        });
    } catch (err) {
        console.log(err);
    }
};

startServer();
