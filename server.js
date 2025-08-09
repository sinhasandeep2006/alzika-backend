require("dotenv").config();
const express = require('express');
const methodOverride = require('method-override');
const cors = require("cors"); // ✅ allow frontend to call backend
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const connectDB = require('./config/db.js');
const chatbotRouter = require("./routes/chatbot");
const User = require('./models/user.js');

const PORT = process.env.PORT || 3000;
const app = express();

// ✅ Debug API key loaded
console.log("✅ API Key loaded:", process.env.OPENAI_API_KEY ? "Yes" : "No");

// Middleware
app.use(cors()); // ✅ fix CORS issues
app.use(cookieParser());
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Connect to DB
connectDB();

// Routes
const userRouter = require('./routes/users.js');
app.use('/users', userRouter);
app.use("/chat", chatbotRouter);

// ✅ Test route to confirm backend alive
app.get("/", (req, res) => {
    res.send("✅ Backend is running");
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is listening on port: ${PORT}`);
});
