const express = require("express");
const router = express.Router();

// In-memory store (simple, no DB needed for learning)
let todos = [
  { id: 1, title: "Learn GitHub Actions", done: false },
  { id: 2, title: "Build a Docker image", done: false },
];
let nextId = 3;

// GET /todos
router.get("/", (req, res) => {
  res.json(todos);
});

// GET /todos/:id
router.get("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

// POST /todos
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });
  const todo = { id: nextId++, title, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH /todos/:id
router.patch("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  if (req.body.title !== undefined) todo.title = req.body.title;
  if (req.body.done !== undefined) todo.done = req.body.done;
  res.json(todo);
});

// DELETE /todos/:id
router.delete("/:id", (req, res) => {
  const index = todos.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Todo not found" });
  todos.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
