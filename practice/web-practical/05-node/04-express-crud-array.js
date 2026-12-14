// EXPERIMENT 10: RESTful API with Express supporting CRUD on "users" (data in an array).
// RUN: node 04-express-crud-array.js     TEST: see 05-curl-test-commands.txt (open a SECOND terminal)
const express = require('express');
const app = express();
app.use(express.json());                      // needed to read req.body

let users = [
  { id: 1, name: 'Asha', email: 'asha@example.com' },
  { id: 2, name: 'Ravi', email: 'ravi@example.com' },
];
let nextId = 3;

// READ all
app.get('/users', (req, res) => res.json(users));

// READ one
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// CREATE
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name) return res.status(400).json({ message: 'Name is required' });
  const user = { id: nextId++, name, email };
  users.push(user);
  res.status(201).json(user);
});

// UPDATE
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.name = req.body.name ?? user.name;
  user.email = req.body.email ?? user.email;
  res.json(user);
});

// DELETE
app.delete('/users/:id', (req, res) => {
  const before = users.length;
  users = users.filter(u => u.id !== Number(req.params.id));
  if (users.length === before) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('API running on http://localhost:3000'));
