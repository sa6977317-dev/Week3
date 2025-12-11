import express from "express";
import dbConnect from "./dbConnect.js";
import dotenv from "dotenv";
import cors from "cors";
import route from "./routers/routes.js";

// Load settings from the .env file
dotenv.config();

// Read required values from environment variables
const PORT = process.env.PORTNUMBER || 8000;
const DB_URL = process.env.DB_URL;

// Start the database connection
dbConnect(DB_URL);

// Create the Express application
const server = express();

// Middlewares: allow cross-origin requests and handle JSON input
server.use(cors({ origin: "*" }));
server.use(express.json());

// Register routes
server.use("/", route);

// Launch the server
server.listen(PORT, () => {
  console.log("Server Up..");
});
