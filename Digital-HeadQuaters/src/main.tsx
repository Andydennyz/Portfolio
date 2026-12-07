import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import './App.tsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<main><h1>Dashboard</h1></main>} />
        <Route path="/projects" element={<main><h1>Projects</h1></main>} />
        <Route path="/tasks" element={<main><h1>Tasks</h1></main>} />
        <Route path="/team" element={<main><h1>Team</h1></main>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

export default App;