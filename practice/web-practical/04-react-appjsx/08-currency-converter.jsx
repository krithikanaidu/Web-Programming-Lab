// TASK: Dollars <-> rupees with 1 USD = 80 INR (try 800).
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const RATE = 80;
  const [usd, setUsd] = useState('');
  const [inr, setInr] = useState('');

  const fromUsd = (v) => { setUsd(v); setInr(v === '' ? '' : v * RATE); };
  const fromInr = (v) => { setInr(v); setUsd(v === '' ? '' : (v / RATE).toFixed(2)); };

  return (
    <div className="card">
      <h2>USD to INR (1 USD = {RATE} INR)</h2>
      <div>Dollars: <input type="number" value={usd} onChange={e => fromUsd(e.target.value)} /></div>
      <div>Rupees: <input type="number" value={inr} onChange={e => fromInr(e.target.value)} /></div>
    </div>
  );
}

export default App;
