// TASK: Celsius <-> Fahrenheit converter.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [c, setC] = useState('');
  const [f, setF] = useState('');

  const fromC = (v) => { setC(v); setF(v === '' ? '' : (v * 9 / 5 + 32).toFixed(2)); };
  const fromF = (v) => { setF(v); setC(v === '' ? '' : ((v - 32) * 5 / 9).toFixed(2)); };

  return (
    <div className="card">
      <h2>Temperature Converter</h2>
      <div>Celsius: <input type="number" value={c} onChange={e => fromC(e.target.value)} /></div>
      <div>Fahrenheit: <input type="number" value={f} onChange={e => fromF(e.target.value)} /></div>
    </div>
  );
}

export default App;
