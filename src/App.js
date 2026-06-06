import React from 'react';
import logo from './logo.svg';
import './App.css';

const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Welcome to the modernized <strong>iXluda-Tech</strong> React Application.
        </p>
        <div className="features">
          <h3>Project Features</h3>
          <ul>
            <li>React 18 & Modern Hooks</li>
            <li>Dockerized Workflow</li>
            <li>Continuous Integration with Travis CI</li>
            <li>Production-ready Nginx Deployment</li>
          </ul>
        </div>
      </header>
    </div>
  );
};

export default App;
