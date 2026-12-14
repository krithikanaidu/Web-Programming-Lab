# Web Programming Practical: Offline Prep Guide

Built for your lab: no internet, so everything here is memorizable patterns plus copy-ready snippets. Strategy: learn the 15 or so patterns below until you can type them from scratch, then do the practice drills at the end with a timer.

## 0. Offline reality check (do this BEFORE the exam)

- **Tailwind (Exp 2):** the CDN `<script src="https://cdn.tailwindcss.com">` will NOT work offline. Either the lab has Tailwind installed (ask/check), or you need the CLI route in section 6. Practice it at home with Wi-Fi off after installing once.
- **React (Exp 7, 8):** `npm create vite@latest` needs internet. Fallback that works fully offline: a single HTML file using locally saved copies of `react.development.js`, `react-dom.development.js` and `babel.min.js`. Download these three files now, keep them in a folder, and practice with them.
- **MongoDB (Exp 11):** needs `mongod` running locally and the `mongodb` or `mongoose` npm package already installed. Check what the lab machines have.
- Keep one working project folder of your own on a pen drive if allowed: `node_modules` with express, mongoose, cors.

## 1. HTML skeleton (type this without thinking)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <nav>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <section id="home"><h1>Welcome</h1><p>Hello!</p></section>
  </main>
  <footer>&copy; 2026</footer>
  <script src="script.js"></script>
</body>
</html>
```

Tags to remember: `h1-h6, p, a, img, ul/ol/li, table/tr/th/td, form, input, label, button, select/option, textarea, div, span, section, header, nav, footer`.

Form basics:

```html
<form>
  <label for="n1">Number 1</label>
  <input type="number" id="n1">
  <input type="text" placeholder="Name" required>
  <select id="op"><option value="+">+</option><option value="-">-</option></select>
  <button type="button">Submit</button>
</form>
```

## 2. CSS that makes things look nice with minimal effort

### The 6 ideas that matter

1. **Selectors:** `tag`, `.class`, `#id`, `a:hover`, `nav a`, `ul li:nth-child(2)`.
2. **Box model:** `margin` (outside), `border`, `padding` (inside). Always add `box-sizing: border-box;`.
3. **Flexbox:** for rows and centering.
4. **Colors and fonts:** pick 1 main color, 1 dark, 1 light background. Never more.
5. **Spacing:** generous `padding` and `gap` is 80% of "looks professional".
6. **Transitions:** `transition: 0.3s;` makes hover effects feel polished.

### Starter stylesheet (memorize this; paste at the top of every task)

```css
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: Arial, Helvetica, sans-serif;
  background: #f4f6f8;
  color: #222;
  line-height: 1.6;
}

h1, h2 { margin-bottom: 12px; }

.container { max-width: 900px; margin: 30px auto; padding: 0 20px; }

.card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

button {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}
button:hover { background: #3730a3; }

input, select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  margin: 6px 0;
}
input:focus { outline: none; border-color: #4f46e5; }
```

### Navbar (flexbox)

```css
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e1b4b;
  padding: 14px 30px;
}
nav a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  transition: 0.3s;
}
nav a:hover { color: #facc15; }
```

### Hyperlink color change on hover (very likely question)

```css
a { color: blue; text-decoration: none; }
a:hover { color: red; text-decoration: underline; }
a:visited { color: purple; }
a:active { color: green; }
```

Order to remember: **LoVe HAte** = `:link`, `:visited`, `:hover`, `:active`.

### Dropdown menu using only CSS (very likely question)

```html
<ul class="menu">
  <li><a href="#">Home</a></li>
  <li class="dropdown">
    <a href="#">Index &#9662;</a>
    <ul class="dropdown-content">
      <li><a href="#html">HTML</a></li>
      <li><a href="#css">CSS</a></li>
      <li><a href="#js">JavaScript</a></li>
    </ul>
  </li>
</ul>
```

