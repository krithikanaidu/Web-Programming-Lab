// TASK: Minor or adult checker.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [age, setAge] = useState('');
  const [msg, setMsg] = useState('');

  const check = () => {
    if (age === '') setMsg('Please enter your age');
    else if (Number(age) < 18) setMsg('You are a Minor');
    else setMsg('You are an Adult');
  };

  return (
    <div className="card">
      <h2>Age Checker</h2>
      <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="Enter age" />
      <button onClick={check}>Check</button>
      <p><b>{msg}</b></p>
    </div>
  );
}

export default App;
