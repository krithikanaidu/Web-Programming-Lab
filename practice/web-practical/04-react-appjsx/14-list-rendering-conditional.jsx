// TASK: PREDICTED: render a list with map(), filter it, conditional message, props to a child item.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function Student({ name, marks }) {
  return <li>{name} - {marks} {marks >= 40 ? <span className="ok">Pass</span> : <span className="error">Fail</span>}</li>;
}

function App() {
  const students = [
    { id: 1, name: 'Asha', marks: 85 },
    { id: 2, name: 'Ravi', marks: 35 },
    { id: 3, name: 'Meera', marks: 72 },
  ];
  const [onlyPass, setOnlyPass] = useState(false);
  const list = onlyPass ? students.filter(s => s.marks >= 40) : students;

  return (
    <div className="card">
      <h2>Students</h2>
      <button onClick={() => setOnlyPass(!onlyPass)}>{onlyPass ? 'Show all' : 'Show only pass'}</button>
      <ul>
        {list.map(s => <Student key={s.id} name={s.name} marks={s.marks} />)}
      </ul>
    </div>
  );
}

export default App;
