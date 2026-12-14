// Express basics: routes, params, query string, JSON body, static files, middleware.
// RUN: node 03-express-basics.js
// TRY: http://localhost:3000/   /hello/Asha   /add?a=5&b=3
const express = require('express');
const app = express();

app.use(express.json());                      // parse JSON bodies
app.use((req, res, next) => {                 // custom middleware (logger)
  console.log(req.method, req.url);
  next();                                     // MUST call next() or request hangs
});

app.get('/', (req, res) => res.send('Hello, World!'));

app.get('/hello/:name', (req, res) => res.send('Hello ' + req.params.name));      // route parameter

app.get('/add', (req, res) => {                                                   // query string
  const a = Number(req.query.a), b = Number(req.query.b);
  res.json({ a, b, sum: a + b });
});

app.post('/echo', (req, res) => res.json({ youSent: req.body }));                 // body

// app.use(express.static('public'));         // serve html/css/js from a "public" folder

app.use((req, res) => res.status(404).send('Not found'));                         // keep LAST

app.listen(3000, () => console.log('Express on http://localhost:3000'));
