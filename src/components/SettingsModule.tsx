'use client';

import React, { useState } from 'react';
import { APIConfig } from '../types';

interface SettingsModuleProps {
  apiConfig: APIConfig;
  setApiConfig: (config: APIConfig) => void;
}

const SettingsModule: React.FC<SettingsModuleProps> = ({ apiConfig, setApiConfig }) => {
  const [formData, setFormData] = useState<APIConfig>(apiConfig);
  const [testStatus, setTestStatus] = useState<'none' | 'testing' | 'success' | 'error'>('none');

  const handleSave = () => {
    setApiConfig(formData);
    alert('Settings saved successfully!');
  };

  const handleTestConnection = () => {
    setTestStatus('testing');
    setTimeout(() => {
      // Mock test success
      setTestStatus('success');
    }, 1500);
  };

  return (
    <div>
      <div className="header">
        <h1>External API Settings</h1>
      </div>

      <div className="card" style={{ maxWidth: '600px' }}>
        <h3>API Configuration</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Configure the external data source for consoles and games.
        </p>

        <div className="form-group">
          <label className="form-label">Base URL</label>
          <input 
            type="text" 
            className="form-control" 
            placeholder="https://api.external.com/v1"
            value={formData.baseUrl}
            onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">API Key</label>
          <input 
            type="password" 
            className="form-control" 
            placeholder="••••••••••••••••"
            value={formData.apiKey}
            onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Data Types Supported</label>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input 
                type="checkbox" 
                checked={formData.supportConsoles}
                onChange={(e) => setFormData({ ...formData, supportConsoles: e.target.checked })}
              />
              Consoles
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input 
                type="checkbox" 
                checked={formData.supportGames}
                onChange={(e) => setFormData({ ...formData, supportGames: e.target.checked })}
              />
              Games
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button className="btn btn-primary" onClick={handleSave}>Save Settings</button>
          <button className="btn btn-outline" onClick={handleTestConnection}>
            {testStatus === 'testing' ? 'Testing...' : 'Test Connection'}
          </button>
        </div>

        {testStatus === 'success' && (
          <div style={{ marginTop: '1rem', color: 'var(--success)', fontWeight: 600 }}>
            ✓ Connection successful!
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsModule;
