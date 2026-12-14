// MINI PROJECT (Exp 12) BACKEND: Task Manager API with Express (data in memory so it works with no database).
// RUN: node server.js    (keep it running)  then open client.html in the browser.
// TO USE MONGODB INSTEAD: replace the array operations with the Mongoose model from ../07-mongodb/03-express-mongo-api.js
const express = require('express');
const cors = require('cors');            // lets the page (opened from a file) call this server
const app = express();
app.use(cors());
app.use(express.json());

let tasks = [{ id: 1, title: 'Learn React', done: false }, { id: 2, title: 'Learn Express', done: true }];
let nextId = 3;

app.get('/api/tasks', (req, res) => res.json(tasks));

app.post('/api/tasks', (req, res) => {
  if (!req.body.title) return res.status(400).json({ message: 'Title is required' });
  const task = { id: nextId++, title: req.body.title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: 'Not found' });
  if (req.body.title !== undefined) task.title = req.body.title;
  if (req.body.done !== undefined) task.done = req.body.done;
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== Number(req.params.id));
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('API on http://localhost:3000'));
