// src/components/SecurityAlert.jsx
import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../services/firebase';
import './SecurityAlert.css'; // Simple CSS for modal overlay

const SecurityAlert = () => {
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const alertsRef = ref(db, 'alerts/active');
    
    // Listen for real-time changes
    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data && data.status === 'UNRESOLVED') {
        setAlert(data);
      }
    });
  }, []);

  const handleDismiss = () => {
    // Logic to mark alert as resolved in DB would go here
    setAlert(null); 
  };

  if (!alert) return null;

  return (
    <div className="alert-overlay">
      <div className="alert-box">
        <div className="alert-header">
          <h2>⚠️ SECURITY BREACH DETECTED</h2>
        </div>
        <div className="alert-body">
          <p><strong>Type:</strong> {alert.type} (Cross-Validation Fail)</p>
          <p><strong>Location:</strong> Aisle {alert.aisle}</p>
          <p><strong>Time:</strong> {new Date(alert.timestamp).toLocaleTimeString()}</p>
          <p><strong>Details:</strong> Item removed from shelf but not scanned by cart RFID.</p>
        </div>
        <button onClick={handleDismiss} className="dismiss-btn">ACKNOWLEDGE</button>
      </div>
    </div>
  );
};

export default SecurityAlert;