```css
.menu { list-style: none; display: flex; background: #1e1b4b; }
.menu li a { display: block; padding: 14px 20px; color: white; text-decoration: none; }
.menu li a:hover { background: #4f46e5; }

.dropdown { position: relative; }          /* anchor for the child */
.dropdown-content {
  display: none;                           /* hidden by default */
  position: absolute;
  top: 100%; left: 0;
  background: #312e81;
  min-width: 160px;
  list-style: none;
}
.dropdown:hover .dropdown-content { display: block; }  /* the magic line */
```

Key idea: parent `position: relative`, child `position: absolute`, child `display: none`, and `parent:hover child { display: block; }`.

### Centering and layout one-liners

```css
.center { display: flex; justify-content: center; align-items: center; height: 100vh; }
.row { display: flex; gap: 20px; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.hero { background: linear-gradient(135deg, #4f46e5, #9333ea); color: white; padding: 60px 20px; text-align: center; }
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
```

### Table styling

```css
table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
th { background: #4f46e5; color: white; }
tr:nth-child(even) { background: #f2f2f2; }
tr:hover { background: #e0e7ff; }
```

## 3. JavaScript: the patterns the exam will use

### DOM basics

```js
document.getElementById('id')
document.querySelector('.class')        // first match
document.querySelectorAll('li')         // all matches
el.textContent = 'text';  el.innerHTML = '<b>bold</b>';  el.value
el.style.color = 'red';
el.classList.add('x'); el.classList.remove('x'); el.classList.toggle('x');
```

### Calculation of two numbers (almost guaranteed)

```html
<input type="number" id="n1" placeholder="Number 1">
<input type="number" id="n2" placeholder="Number 2">
<button onclick="calc('+')">Add</button>
<button onclick="calc('-')">Subtract</button>
<button onclick="calc('*')">Multiply</button>
<button onclick="calc('/')">Divide</button>
<p id="result"></p>
```

```js
function calc(op) {
  const a = parseFloat(document.getElementById('n1').value);
  const b = parseFloat(document.getElementById('n2').value);
  let r;
  if (isNaN(a) || isNaN(b)) { r = 'Enter valid numbers'; }
  else if (op === '+') r = a + b;
  else if (op === '-') r = a - b;
  else if (op === '*') r = a * b;
  else if (op === '/') r = b === 0 ? 'Cannot divide by 0' : a / b;
  document.getElementById('result').textContent = 'Result: ' + r;
}
```

Trap: `input.value` is a string. `"2" + "3"` gives `"23"`. Always `parseFloat` or `Number`.

### On click show / hide something

```html
<button id="btn">Show / Hide</button>
<p id="msg" style="display:none">Hello, I appeared!</p>
```

```js
document.getElementById('btn').addEventListener('click', function () {
  const m = document.getElementById('msg');
  m.style.display = (m.style.display === 'none') ? 'block' : 'none';
});
```

### Change color / text / background on events

```js
const box = document.getElementById('box');
box.addEventListener('mouseover', () => box.style.background = 'orange');
box.addEventListener('mouseout',  () => box.style.background = 'lightblue');
box.addEventListener('click',     () => box.textContent = 'Clicked!');

document.getElementById('name').addEventListener('input', e => {
  document.getElementById('out').textContent = 'Hello ' + e.target.value;
});
document.getElementById('colorSelect').addEventListener('change', e => {
  document.body.style.background = e.target.value;
});
```

Events to know: `click, dblclick, mouseover, mouseout, input, change, keydown, keyup, submit, focus, blur, load`.

### Manipulate HTML dynamically (create, append, remove)

```js
function addItem() {
  const text = document.getElementById('task').value;
  if (text.trim() === '') return;
  const li = document.createElement('li');
  li.textContent = text;
  li.onclick = () => li.remove();       // click to delete
  document.getElementById('list').appendChild(li);
  document.getElementById('task').value = '';
}
```

### Control flow and loops (Exp 3)

