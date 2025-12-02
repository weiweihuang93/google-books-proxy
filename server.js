import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// 前端連線必須用 CORS 保護
app.use(cors());

const GOOGLE_BOOKS_API_KEY = process.env.GOOGLE_BOOKS_API_KEY;

app.get("/", (req, res) => {
  res.send("Google Books Proxy API is running!");
});

app.get("/api/books", async (req, res) => {
  const isbn = req.query.isbn;

  if (!isbn) {
    return res.status(400).json({ error: "Missing ISBN parameter" });
  }

  try {
    const result = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}&key=${GOOGLE_BOOKS_API_KEY}`
    );
    res.json(result.data);
  } catch (error) {
    console.error("Book search error:", error.message);
    res.status(500).json({ error: "Failed to fetch book data" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
