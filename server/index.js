const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const personRoutes = require("./routes/personRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// API Routes
app.use("/api/people", personRoutes);
app.use("/api/expenses", expenseRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((error) => console.error("MongoDB connection error:", error));

// Test route
app.get("/", (req, res) => {
    res.send("SplitEasy Backend is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});