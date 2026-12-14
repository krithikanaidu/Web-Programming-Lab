// TASK: Parent and child components; data goes down via props, events go up via callback props.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function Child({ name, age, onGreet }) {
  return (
    <div className="book">
      <p>Child says: Hello {name}, age {age}</p>
      <button onClick={() => onGreet(name)}>Greet parent</button>
    </div>
  );
}

function Parent() {
  const [msg, setMsg] = useState('');
  return (
    <div className="card">
      <h2>Parent Component</h2>
      <Child name="Asha" age={20} onGreet={n => setMsg(n + ' clicked the button')} />
      <Child name="Ravi" age={19} onGreet={n => setMsg(n + ' clicked the button')} />
      <p className="ok">{msg}</p>
    </div>
  );
}

const App = Parent;

export default App;
