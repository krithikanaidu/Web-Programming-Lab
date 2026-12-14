// UNIT 6: Authentication and Authorization with JSON Web Tokens (JWT). Works fully offline (users kept in an array).
// RUN: node server.js         TEST: see test-commands.txt
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

const SECRET = 'my_secret_key';        // in real apps: process.env.JWT_SECRET
const users = [];                      // { id, username, passwordHash, role }

// REGISTER: hash the password, never store plain text
app.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  if (users.find(u => u.username === username)) return res.status(409).json({ message: 'User exists' });
  const passwordHash = await bcrypt.hash(password, 10);
  users.push({ id: users.length + 1, username, passwordHash, role: role || 'user' });
  res.status(201).json({ message: 'Registered' });
});

// LOGIN: verify password, then sign a token
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// MIDDLEWARE: authentication (is the token valid?)
function authenticate(req, res, next) {
  const header = req.headers['authorization'];            // "Bearer <token>"
  const token = header && header.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  jwt.verify(token, SECRET, (err, payload) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = payload;
    next();
  });
}

// MIDDLEWARE: authorization (does this role have permission?)
const authorize = (role) => (req, res, next) =>
  req.user.role === role ? next() : res.status(403).json({ message: 'Forbidden: ' + role + ' only' });

app.get('/profile', authenticate, (req, res) => res.json({ message: 'Protected data', user: req.user }));
app.get('/admin', authenticate, authorize('admin'), (req, res) => res.json({ message: 'Welcome admin' }));

app.listen(3000, () => console.log('Auth server on http://localhost:3000'));
