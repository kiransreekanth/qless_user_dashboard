import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { db } from '../services/firebase';
import { ref, onValue } from 'firebase/database';

const AlertsLog = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const alertsRef = ref(db, 'alerts/history');
    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Convert object to array and sort by latest
        const logsArray = Object.values(data).sort((a, b) => b.timestamp - a.timestamp);
        setLogs(logsArray);
      }
    });
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <h2>Security Audit Log</h2>
        <table className="alerts-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Type</th>
              <th>Aisle / Location</th>
              <th>Status</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, index) => (
              <tr key={index}>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
                <td>{log.type}</td>
                <td>{log.aisle}</td>
                <td>
                  <span className={`status-badge ${log.status.toLowerCase()}`}>
                    {log.status}
                  </span>
                </td>
                <td>{log.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlertsLog;