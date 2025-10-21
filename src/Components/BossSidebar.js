import React from 'react';
// import './BossSidebar.css'; // Optional if using CSS module

const BossSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="sidebar">
      <h2>Boss Panel</h2>
      <ul>
        <li onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>Dashboard</li>
        <li onClick={() => setActiveTab('export')} className={activeTab === 'export' ? 'active' : ''}>Export Orders</li>
        <li onClick={() => setActiveTab('profile')} className={activeTab === 'profile' ? 'active' : ''}>Profile</li>
      </ul>
    </div>
  );
};

export default BossSidebar;