```js
// even/odd, grade, table, factorial, fibonacci, prime, palindrome, sum of digits
for (let i = 1; i <= 10; i++) console.log(5 + ' x ' + i + ' = ' + 5 * i);

function factorial(n) { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function fib(n) { let a = 0, b = 1; for (let i = 0; i < n; i++) { console.log(a); [a, b] = [b, a + b]; } }

const isPalindrome = s => s === s.split('').reverse().join('');

switch (day) { case 1: console.log('Mon'); break; default: console.log('Other'); }

let i = 0; while (i < 5) { i++; }
```

Print to page instead of console: `document.write(...)` or set `textContent`.

### Arrays and objects you will need

```js
const arr = [1, 2, 3];
arr.push(4); arr.pop(); arr.length;
arr.map(x => x * 2); arr.filter(x => x > 1); arr.reduce((s, x) => s + x, 0);
const person = { name: 'Asha', age: 20 };
person.name; person['age'];
```

### Event loop (Exp 5): know this output cold

```js
console.log('1 start');
setTimeout(() => console.log('4 timeout'), 0);
Promise.resolve().then(() => console.log('3 promise'));
console.log('2 end');
// Output: 1 start, 2 end, 3 promise, 4 timeout
```

Explanation to write in viva: JS is single-threaded. **Call stack** runs synchronous code. Async callbacks wait in queues. The **event loop** pushes them onto the stack only when it is empty. **Microtasks** (promises) run before **macrotasks** (setTimeout, events).

## 4. React (offline, no build tools)

### Offline template: one HTML file with local libraries

```html
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>React App</title></head>
<body>
  <div id="root"></div>
  <script src="react.development.js"></script>
  <script src="react-dom.development.js"></script>
  <script src="babel.min.js"></script>
  <script type="text/babel">
    function App() {
      return <h1>Hello, World!</h1>;
    }
    ReactDOM.createRoot(document.getElementById('root')).render(<App />);
  </script>
</body>
</html>
```

If the lab has Vite/CRA set up, the same components go in `src/App.jsx` with `import { useState } from 'react';` at the top and `export default App;` at the bottom.

### Counter (useState)

```jsx
function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
```

### TODO list

```jsx
function Todo() {
  const [task, setTask] = React.useState('');
  const [items, setItems] = React.useState([]);

  const add = () => {
    if (task.trim() === '') return;
    setItems([...items, task]);
    setTask('');
  };
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));

  return (
    <div>
      <input value={task} onChange={e => setTask(e.target.value)} placeholder="New task" />
      <button onClick={add}>Add</button>
      <ul>
        {items.map((t, i) => (
          <li key={i}>{t} <button onClick={() => remove(i)}>x</button></li>
        ))}
      </ul>
    </div>
  );
}
```

### Temperature converter

```jsx
function TempConverter() {
  const [c, setC] = React.useState('');
  const f = c === '' ? '' : (parseFloat(c) * 9 / 5 + 32).toFixed(2);
  return (
    <div>
      <input type="number" value={c} onChange={e => setC(e.target.value)} placeholder="Celsius" />
      <p>Fahrenheit: {f}</p>
    </div>
  );
}
```

### Toggle show/hide and two-number calculator in React

```jsx
function Toggle() {
  const [show, setShow] = React.useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
      {show && <p>Now you see me</p>}
    </div>
  );
}

function Calc() {
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const [res, setRes] = React.useState(null);
  return (
    <div>
      <input type="number" onChange={e => setA(Number(e.target.value))} />
      <input type="number" onChange={e => setB(Number(e.target.value))} />
      <button onClick={() => setRes(a + b)}>Add</button>
      {res !== null && <p>Result: {res}</p>}
    </div>
  );
}
```

### React rules to remember

- Component names start with a capital letter. Return ONE parent element (or `<>...</>`).
- `class` becomes `className`; `for` becomes `htmlFor`; styles are objects: `style={{ color: 'red' }}`.
- Never change state directly (`count++`). Always use the setter.
- Lists need a `key` prop.
- Props: `<Greet name="Asha" />` and `function Greet({ name }) { return <h1>Hi {name}</h1>; }`.
- `useEffect(() => { ... }, [])` runs once on load (used for fetching data).

