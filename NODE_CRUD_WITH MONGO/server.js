// server.js
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const User = require("./models/User");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Route to insert data
app.post("/add", async (req, res) => {
  try {
    const { name, city } = req.body;
    const user = new User({ name, city });
    await user.save();
    res.send("✅ Record inserted successfully!");
  } catch (err) {
    res.status(500).send("❌ Error: " + err);
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users); // return JSON
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Record deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
