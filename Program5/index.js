//Simple Calculator API Create a REST API that performs add, subtract, multiply, divide.
// file: calculator.js
const express = require("express");
const app = express();
const port = 3000;

// Add route
app.get("/add", (req, res) => {
  const { a, b } = req.query;
  const result = Number(a) + Number(b);
  res.json({ operation: "add", a: Number(a), b: Number(b), result });
});

// Subtract route
app.get("/subtract", (req, res) => {
  const { a, b } = req.query;
  const result = Number(a) - Number(b);
  res.json({ operation: "subtract", a: Number(a), b: Number(b), result });
});

// Multiply route
app.get("/multiply", (req, res) => {
  const { a, b } = req.query;
  const result = Number(a) * Number(b);
  res.json({ operation: "multiply", a: Number(a), b: Number(b), result });
});

// Divide route
app.get("/divide", (req, res) => {
  const { a, b } = req.query;

  if (Number(b) === 0) {
    return res.status(400).json({ error: "Division by zero is not allowed" });
  }

  const result = Number(a) / Number(b);
  res.json({ operation: "divide", a: Number(a), b: Number(b), result });
});

// Start server
app.listen(port, () => {
  console.log(`Calculator API running at http://localhost:${port}`);
});
