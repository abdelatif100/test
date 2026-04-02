'use client';

import React, { useState } from 'react';
import { Console, ConsoleCategory, ConsoleCondition, APIConfig } from '../types';

const INITIAL_CONSOLES: Console[] = [
  {
    id: '1',
    name: 'PlayStation 5 Slim',
    category: 'PlayStation',
    condition: 'New',
    price: 499.99,
    quantityAvailable: 5,
    includedAccessories: ['DualSense Controller', 'HDMI Cable'],
    storageCapacity: '1TB SSD',
    firmwareVersion: '23.01-07.01.01'
  },
  {
    id: '2',
    name: 'Nintendo Switch OLED',
    category: 'Handheld',
    condition: 'New',
    price: 349.99,
    quantityAvailable: 10,
    includedAccessories: ['Joy-Con', 'Dock'],
    storageCapacity: '64GB',
  }
];

interface StoreModuleProps {
  apiConfig: APIConfig;
}

const StoreModule: React.FC<StoreModuleProps> = ({ apiConfig }) => {
  const [consoles, setConsoles] = useState<Console[]>(INITIAL_CONSOLES);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConsole, setEditingConsole] = useState<Console | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Console>>({
    name: '',
    category: 'PlayStation',
    condition: 'New',
    price: 0,
    quantityAvailable: 0,
    includedAccessories: [],
    externalId: ''
  });

  const filteredConsoles = consoles.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (console?: Console) => {
    if (console) {
      setEditingConsole(console);
      setFormData(console);
    } else {
      setEditingConsole(null);
      setFormData({
        name: '',
        category: 'PlayStation',
        condition: 'New',
        price: 0,
        quantityAvailable: 0,
        includedAccessories: [],
        externalId: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingConsole) {
      setConsoles(consoles.map(c => c.id === editingConsole.id ? { ...formData, id: c.id } as Console : c));
    } else {
      const newConsole = { ...formData, id: Math.random().toString(36).substr(2, 9) } as Console;
      setConsoles([...consoles, newConsole]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this console?')) {
      setConsoles(consoles.filter(c => c.id !== id));
    }
  };

  const handleFetchFromAPI = async () => {
    if (!formData.externalId) return alert('Enter an External ID first');
    
    // Mock API Fetch
    console.log(`Fetching ${formData.externalId} from ${apiConfig.baseUrl} with key ${apiConfig.apiKey}`);
    
    // Simulate network delay
    setTimeout(() => {
      setFormData({
        ...formData,
        name: `API Console ${formData.externalId}`,
        price: 299.99,
        storageCapacity: '500GB',
        condition: 'Refurbished'
      });
    }, 500);
  };

  return (
    <div>
      <div className="header">
        <h1>Console Store</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>+ Add Console</button>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <input 
          type="text" 
          placeholder="Search consoles..." 
          className="form-control"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Condition</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredConsoles.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong><br/><small style={{color: '#64748b'}}>{c.storageCapacity}</small></td>
                  <td>{c.category}</td>
                  <td>{c.condition}</td>
                  <td>${c.price.toFixed(2)}</td>
                  <td>{c.quantityAvailable}</td>
                  <td>
                    <button className="btn btn-outline" style={{ marginRight: '0.5rem' }} onClick={() => handleOpenModal(c)}>Edit</button>
                    <button className="btn btn-outline" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="card" style={{ width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2>{editingConsole ? 'Edit Console' : 'Add Console'}</h2>
            
            <div className="form-group" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <label className="form-label">External ID (Optional)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.externalId || ''}
                  onChange={(e) => setFormData({...formData, externalId: e.target.value})}
                />
              </div>
              <button className="btn btn-secondary" onClick={handleFetchFromAPI}>Fetch</button>
            </div>

            <div className="form-group">
              <label className="form-label">Console Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  className="form-control"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value as ConsoleCategory})}
                >
                  <option value="PlayStation">PlayStation</option>
                  <option value="Xbox">Xbox</option>
                  <option value="Nintendo">Nintendo</option>
                  <option value="Retro">Retro</option>
                  <option value="Handheld">Handheld</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Condition</label>
                <select 
                  className="form-control"
                  value={formData.condition}
                  onChange={(e) => setFormData({...formData, condition: e.target.value as ConsoleCondition})}
                >
                  <option value="New">New</option>
                  <option value="Used - Excellent">Used - Excellent</option>
                  <option value="Refurbished">Refurbished</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Price</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={formData.price || 0}
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Quantity</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={formData.quantityAvailable || 0}
                  onChange={(e) => setFormData({...formData, quantityAvailable: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Storage Capacity</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.storageCapacity || ''}
                onChange={(e) => setFormData({...formData, storageCapacity: e.target.value})}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save Console</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreModule;
