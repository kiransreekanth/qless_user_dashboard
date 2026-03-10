import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="top-header">
      <div className="header-title">
        <h3>Store Control Center - Kochi Branch</h3>
      </div>
      <div className="user-profile">
        <span className="user-name">Admin User</span>
        <div className="avatar">A</div>
      </div>
    </header>
  );
};

export default Header;