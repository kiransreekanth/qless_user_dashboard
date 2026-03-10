import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css'; 

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo-container">
        {/* QLess Branding */}
        <h2>QLess Admin</h2> 
      </div>
      <nav className="nav-menu">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          Dashboard Overview
        </NavLink>
        <NavLink to="/inventory" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          Inventory Management
        </NavLink>
        <NavLink to="/alerts" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          Security & Alerts Log
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <p>System Status: <span className="status-online">● Online</span></p>
      </div>
    </div>
  );
};

export default Sidebar;