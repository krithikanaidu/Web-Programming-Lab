// TASK: Marks of 3 subjects: total and average.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [m, setM] = useState({ s1: '', s2: '', s3: '' });
  const [show, setShow] = useState(false);

  const update = (key, val) => setM({ ...m, [key]: val });   // copy old object, change one key
  const total = Number(m.s1) + Number(m.s2) + Number(m.s3);
  const avg = (total / 3).toFixed(2);

  return (
    <div className="card">
      <h2>Marks Calculator</h2>
      <input type="number" placeholder="Subject 1" value={m.s1} onChange={e => update('s1', e.target.value)} />
      <input type="number" placeholder="Subject 2" value={m.s2} onChange={e => update('s2', e.target.value)} />
      <input type="number" placeholder="Subject 3" value={m.s3} onChange={e => update('s3', e.target.value)} />
      <button onClick={() => setShow(true)}>Calculate</button>
      
      {show && <p><b>Total: {total} | Average: {avg}</b></p>}
    </div>
  );
}

export default App;
