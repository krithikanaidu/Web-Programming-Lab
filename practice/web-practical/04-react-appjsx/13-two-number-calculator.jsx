// TASK: Two number calculator in React with four operations.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');

  const calc = (op) => {
    const x = parseFloat(a), y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) { setResult('Enter both numbers'); return; }
    if (op === '+') setResult(x + y);
    if (op === '-') setResult(x - y);
    if (op === '*') setResult(x * y);
    if (op === '/') setResult(y === 0 ? 'Cannot divide by 0' : x / y);
  };

  return (
    <div className="card">
      <h2>Calculator</h2>
      <input type="number" value={a} onChange={e => setA(e.target.value)} placeholder="Number 1" />
      <input type="number" value={b} onChange={e => setB(e.target.value)} placeholder="Number 2" />
      <div>
        <button onClick={() => calc('+')}>+</button>
        <button onClick={() => calc('-')}>-</button>
        <button onClick={() => calc('*')}>x</button>
        <button onClick={() => calc('/')}>/</button>
      </div>
      <p><b>Result: {result}</b></p>
    </div>
  );
}

export default App;
