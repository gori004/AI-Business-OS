 require("dotenv").config();

require("./config/db");

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
//const rateLimit = require("express-rate-limit");
const analyticsRoutes = require("./routes/analyticsRoutes");
const userRoutes = require("./routes/userRoutes");
const businessRoutes = require("./routes/businessRoutes");
const aiRoutes = require("./routes/aiRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

// Security
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

//const limiter = rateLimit({
  //  windowMs: 15 * 60 * 1000,
  //  limit: 100
//});

//app.use(limiter);

// Routes
app.use(userRoutes);
app.use(businessRoutes);
app.use(aiRoutes);

app.get("/", (req, res) => {
    res.send("AI Business OS Running 🚀");
});
app.use(analyticsRoutes);
// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server Started on port ${PORT}`);
});