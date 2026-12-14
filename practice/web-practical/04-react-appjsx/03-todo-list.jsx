// TASK: TODO list: add items, delete items, mark done.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
 // these are two variable which are needed, and the state will keep on changing
  const [task, setTask] = useState("");
  const [items, setItems] = useState([]); // array in which you will be storing the list of tasks

  const add = () => {
    if (task.trim() === "") return; //if the task is empty do nothing
    setItems([...items, { text: task, done: false }]); // storing the task in the array in the given format
    setTask(""); // reset the input
  };
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));
  const toggle = (i) =>
    setItems(
      items.map((it, idx) => (idx === i ? { ...it, done: !it.done } : it)),
    );

  return (
    <div className="card">
      <h2>TODO List</h2>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="New Task"
      />
      <button onClick={add}>Add</button>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <span
              onClick={() => toggle(i)}
              style={{
                textDecoration: it.done ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {it.text}
            </span>{" "}
            <button onClick={() => remove(i)}>x</button>
          </li>
        ))}
      </ul>
      <p>{items.length === 0 ? "No tasks yet" : items.length + "task(s)"}</p>
    </div>
  );
}

export default App;
