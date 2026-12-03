const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// Test endpoint
app.get("/api/test", (req, res) => {
  res.json({ message: "Server is working!" });
});

// Spotify playlist endpoint
app.get("/api/playlist", (req, res) => {
  console.log("Received playlist request");

  // Demo playlist with realistic data
  const demoPlaylist = [
    { title: "Bohemian Rhapsody", artist: "Queen", duration: 355, spotifyUrl: "https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv" },
    { title: "Hotel California", artist: "Eagles", duration: 391, spotifyUrl: "https://open.spotify.com/track/40riOy7x9W7GXjyGp4pjAv" },
    { title: "Stairway to Heaven", artist: "Led Zeppelin", duration: 482, spotifyUrl: "https://open.spotify.com/track/5CQ30WqJwcep0pYcV4AMNc" },
    { title: "Sweet Child O' Mine", artist: "Guns N' Roses", duration: 356, spotifyUrl: "https://open.spotify.com/track/7o2CTH4ctstm8TNelqjb51" },
    { title: "Don't Stop Believin'", artist: "Journey", duration: 250, spotifyUrl: "https://open.spotify.com/track/4bHsxqR3GMrXTxEPLuK5ue" },
    { title: "Imagine", artist: "John Lennon", duration: 183, spotifyUrl: "https://open.spotify.com/track/7pKfPomDEeI4TPT6EOYjn9" },
    { title: "Billie Jean", artist: "Michael Jackson", duration: 294, spotifyUrl: "https://open.spotify.com/track/5ChkMS8OtdzJeqyybCc9R5" },
    { title: "Like a Rolling Stone", artist: "Bob Dylan", duration: 369, spotifyUrl: "https://open.spotify.com/track/3AhXZa8sUQht0UEdBJgpGc" }
  ];

  res.json({ playlist: demoPlaylist });
});

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
});