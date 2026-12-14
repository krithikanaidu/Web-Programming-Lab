// TASK: PREDICTED: useEffect with setInterval (stopwatch) and cleanup; also run-once effect.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  // runs when `running` changes; returns a cleanup function
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  // runs once on load
  useEffect(() => { document.title = 'Stopwatch'; }, []);

  return (
    <div className="card">
      <h2>Stopwatch: {seconds}s</h2>
      <button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start'}</button>
      <button onClick={() => { setRunning(false); setSeconds(0); }}>Reset</button>
    </div>
  );
}

export default App;
