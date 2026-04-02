'use client';

import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import StoreModule from '../components/StoreModule';
import RequestsModule from '../components/RequestsModule';
import SettingsModule from '../components/SettingsModule';
import { APIConfig } from '../types';
import '../styles/dashboard.css';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'store' | 'requests' | 'settings'>('store');
  const [apiConfig, setApiConfig] = useState<APIConfig>({
    baseUrl: 'https://api.external.com/v1',
    apiKey: 'sk_test_123456789',
    supportConsoles: true,
    supportGames: true
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'store':
        return <StoreModule apiConfig={apiConfig} />;
      case 'requests':
        return <RequestsModule />;
      case 'settings':
        return <SettingsModule apiConfig={apiConfig} setApiConfig={setApiConfig} />;
      default:
        return <StoreModule apiConfig={apiConfig} />;
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}