## 5. Node.js and Express (Exp 6, 9, 10)

### Install check and setup (Exp 6)

```bash
node -v
npm -v
mkdir myapp && cd myapp
npm init -y
npm install express        # only if not already available offline
```

### Plain HTTP server (Exp 9)

```js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!');
});

server.listen(3000, () => console.log('Server running on http://localhost:3000'));
```

Run with `node server.js`, open `localhost:3000`.

### Express CRUD API with in-memory array (Exp 10)

```js
const express = require('express');
const app = express();
app.use(express.json());              // needed to read req.body

let users = [{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }];

app.get('/users', (req, res) => res.json(users));                 // READ all

app.get('/users/:id', (req, res) => {                              // READ one
  const u = users.find(x => x.id == req.params.id);
  u ? res.json(u) : res.status(404).json({ message: 'Not found' });
});

app.post('/users', (req, res) => {                                 // CREATE
  const u = { id: Date.now(), name: req.body.name };
  users.push(u);
  res.status(201).json(u);
});

app.put('/users/:id', (req, res) => {                              // UPDATE
  const u = users.find(x => x.id == req.params.id);
  if (!u) return res.status(404).json({ message: 'Not found' });
  u.name = req.body.name;
  res.json(u);
});

app.delete('/users/:id', (req, res) => {                           // DELETE
  users = users.filter(x => x.id != req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('API on port 3000'));
```

Testing offline without Postman: use `curl`.

```bash
curl http://localhost:3000/users
curl -X POST -H "Content-Type: application/json" -d '{"name":"Meera"}' http://localhost:3000/users
curl -X PUT -H "Content-Type: application/json" -d '{"name":"New"}' http://localhost:3000/users/1
curl -X DELETE http://localhost:3000/users/1
```

## 6. Tailwind CSS offline (Exp 2)

Online CDN version (only if internet exists):

```html
<script src="https://cdn.tailwindcss.com"></script>
```

Offline CLI version (install once, then it works without internet):

```bash
npm install -D tailwindcss@3
npx tailwindcss init
```

`tailwind.config.js`:

```js
module.exports = { content: ['./*.html'], theme: { extend: {} }, plugins: [] };
```

`input.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Build and link:

```bash
npx tailwindcss -i ./input.css -o ./output.css --watch
```

```html
<link href="output.css" rel="stylesheet">
```

Classes to memorize (these cover almost any simple page):

- Layout: `flex justify-between items-center gap-4 grid grid-cols-3 mx-auto max-w-4xl`
- Spacing: `p-4 px-6 py-2 m-4 mt-8` (1 unit = 4px)
- Color: `bg-indigo-600 text-white text-gray-700 bg-gray-100`
- Text: `text-xl text-3xl font-bold text-center`
- Shape: `rounded-lg shadow-md border`
- States: `hover:bg-indigo-800 transition focus:ring`
- Responsive: `md:grid-cols-3 sm:flex`

```html
<nav class="flex justify-between items-center bg-indigo-900 text-white px-8 py-4">
  <h1 class="text-xl font-bold">MySite</h1>
  <div class="space-x-6"><a href="#" class="hover:text-yellow-300">Home</a><a href="#" class="hover:text-yellow-300">About</a></div>
</nav>
<div class="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
  <h2 class="text-2xl font-bold mb-4">Card</h2>
  <button class="bg-indigo-600 hover:bg-indigo-800 text-white px-4 py-2 rounded-lg">Click</button>
</div>
```

## 7. MongoDB with Node (Exp 11)

With Mongoose (most common):

```js
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/labdb')
  .then(() => console.log('Connected'))
  .catch(err => console.log(err));

const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  age: Number
}));

