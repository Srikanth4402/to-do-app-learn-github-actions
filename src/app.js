const express = require("express");
const todosRouter = require("./routes/todos");

const app = express();
app.use(express.json());

// Health check — GitHub Actions will ping this to verify deploy
app.get("/health", (req, res) => {
  res.json({ status: "ok", version: process.env.APP_VERSION || "1.0.0" });
});

app.use("/todos", todosRouter);

module.exports = app;
