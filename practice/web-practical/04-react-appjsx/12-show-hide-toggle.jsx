// TASK: State change: click to show/hide something; also change colour.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [show, setShow] = useState(false);
  const [on, setOn] = useState(false);

  return (
    <div className="card">
      <h2>State Change</h2>
      <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} message</button>
      {show && <p>Now you can see me!</p>}

      <div style={{ marginTop: 20, padding: 20, borderRadius: 10, background: on ? '#fde68a' : '#c7d2fe' }}>
        Light is {on ? 'ON' : 'OFF'}
      </div>
      <button onClick={() => setOn(!on)}>Toggle light</button>
    </div>
  );
}

export default App;