async function run() {
  const u = await User.create({ name: 'Asha', age: 20 });          // CREATE
  console.log(await User.find());                                   // READ
  await User.updateOne({ name: 'Asha' }, { age: 21 });              // UPDATE
  await User.deleteOne({ name: 'Asha' });                           // DELETE
  mongoose.connection.close();
}
run();
```

Native driver equivalent: `const { MongoClient } = require('mongodb'); const client = new MongoClient('mongodb://127.0.0.1:27017'); await client.connect(); const col = client.db('labdb').collection('users'); await col.insertOne({...}); await col.find().toArray(); await col.updateOne({filter}, {$set: {...}}); await col.deleteOne({filter});`

Start the database first: `mongod` (service or terminal). Use `127.0.0.1` rather than `localhost` to avoid IPv6 connection problems.

## 8. Integration and JWT (Unit 6, in case of viva or mini project)

React calling Express: add `app.use(require('cors')())` on the server, then in React:

```jsx
React.useEffect(() => {
  fetch('http://localhost:3000/users').then(r => r.json()).then(setUsers);
}, []);
```

JWT in one breath: user logs in, server checks the password and returns a signed token (`jwt.sign({ id }, SECRET, { expiresIn: '1h' })`). The client sends it as `Authorization: Bearer <token>` on later requests. A middleware runs `jwt.verify(token, SECRET)` and only calls `next()` if valid.

## 9. Experiment-by-experiment map

- **Exp 1 HTML/CSS site:** skeleton + navbar + hero + card + footer from section 2.
- **Exp 2 Tailwind:** section 6; practice the CLI build at home.
- **Exp 3 Control flow:** section 3 loops (table, factorial, prime, fibonacci, palindrome).
- **Exp 4 DOM and events:** calculator, show/hide, dynamic list, hover/click handlers.
- **Exp 5 Event loop:** the 4-line output example plus the explanation.
- **Exp 6 Node setup:** `node -v`, `npm init -y`, `npm install`.
- **Exp 7 React Hello World:** offline HTML template.
- **Exp 8 React app:** counter, TODO, temperature converter.
- **Exp 9 HTTP server:** 6-line server.
- **Exp 10 Express CRUD:** the 5 routes.
- **Exp 11 Mongo CRUD:** mongoose block.
- **Exp 12 Mini project:** pick something that reuses all of the above, for example a task manager: React frontend, Express API, Mongo storage.

## 10. Practice drills (timed, no looking at this doc)

Do each in a fresh folder, with Wi-Fi off, in the time shown.

1. (10 min) Page with a navbar; links turn yellow on hover; one has a dropdown index of 3 items.
2. (10 min) Two number inputs, four operation buttons, result shown in a styled card.
3. (8 min) Button that toggles a paragraph; the button text switches between Show and Hide.
4. (10 min) Box that changes color on hover and shows a message on click.
5. (10 min) Form with name and marks; on submit show Pass/Fail and a grade below.
6. (10 min) Dynamic list: add items, click an item to remove it.
7. (10 min) Multiplication table generator for a number the user enters.
8. (15 min) React counter plus a TODO list.
9. (10 min) React temperature converter (both Celsius to Fahrenheit and back).
10. (10 min) Node HTTP server, then convert it to Express with `/` and `/about` routes.
11. (20 min) Express CRUD API with an array, tested via curl.
12. (20 min) Same API, now saving to MongoDB with Mongoose.

## 11. Design tips for "looks nice" marks

- Use one color palette: for example `#4f46e5` main, `#1e1b4b` dark, `#f4f6f8` background.
- Wrap content in a centered `.container` with `max-width`.
- Put forms and results in `.card` boxes with `border-radius` and `box-shadow`.
- Add `transition: 0.3s` to every button and link.
- Always style `:hover` for buttons and links.
- Use `gap` and `padding` generously; cramped is what looks amateur.
- Keep fonts consistent: one family, two sizes plus headings.

## 11b. Questions already asked in this practical (solved)

These were reported by classmates who gave the exam, so treat them as the most likely questions. Each answer uses the offline React setup from section 4 (`React.useState`); in a Vite project, import `useState` instead.

### React questions

**1. Counter, TODO list, or a button that doubles the number in an input**

Counter and TODO are in section 4. The doubling button:

