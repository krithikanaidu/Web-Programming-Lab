// TASK: Display name when entered; when empty display "Name is required".
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function NameBox({ label }) {
  const [name, setName] = useState('');
  return (
    <div className="card">
      <h2>{label}</h2>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter name" />
      {name.trim() === ''
        ? <p className="error">Name is required</p>
        : <p className="ok">Hello, {name}!</p>}
    </div>
  );
}
function App() { return <NameBox label="Your Name" />; }

export default App;
