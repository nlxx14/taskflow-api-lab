require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/tasks', (req, res) => {
  const newTask = { id: 1, title: req.body.title, done: false };
  res.status(201).json(newTask);
});

app.get('/api/tasks/:id', (req, res, next) => {
  try {
    const taskId = req.params.id;

    if (taskId === '1') {
      res.status(200).json({ id: 1, title: "Write tests", done: false });
    } else {
      throw new Error("Task not found");
    }
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

module.exports = app;
