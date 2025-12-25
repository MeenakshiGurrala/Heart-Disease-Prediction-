import React from 'react';
import Predictor from './components/Predictor';
import './styles.css';

function App() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <img src="/logo.png" alt="Logo" className="logo" />
        <nav>
          <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      {/* Main content */}
      <main className="main-container">
        <h1>Heart Disease Prediction</h1>
        <Predictor />
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Heart Disease Prediction App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
