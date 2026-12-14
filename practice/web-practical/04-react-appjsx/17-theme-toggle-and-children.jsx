// TASK: PREDICTED: toggle dark theme with state; reusable Card using props.children.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function Panel({ title, children }) {            // children = whatever is written inside <Panel>...</Panel>
  return <div className="book"><h3>{title}</h3>{children}</div>;
}

function App() {
  const [dark, setDark] = useState(false);
  const style = { background: dark ? '#111827' : 'white', color: dark ? 'white' : 'black', padding: 20, borderRadius: 12, maxWidth: 460, margin: '40px auto' };

  return (
    <div style={style}>
      <h2 style={{ color: dark ? '#facc15' : '#1e1b4b' }}>{dark ? 'Dark' : 'Light'} theme</h2>
      <button onClick={() => setDark(!dark)}>Toggle theme</button>
      <Panel title="Panel 1"><p>Any content here.</p></Panel>
      <Panel title="Panel 2"><button>A button inside</button></Panel>
    </div>
  );
}

export default App;
