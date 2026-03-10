import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { db } from '../services/firebase';
import { ref, onValue } from 'firebase/database';
import './Dashboard.css';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    activeCarts: 0,
    totalSales: 0,
    theftAlerts: 0
  });

  useEffect(() => {
    // Listen to real-time stats from Firebase
    const statsRef = ref(db, 'analytics');
    onValue(statsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setStats(data);
    });
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="stats-grid">
          <div className="stat-card blue">
            <h3>Active Smart Carts</h3>
            <div className="value">{stats.activeCarts}</div>
            <p>Currently in-store shopping</p>
          </div>
          <div className="stat-card green">
            <h3>Total Revenue (Today)</h3>
            <div className="value">₹{stats.totalSales}</div>
            <p>Paperless transactions [cite: 107]</p>
          </div>
          <div className="stat-card red">
            <h3>Security Incidents</h3>
            <div className="value">{stats.theftAlerts}</div>
            <p>Cross-validation discrepancies</p>
          </div>
        </div>
        
        {/* Placeholder for a chart */}
        <div className="chart-section">
          <h3>Sales vs. Time (Hourly)</h3>
          <div className="chart-placeholder">
            [Chart Component would go here utilizing Recharts]
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;