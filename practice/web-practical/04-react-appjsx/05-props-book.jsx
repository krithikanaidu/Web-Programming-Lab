// TASK: Book component with props title and author; show 3 books.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import './App.css';

// CHILD: receives props
function Book({ title, author }) {
  return (
    <div className="book">
      <h3>{title}</h3>
      <p>Author: {author}</p>
    </div>
  );
}

// PARENT: passes props
function App() {
  return (
    <div className="card">
      <h2>My Books</h2>
      <Book title="Wings of Fire" author="A. P. J. Abdul Kalam" />
      <Book title="The Alchemist" author="Paulo Coelho" />
      <Book title="Clean Code" author="Robert C. Martin" />
    </div>
  );
}

export default App;