```jsx
function Doubler() {
  const [num, setNum] = React.useState('');
  const [result, setResult] = React.useState(null);
  return (
    <div>
      <input type="number" value={num} onChange={e => setNum(e.target.value)} />
      <button onClick={() => setResult(Number(num) * 2)}>Double it</button>
      {result !== null && <p>Result: {result}</p>}
    </div>
  );
}
```

**2. Book component with props `title` and `author` (2 to 3 books)**

```jsx
function Book({ title, author }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 12, margin: 8, borderRadius: 8 }}>
      <h3>{title}</h3>
      <p>Author: {author}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Book title="Wings of Fire" author="A. P. J. Abdul Kalam" />
      <Book title="The Alchemist" author="Paulo Coelho" />
      <Book title="Clean Code" author="Robert C. Martin" />
    </div>
  );
}
```

**3. Use props and display; parent and child components**

```jsx
function Child({ name, age }) {
  return <p>Hello {name}, you are {age} years old.</p>;
}

function Parent() {
  return (
    <div>
      <h2>Parent Component</h2>
      <Child name="Krithika" age={20} />
      <Child name="Asha" age={19} />
    </div>
  );
}
```

Viva line: the parent passes data down to the child through props; props are read-only.

**4. Display name when entered; when empty show "Name is required"**

```jsx
function NameBox() {
  const [name, setName] = React.useState('');
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter name" />
      {name.trim() === ''
        ? <p style={{ color: 'red' }}>Name is required</p>
        : <p>Hello, {name}!</p>}
    </div>
  );
}
```

If the question says "use props", wrap it: `<NameBox label="Name" />` and use `{label}` inside.

**5. Dollar to rupee converter and vice versa (1 USD = 80 rupees, try 800)**

```jsx
function Converter() {
  const RATE = 80;
  const [usd, setUsd] = React.useState('');
  const [inr, setInr] = React.useState('');

  return (
    <div>
      <h2>Currency Converter (1 USD = {RATE} INR)</h2>
      <div>
        <label>Dollars: </label>
        <input type="number" value={usd}
          onChange={e => { setUsd(e.target.value); setInr(e.target.value === '' ? '' : e.target.value * RATE); }} />
      </div>
      <div>
        <label>Rupees: </label>
        <input type="number" value={inr}
          onChange={e => { setInr(e.target.value); setUsd(e.target.value === '' ? '' : (e.target.value / RATE).toFixed(2)); }} />
      </div>
    </div>
  );
}
```

Check: 800 rupees gives 10 dollars; 10 dollars gives 800 rupees. Typing in either box updates the other.

**6. Age checker: minor or adult**

```jsx
function AgeChecker() {
  const [age, setAge] = React.useState('');
  const [msg, setMsg] = React.useState('');

  const check = () => {
    if (age === '') setMsg('Please enter your age');
    else if (Number(age) < 18) setMsg('You are a Minor');
    else setMsg('You are an Adult');
  };

  return (
    <div>
      <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="Enter age" />
      <button onClick={check}>Check</button>
      <p>{msg}</p>
    </div>
  );
}
```

**7. Marks of 3 subjects: total and average**

```jsx
function Marks() {
  const [m1, setM1] = React.useState(0);
  const [m2, setM2] = React.useState(0);
  const [m3, setM3] = React.useState(0);
  const [show, setShow] = React.useState(false);

  const total = m1 + m2 + m3;
  const avg = (total / 3).toFixed(2);

  return (
    <div>
      <input type="number" placeholder="Subject 1" onChange={e => setM1(Number(e.target.value))} />
      <input type="number" placeholder="Subject 2" onChange={e => setM2(Number(e.target.value))} />
      <input type="number" placeholder="Subject 3" onChange={e => setM3(Number(e.target.value))} />
      <button onClick={() => setShow(true)}>Calculate</button>
      {show && <p>Total: {total} | Average: {avg}</p>}
    </div>
  );
}
```

### HTML, CSS and JavaScript questions

**8. Table of student names and marks, plus their total marks (HTML)**

Plain HTML version (total typed in a last row), then a script version that computes it.

