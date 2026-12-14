// Express REST API backed by MongoDB (Experiment 10 + 11 combined).
// RUN: start mongod, then  node 03-express-mongo-api.js    TEST with commands in ../05-node/05-curl-test-commands.txt
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/labdb')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('DB error:', err.message));

const User = mongoose.model('User', new mongoose.Schema({ name: { type: String, required: true }, email: String }));

app.get('/users', async (req, res) => res.json(await User.find()));

app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user ? res.json(user) : res.status(404).json({ message: 'Not found' });
  } catch { res.status(400).json({ message: 'Invalid id' }); }
});

app.post('/users', async (req, res) => {
  try { res.status(201).json(await User.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });   // new:true returns updated doc
  user ? res.json(user) : res.status(404).json({ message: 'Not found' });
});

app.delete('/users/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  user ? res.json({ message: 'Deleted' }) : res.status(404).json({ message: 'Not found' });
});

app.listen(3000, () => console.log('API on http://localhost:3000'));
