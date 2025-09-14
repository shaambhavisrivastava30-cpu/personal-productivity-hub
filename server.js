const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json());

// Load data
function loadData() {
  if (!fs.existsSync("data.json")) return { todos: [], notes: [], contacts: [] };
  return JSON.parse(fs.readFileSync("data.json"));
}

// Save data
function saveData(data) {
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));
}

// API routes
app.post("/api/todo", (req, res) => {
  const data = loadData();
  data.todos.push(req.body.task);
  saveData(data);
  res.json({ success: true });
});

app.get("/api/todo", (req, res) => {
  const data = loadData();
  res.json(data.todos);
});

app.post("/api/note", (req, res) => {
  const data = loadData();
  data.notes.push(req.body.note);
  saveData(data);
  res.json({ success: true });
});

app.get("/api/note", (req, res) => {
  const data = loadData();
  res.json(data.notes);
});

app.post("/api/contact", (req, res) => {
  const data = loadData();
  data.contacts.push(req.body);
  saveData(data);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));