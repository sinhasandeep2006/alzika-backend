require("dotenv").config();
const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

router.get("/", (req, res) => {
  res.send("✅ Gemini Chat endpoint is alive!");
});

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Free + fast

router.post("/", async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ reply: "I didn’t get any message from you." });
  }

  try {
    const result = await model.generateContent(message);
    const reply = result.response.text();

    res.json({ reply: reply.trim() });

  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      reply: "Something went wrong on my end, but I’m still here! Please try again."
    });
  }
});

module.exports = router;
