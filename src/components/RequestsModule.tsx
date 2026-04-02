'use client';

import React, { useState } from 'react';
import { InstallationRequest, RequestStatus, Game, GameInstallationStatus } from '../types';

const INITIAL_REQUESTS: InstallationRequest[] = [
  {
    id: '1',
    customerName: 'John Doe',
    phoneNumber: '555-0199',
    consoleName: 'PlayStation 4 Pro',
    category: 'PlayStation',
    receivedDate: '2026-03-31',
    status: 'In Progress',
    games: [
      { id: 'g1', name: 'Bloodborne', estimatedSizeGB: 32, status: 'Installed' },
      { id: 'g2', name: 'God of War', estimatedSizeGB: 45, status: 'Not Started' }
    ]
  },
  {
    id: '2',
    customerName: 'Jane Smith',
    phoneNumber: '555-0122',
    consoleName: 'Nintendo Switch',
    category: 'Handheld',
    receivedDate: '2026-04-01',
    status: 'Pending',
    games: [
      { id: 'g3', name: 'Mario Odyssey', estimatedSizeGB: 5.6, status: 'Not Started' }
    ]
  }
];

const RequestsModule: React.FC = () => {
  const [requests, setRequests] = useState<InstallationRequest[]>(INITIAL_REQUESTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState<InstallationRequest | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<InstallationRequest>>({
    customerName: '',
    phoneNumber: '',
    consoleName: '',
    category: 'PlayStation',
    receivedDate: new Date().toISOString().split('T')[0],
    status: 'Pending',
    games: []
  });

  const filteredRequests = requests.filter(r => 
    r.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.phoneNumber.includes(searchTerm)
  );

  const handleOpenModal = (request?: InstallationRequest) => {
    if (request) {
      setEditingRequest(request);
      setFormData(request);
    } else {
      setEditingRequest(null);
      setFormData({
        customerName: '',
        phoneNumber: '',
        consoleName: '',
        category: 'PlayStation',
        receivedDate: new Date().toISOString().split('T')[0],
        status: 'Pending',
        games: []
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingRequest) {
      setRequests(requests.map(r => r.id === editingRequest.id ? { ...formData, id: r.id } as InstallationRequest : r));
    } else {
      const newRequest = { ...formData, id: Math.random().toString(36).substr(2, 9) } as InstallationRequest;
      setRequests([...requests, newRequest]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this request?')) {
      setRequests(requests.filter(r => r.id !== id));
    }
  };

  const handleAddGame = () => {
    const newGame: Game = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      estimatedSizeGB: 0,
      status: 'Not Started'
    };
    setFormData({ ...formData, games: [...(formData.games || []), newGame] });
  };

  const handleUpdateGame = (gameId: string, updates: Partial<Game>) => {
    const updatedGames = (formData.games || []).map(g => g.id === gameId ? { ...g, ...updates } : g);
    setFormData({ ...formData, games: updatedGames });
  };

  const handleFetchGame = async (gameId: string) => {
    const game = (formData.games || []).find(g => g.id === gameId);
    if (!game?.externalId) return alert('Enter an External Game ID first');
    
    // Mock API Fetch
    setTimeout(() => {
      handleUpdateGame(gameId, {
        name: `Fetched Game ${game.externalId}`,
        estimatedSizeGB: 25.5,
      });
    }, 500);
  };

  const getStatusClass = (status: RequestStatus) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'In Progress': return 'status-in-progress';
      case 'Completed': return 'status-completed';
      case 'Delivered': return 'status-delivered';
      default: return '';
    }
  };

  return (
    <div>
      <div className="header">
        <h1>Installation Requests</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>+ Add Request</button>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <input 
          type="text" 
          placeholder="Search by customer or phone..." 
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
                <th>Customer</th>
                <th>Console</th>
                <th>Games</th>
                <th>Received</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.customerName}</strong><br/><small>{r.phoneNumber}</small></td>
                  <td>{r.consoleName}<br/><small style={{color: '#64748b'}}>{r.category}</small></td>
                  <td>{r.games.length} games</td>
                  <td>{r.receivedDate}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(r.status)}`}>
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline" style={{ marginRight: '0.5rem' }} onClick={() => handleOpenModal(r)}>View/Edit</button>
                    <button className="btn btn-outline" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(r.id)}>Delete</button>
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
          <div className="card" style={{ width: '700px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2>{editingRequest ? 'Edit Request' : 'New Installation Request'}</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.customerName || ''}
                  onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.phoneNumber || ''}
                  onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Console Type</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.consoleName || ''}
                  onChange={(e) => setFormData({...formData, consoleName: e.target.value})}
                  placeholder="e.g. PS5, Switch OLED"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select 
                  className="form-control"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as RequestStatus})}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3>Games List</h3>
                <button className="btn btn-outline" onClick={handleAddGame}>+ Add Game</button>
              </div>

              {(formData.games || []).map((game) => (
                <div key={game.id} className="card" style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 0.5fr', gap: '1rem', alignItems: 'flex-end' }}>
                    <div className="form-group">
                      <label className="form-label">Game Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={game.name}
                        onChange={(e) => handleUpdateGame(game.id, { name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Size (GB)</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        value={game.estimatedSizeGB}
                        onChange={(e) => handleUpdateGame(game.id, { estimatedSizeGB: parseFloat(e.target.value) })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">External ID</label>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={game.externalId || ''}
                          onChange={(e) => handleUpdateGame(game.id, { externalId: e.target.value })}
                        />
                        <button className="btn btn-secondary" onClick={() => handleFetchGame(game.id)}>⟳</button>
                      </div>
                    </div>
                    <button 
                      className="btn" 
                      style={{ color: 'var(--danger)', background: 'transparent' }}
                      onClick={() => setFormData({ ...formData, games: formData.games?.filter(g => g.id !== game.id) })}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Installation Status</label>
                    <select 
                      className="form-control"
                      value={game.status}
                      onChange={(e) => handleUpdateGame(game.id, { status: e.target.value as GameInstallationStatus })}
                    >
                      <option value="Not Started">Not Started</option>
                      <option value="Installed">Installed</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestsModule;
