// TASK: Button that doubles the number in an input.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [num, setNum] = useState('');
  const [result, setResult] = useState(null);

  return (
    <div className="card">
      <h2>Doubler</h2>
      <input type="number" value={num} onChange={e => setNum(e.target.value)} />
      <button onClick={() => setResult(Number(num) * 2)}>Double it</button>
      {result !== null && <p><b>Result: {result}</b></p>}
    </div>
  );
}

export default App;