```html
<table id="marksTable">
  <tr><th>Name</th><th>Marks</th></tr>
  <tr><td>Asha</td><td>85</td></tr>
  <tr><td>Ravi</td><td>72</td></tr>
  <tr><td>Meera</td><td>90</td></tr>
  <tr id="totalRow"><td><b>Total</b></td><td id="total"></td></tr>
</table>

<script>
  let sum = 0;
  const rows = document.querySelectorAll('#marksTable tr');
  for (let i = 1; i < rows.length - 1; i++) {      // skip header and total row
    sum += parseInt(rows[i].cells[1].textContent);
  }
  document.getElementById('total').textContent = sum;
</script>
```

If the question says "total marks of each student" with several subjects, add columns `Maths, Science, English, Total` and compute each row's total the same way. Style with the table CSS from section 2.

**9. Name field: if left empty, show an alert "Name is required"**

```html
<form onsubmit="return validate()">
  <label for="name">Name:</label>
  <input type="text" id="name">
  <button type="submit">Submit</button>
</form>

<script>
  function validate() {
    const name = document.getElementById('name').value.trim();
    if (name === '') {
      alert('Name is required');
      return false;          // stops the form from submitting
    }
    alert('Welcome, ' + name);
    return true;
  }
</script>
```

Shortcut: `<input type="text" required>` also blocks empty submission with a browser message, but the question asks for an alert, so use the script.

**10. Navigation bar**

Use the navbar HTML and CSS from sections 1 and 2. Minimum version:

```html
<nav>
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#services">Services</a>
  <a href="#contact">Contact</a>
</nav>
```

```css
nav { background: #1e1b4b; padding: 14px; display: flex; gap: 24px; }
nav a { color: white; text-decoration: none; }
nav a:hover { color: #facc15; }
```

**11. Zoom button and an image placeholder that grows when clicked**

```html
<div id="box" class="placeholder">Image</div>
<button onclick="zoom()">Zoom</button>

<style>
  .placeholder {
    width: 150px; height: 150px;
    background: #c7d2fe;
    display: flex; justify-content: center; align-items: center;
    border-radius: 8px; margin-bottom: 12px;
    transition: 0.3s;
  }
</style>

<script>
  let size = 150;
  function zoom() {
    size += 30;
    const box = document.getElementById('box');
    box.style.width = size + 'px';
    box.style.height = size + 'px';
  }
</script>
```

If an actual image is given, use `<img id="box" src="pic.jpg" width="150">` and change `img.width` the same way. Alternative: `box.style.transform = 'scale(1.2)'` with a running scale variable.

**12. Ordered and unordered lists with CSS**

```html
<h3>Fruits (unordered)</h3>
<ul class="fancy">
  <li>Apple</li>
  <li>Banana</li>
  <li>Mango</li>
</ul>

<h3>Steps (ordered)</h3>
<ol class="steps">
  <li>Open editor</li>
  <li>Write code</li>
  <li>Run it</li>
</ol>

<style>
  ul.fancy { list-style-type: square; color: #4f46e5; padding-left: 30px; }
  ul.fancy li { margin: 6px 0; }
  ol.steps { list-style-type: upper-roman; color: #9333ea; padding-left: 30px; }
  li:hover { background: #e0e7ff; cursor: pointer; }
</style>
```

`list-style-type` values to remember: `disc, circle, square, none` for `ul`; `decimal, lower-alpha, upper-alpha, lower-roman, upper-roman` for `ol`.

### Quick drill from these questions

Rebuild each of the 12 above in a fresh file in under 8 minutes, offline, without opening this doc. The React ones (2 to 7) are the highest priority because your classmates reported React as the "easy" part, so lost marks there hurt most.

## 12. Last-night checklist

- Can you type the HTML skeleton, the starter CSS, the dropdown and the calculator without help?
- Can you write the 3 React components (counter, TODO, converter)?
- Can you write the Express server with all 5 routes from memory?
- Have you tested everything with the internet OFF?
- Are React/Babel files, Tailwind install, and MongoDB confirmed available on the lab setup?
