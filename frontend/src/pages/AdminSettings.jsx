import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const AdminSettings = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});
  const [activeTab, setActiveTab] = useState('users');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Editing states
  const [editingUser, setEditingUser] = useState(null);
  const [editingDonation, setEditingDonation] = useState(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const userObj = JSON.parse(userStr);
    if (!userObj.isAdmin) {
      navigate('/dashboard');
      return;
    }

    fetchUsers();
    fetchDonations();
    fetchSettings();
  }, [navigate]);

  const fetchSettings = async () => {
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/settings`);
      const data = await res.json();
      setSiteSettings(data);
    } catch (err) {}
  };

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  });

  const fetchUsers = async () => {
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/users`, { headers: getHeaders() });
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchDonations = async () => {
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/donations`, { headers: getHeaders() });
      if (!res.ok) throw new Error('Failed to fetch donations');
      const data = await res.json();
      setDonations(data.donations || []);
    } catch (err) {
      setError(err.message);
    }
  };

  const showMessage = (msg, isError = false) => {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(''), 3000);
    } else {
      setSuccess(msg);
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  // User Actions
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (!res.ok) throw new Error('Failed to delete user');
      showMessage('User deleted successfully');
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      showMessage(err.message, true);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(editingUser)
      });
      if (!res.ok) throw new Error('Failed to update user');
      showMessage('User updated successfully');
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      showMessage(err.message, true);
    }
  };

  // Donation Actions
  const handleDeleteDonation = async (id) => {
    if (!window.confirm('Are you sure you want to delete this donation?')) return;
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/donations/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (!res.ok) throw new Error('Failed to delete donation');
      showMessage('Donation deleted successfully');
      setDonations(donations.filter(d => d.id !== id));
    } catch (err) {
      showMessage(err.message, true);
    }
  };

  const handleUpdateDonation = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/donations/${editingDonation.id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(editingDonation)
      });
      if (!res.ok) throw new Error('Failed to update donation');
      showMessage('Donation updated successfully');
      setEditingDonation(null);
      fetchDonations();
    } catch (err) {
      showMessage(err.message, true);
    }
  };

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/admin/settings`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(siteSettings)
      });
      if (!res.ok) throw new Error('Failed to update settings');
      showMessage('Settings updated successfully');
    } catch (err) {
      showMessage(err.message, true);
    }
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper" style={{ marginTop: '20px' }}>
        <h1 className="title" style={{ color: 'var(--text-main)', textAlign: 'left' }}>Admin Dashboard</h1>
        
        {error && <div className="error-message" style={{ marginBottom: '20px' }}>{error}</div>}
        {success && <div style={{ background: 'rgba(0,255,0,0.1)', color: '#4caf50', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{success}</div>}
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            className={`btn ${activeTab === 'users' ? 'btn-primary' : ''}`}
            onClick={() => setActiveTab('users')}
            style={activeTab !== 'users' ? { background: 'var(--glass-bg)', color: 'var(--text-main)' } : {}}
          >
            Manage Users
          </button>
          <button 
            className={`btn ${activeTab === 'donations' ? 'btn-primary' : ''}`}
            onClick={() => setActiveTab('donations')}
            style={activeTab !== 'donations' ? { background: 'var(--glass-bg)', color: 'var(--text-main)' } : {}}
          >
            Manage Donations
          </button>
          <button 
            className={`btn ${activeTab === 'settings' ? 'btn-primary' : ''}`}
            onClick={() => setActiveTab('settings')}
            style={activeTab !== 'settings' ? { background: 'var(--glass-bg)', color: 'var(--text-main)' } : {}}
          >
            Site Analytics
          </button>
        </div>

        <div className="glass-panel" style={{ overflowX: 'auto' }}>
          {activeTab === 'users' && (
            <div>
              <h2 style={{ marginBottom: '20px' }}>Users List</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <th style={{ padding: '12px' }}>ID</th>
                    <th style={{ padding: '12px' }}>Name</th>
                    <th style={{ padding: '12px' }}>Email</th>
                    <th style={{ padding: '12px' }}>Role</th>
                    <th style={{ padding: '12px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px' }}>{u.id}</td>
                      <td style={{ padding: '12px' }}>{u.name}</td>
                      <td style={{ padding: '12px' }}>{u.email}</td>
                      <td style={{ padding: '12px' }}>{u.is_admin ? 'Admin' : 'User'}</td>
                      <td style={{ padding: '12px', display: 'flex', gap: '8px' }}>
                        <button className="btn" style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)' }} onClick={() => setEditingUser(u)}>Edit</button>
                        <button className="btn" style={{ padding: '6px 12px', background: 'rgba(255,0,0,0.2)', color: '#ff4c4c' }} onClick={() => handleDeleteUser(u.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {editingUser && (
                <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                  <h3>Edit User {editingUser.id}</h3>
                  <form onSubmit={handleUpdateUser} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                    <input className="form-input" value={editingUser.name} onChange={e => setEditingUser({...editingUser, name: e.target.value})} required />
                    <input className="form-input" value={editingUser.email} type="email" onChange={e => setEditingUser({...editingUser, email: e.target.value})} required />
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <input type="checkbox" checked={editingUser.is_admin === 1} onChange={e => setEditingUser({...editingUser, is_admin: e.target.checked ? 1 : 0})} />
                      Is Admin
                    </label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button type="submit" className="btn btn-primary">Save Changes</button>
                      <button type="button" className="btn" style={{ background: 'transparent' }} onClick={() => setEditingUser(null)}>Cancel</button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {activeTab === 'donations' && (
            <div>
              <h2 style={{ marginBottom: '20px' }}>Donations List</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <th style={{ padding: '12px' }}>ID</th>
                    <th style={{ padding: '12px' }}>Donor Name</th>
                    <th style={{ padding: '12px' }}>Address</th>
                    <th style={{ padding: '12px' }}>Amount</th>
                    <th style={{ padding: '12px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map(d => (
                    <tr key={d.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px' }}>{d.id}</td>
                      <td style={{ padding: '12px' }}>{d.name}</td>
                      <td style={{ padding: '12px' }}>{d.address}</td>
                      <td style={{ padding: '12px', fontWeight: 'bold', color: 'var(--secondary)' }}>{d.currency} {d.amount}</td>
                      <td style={{ padding: '12px', display: 'flex', gap: '8px' }}>
                        <button className="btn" style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)' }} onClick={() => setEditingDonation(d)}>Edit</button>
                        <button className="btn" style={{ padding: '6px 12px', background: 'rgba(255,0,0,0.2)', color: '#ff4c4c' }} onClick={() => handleDeleteDonation(d.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {editingDonation && (
                <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                  <h3>Edit Donation {editingDonation.id}</h3>
                  <form onSubmit={handleUpdateDonation} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                    <input className="form-input" value={editingDonation.name} onChange={e => setEditingDonation({...editingDonation, name: e.target.value})} required />
                    <input className="form-input" value={editingDonation.address} onChange={e => setEditingDonation({...editingDonation, address: e.target.value})} required />
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <select className="form-input" value={editingDonation.currency} disabled style={{ width: '80px', opacity: 0.6, cursor: 'not-allowed' }}>
                        <option value="$">$</option>
                        <option value="NPR">NPR</option>
                      </select>
                      <input className="form-input" type="number" value={editingDonation.amount} disabled style={{ flex: 1, opacity: 0.6, cursor: 'not-allowed' }} />
                    </div>
                    <small style={{ color: 'var(--text-muted)' }}>* Donation amount and currency cannot be modified.</small>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button type="submit" className="btn btn-primary">Save Changes</button>
                      <button type="button" className="btn" style={{ background: 'transparent' }} onClick={() => setEditingDonation(null)}>Cancel</button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
              <h2 style={{ marginBottom: '20px' }}>Global Impact Analytics</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>These values will be displayed publicly on the dashboard.</p>
              <form onSubmit={handleUpdateSettings} style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) minmax(200px, 1fr)', gap: '20px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Lives Reached</label>
                  <input className="form-input" value={siteSettings.lives_reached || ''} onChange={e => setSiteSettings({...siteSettings, lives_reached: e.target.value})} required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Total Raised</label>
                  <input className="form-input" value={siteSettings.total_raised || ''} onChange={e => setSiteSettings({...siteSettings, total_raised: e.target.value})} required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Active Volunteers</label>
                  <input className="form-input" value={siteSettings.active_volunteers || ''} onChange={e => setSiteSettings({...siteSettings, active_volunteers: e.target.value})} required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Projects Completed</label>
                  <input className="form-input" value={siteSettings.projects_completed || ''} onChange={e => setSiteSettings({...siteSettings, projects_completed: e.target.value})} required />
                </div>
                <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
                  <button type="submit" className="btn btn-primary" style={{ padding: '12px 30px' }}>Save Analytics</button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
