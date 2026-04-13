import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Users, FileText, AlertTriangle, BarChart3, TrendingUp, Activity, CheckCircle, XCircle, Trash2, Ban } from 'lucide-react';
import './AdminDashboard.css';

// Using a placeholder useAuth for now. In a real app, this imports from context
const useAuth = () => ({ user: { name: 'Admin User', role: 'ADMIN' } });

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'notes' | 'reports'>('analytics');

  // MOCK DATA
  const mockUsers = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'STUDENT', status: 'Active' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', role: 'SELLER', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'STUDENT', status: 'Blocked' },
  ];

  const mockNotes = [
    { id: 101, title: 'Advanced Calculus Complete Notes', uploader: 'Bob Johnson', category: 'Mathematics', price: 15.00 },
    { id: 102, title: 'Organic Chemistry Reactions', uploader: 'Diana Prince', category: 'Chemistry', price: 12.50 },
  ];

  const mockReports = [
    { id: 201, reporter: 'Alice Smith', target: 'Note #45: Intro to Bio', reason: 'Copyright Infringement', status: 'Pending' },
    { id: 202, reporter: 'Eve', target: 'User #8 (Tom)', reason: 'Inappropriate language in chat', status: 'Pending' },
  ];

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="admin-profile-summary">
          <div className="admin-avatar-placeholder">AD</div>
          <div className="admin-meta">
            <h4>{user.name}</h4>
            <p>Platform Administrator</p>
          </div>
        </div>
        
        <nav className="admin-nav">
          <button 
            className={`admin-nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={18} /> Analytics & Overview
          </button>
          <button 
            className={`admin-nav-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={18} /> Manage Users
          </button>
          <button 
            className={`admin-nav-btn ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            <FileText size={18} /> Notes Approval
          </button>
          <button 
            className={`admin-nav-btn ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <AlertTriangle size={18} /> Reports Handling
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        {activeTab === 'analytics' && (
          <div className="admin-section animate-fade-in">
            <h2 className="admin-title">Platform Analytics</h2>
            
            <div className="admin-stats-grid">
              <Card className="admin-stat-card">
                <div className="admin-stat-icon green"><TrendingUp size={24} /></div>
                <div className="admin-stat-details">
                  <p>Total Revenue</p>
                  <h3>$12,450.00</h3>
                </div>
              </Card>
              <Card className="admin-stat-card">
                <div className="admin-stat-icon blue"><Activity size={24} /></div>
                <div className="admin-stat-details">
                  <p>Active Users (Monthly)</p>
                  <h3>1,245</h3>
                </div>
              </Card>
              <Card className="admin-stat-card">
                <div className="admin-stat-icon purple"><FileText size={24} /></div>
                <div className="admin-stat-details">
                  <p>Total Resources</p>
                  <h3>856</h3>
                </div>
              </Card>
            </div>
            
            <div className="admin-lists-grid">
              <div className="admin-list-card">
                <h3>Popular Content</h3>
                <ul className="admin-simple-list">
                  <li>
                    <span className="item-name">Machine Learning PyQs</span>
                    <span className="item-metric">340 sales</span>
                  </li>
                  <li>
                    <span className="item-name">Neurology Mind Maps</span>
                    <span className="item-metric">215 sales</span>
                  </li>
                  <li>
                    <span className="item-name">History 101 Midterm Prep</span>
                    <span className="item-metric">189 sales</span>
                  </li>
                </ul>
              </div>
              
              <div className="admin-list-card">
                <h3>Recent Signups</h3>
                <ul className="admin-simple-list">
                  <li>
                    <span className="item-name">johndoe123@gmail.com</span>
                    <span className="item-metric">2 mins ago</span>
                  </li>
                  <li>
                    <span className="item-name">sarah.student@uni.edu</span>
                    <span className="item-metric">15 mins ago</span>
                  </li>
                  <li>
                    <span className="item-name">alex.t@hotmail.com</span>
                    <span className="item-metric">1 hour ago</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="admin-section animate-fade-in">
            <h2 className="admin-title">User Management</h2>
            <Card className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(u => (
                    <tr key={u.id}>
                      <td>#{u.id}</td>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className={`role-badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
                      <td><span className={`status-badge ${u.status.toLowerCase()}`}>{u.status}</span></td>
                      <td className="actions-cell">
                        <Button variant="ghost" size="sm" title="Block User"><Ban size={16} /></Button>
                        <Button variant="ghost" size="sm" className="text-red-500" title="Delete User"><Trash2 size={16} /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="admin-section animate-fade-in">
            <h2 className="admin-title">Pending Notes Approval</h2>
            <Card className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Resource Title</th>
                    <th>Uploader</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockNotes.map(note => (
                    <tr key={note.id}>
                      <td>{note.title}</td>
                      <td>{note.uploader}</td>
                      <td>{note.category}</td>
                      <td>${note.price.toFixed(2)}</td>
                      <td className="actions-cell">
                        <Button variant="primary" size="sm" title="Approve"><CheckCircle size={16} className="mr-1"/> Approve</Button>
                        <Button variant="secondary" size="sm" title="Reject"><XCircle size={16} className="mr-1"/> Reject</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="admin-section animate-fade-in">
            <h2 className="admin-title">Active Reports</h2>
            <Card className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Report ID</th>
                    <th>Reporter</th>
                    <th>Target</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockReports.map(report => (
                    <tr key={report.id}>
                      <td>#{report.id}</td>
                      <td>{report.reporter}</td>
                      <td>{report.target}</td>
                      <td>{report.reason}</td>
                      <td><span className="status-badge pending">{report.status}</span></td>
                      <td className="actions-cell">
                        <Button variant="primary" size="sm">Resolve</Button>
                        <Button variant="ghost" size="sm">Dismiss</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};
