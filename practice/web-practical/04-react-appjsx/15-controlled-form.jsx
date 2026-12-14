// TASK: PREDICTED: form with several fields in one state object, submit shows the data, validation.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({ name: '', email: '', city: 'Mumbai' });
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();                               // stop page reload
    if (form.name.trim() === '') { setError('Name is required'); setSubmitted(null); return; }
    setError('');
    setSubmitted(form);
  };

  return (
    <div className="card">
      <h2>Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
        <select name="city" value={form.city} onChange={handleChange}>
          <option>Mumbai</option><option>Pune</option><option>Delhi</option>
        </select><br />
        <button type="submit">Submit</button>
      </form>
      {error && <p className="error">{error}</p>}
      {submitted && <p className="ok">Saved: {submitted.name}, {submitted.email}, {submitted.city}</p>}
    </div>
  );
}

export default App;
