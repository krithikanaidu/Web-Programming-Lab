// TASK: Unit 3: React Router for SPAs. Offline demo with hash-based routing; real React Router code is shown in comments.
// HOW TO USE: replace the whole of src/App.jsx with this file. Put App.css next to it in src/.
// RUN: npm run dev (Vite) or npm start (create-react-app)
import { useState, useEffect } from 'react';
import './App.css';

/* REAL React Router (needs npm install react-router-dom):
     import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
     <BrowserRouter>
       <nav><Link to="/">Home</Link> <Link to="/about">About</Link></nav>
       <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
       </Routes>
     </BrowserRouter>
   This demo gives the same behaviour without any library: */

function Home()    { return <p>Home page</p>; }
function About()   { return <p>About page</p>; }
function Contact() { return <p>Contact page</p>; }

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  useEffect(() => {
    const onChange = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  let page = <Home />;
  if (route === '#/about') page = <About />;
  else if (route === '#/contact') page = <Contact />;

  return (
    <div className="card">
      <nav><a href="#/">Home</a> | <a href="#/about">About</a> | <a href="#/contact">Contact</a></nav>
      <h2>{route}</h2>
      {page}
    </div>
  );
}

export default App;
