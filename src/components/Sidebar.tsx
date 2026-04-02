'use client';

import React from 'react';

interface SidebarProps {
  activeTab: 'store' | 'requests' | 'settings';
  setActiveTab: (tab: 'store' | 'requests' | 'settings') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="sidebar">
      <h2>GameStore DB</h2>
      <nav>
        <div 
          className={`nav-link ${activeTab === 'store' ? 'active' : ''}`}
          onClick={() => setActiveTab('store')}
        >
          Store Module
        </div>
        <div 
          className={`nav-link ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('requests')}
        >
          Installation Requests
        </div>
        <div 
          className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
