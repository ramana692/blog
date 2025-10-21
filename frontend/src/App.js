import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RegistrationInfo from './pages/RegistrationInfo';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registrations" element={<RegistrationInfo />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
