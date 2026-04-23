require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json());

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// In-memory chat sessions (keyed by sessionId)
const sessions = {};

// POST /api/chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required." });
    }

    if (!sessionId) {
      return res.status(400).json({ error: "Session ID is required." });
    }

    // Start or resume a chat session
    if (!sessions[sessionId]) {
      sessions[sessionId] = model.startChat({
        history: [],
        generationConfig: { maxOutputTokens: 1024 },
      });
    }

    const chat = sessions[sessionId];
    const result = await chat.sendMessage(message.trim());
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text, sessionId });
  } catch (err) {
    console.error("Gemini API Error:", err.message);
    res.status(500).json({ error: "Failed to get a response from Gemini." });
  }
});

// DELETE /api/chat/:sessionId — clear history
app.delete("/api/chat/:sessionId", (req, res) => {
  const { sessionId } = req.params;
  delete sessions[sessionId];
  res.json({ message: "Session cleared." });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", model: "gemini-1.5-flash" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
