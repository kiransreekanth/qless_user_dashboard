import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardHome from './pages/DashboardHome';
import Inventory from './pages/Inventory';
import AlertsLog from './pages/AlertsLog';
import SecurityAlert from './components/SecurityAlert';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Global Security Pop-up (Always Active) */}
        <SecurityAlert />
        
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/alerts" element={<AlertsLog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;