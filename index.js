import express from "express";
import connectDB from "./config/database.js";
import colors from "colors";

const app = express();

connectDB();
app.get("/", (req, res) => {
  console.log("Hello There!");
});

app.listen(3000, () => {
  console.log("server is running on port 3000".blue.bold);
});


