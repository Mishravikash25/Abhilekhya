import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { FileText, ImageIcon, DollarSign, Users, Award } from 'lucide-react';
import './Dashboard.css';

// Assuming useAuth is defined elsewhere, adding a placeholder for compilation
const useAuth = () => ({ user: { name: 'User Student' } });

export const Dashboard: React.FC = () => {
  useAuth(); // Check auth state
  const [activeTab, setActiveTab] = useState<'overview' | 'library' | 'upload'>('overview');
  const [dragActive, setDragActive] = useState(false);
  const [fileState, setFileState] = useState<{ name: string; type: string } | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFileState({ name: file.name, type: file.type });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileState({ name: file.name, type: file.type });
    }
  };

  return (
    <div className="dashboard-container">
      {/* Dashboard Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="user-profile-summary">
          <div className="avatar-placeholder">US</div>
          <div className="user-meta">
            <h4>User Student</h4>
            <p>Student Explorer</p>
          </div>
        </div>
        
        <nav className="dashboard-nav">
          <button 
            className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`nav-btn ${activeTab === 'library' ? 'active' : ''}`}
            onClick={() => setActiveTab('library')}
          >
            My Library
          </button>
          <button 
            className={`nav-btn ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            Upload Notes
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-main">
        {activeTab === 'overview' && (
          <div className="dashboard-section animate-fade-in">
            <h2 className="dashboard-title">Welcome back!</h2>
            
            <div className="stats-grid">
              <Card className="stat-card">
                <div className="stat-icon-wrapper blue"><BookIcon /></div>
                <div className="stat-details">
                  <p>Study Materials</p>
                  <h3>12</h3>
                </div>
              </Card>
              <Card className="stat-card">
                <div className="stat-icon-wrapper green"><DollarSign size={24} /></div>
                <div className="stat-details">
                  <p>Total Earnings</p>
                  <h3>$45.00</h3>
                </div>
              </Card>
              <Card className="stat-card">
                <div className="stat-icon-wrapper pink"><Users size={24} /></div>
                <div className="stat-details">
                  <p>Students Reached</p>
                  <h3>38</h3>
                </div>
              </Card>
            </div>
            
            <div className="recent-activity">
              <h3>Recent Sales</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon"><Award size={20} /></div>
                  <div className="activity-text">
                    <p>Someone purchased <span className="font-semibold">Calculus III Mind Maps</span></p>
                    <span className="activity-time">2 hours ago</span>
                  </div>
                  <div className="activity-amount">+$5.00</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'library' && (
          <div className="dashboard-section animate-fade-in">
            <h2 className="dashboard-title">My Library</h2>
            <div className="library-grid">
              {/* Mock Library Items */}
              <Card className="library-card">
                <div className="library-card-cover ncert-cover">
                  <span className="format-badge">PDF</span>
                </div>
                <div className="library-card-info">
                  <h4>Biology Class 12 NCERT</h4>
                  <Button size="sm" variant="secondary" className="w-full mt-2">Download</Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="dashboard-section animate-fade-in">
            <h2 className="dashboard-title">Upload New Resource</h2>
            <Card className="upload-container">
                <div 
                  className={`upload-zone ${dragActive ? 'active' : ''}`}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                >
                  {fileState ? (
                    <div className="file-preview-details" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                      {fileState.type.startsWith('image/') ? <ImageIcon size={48} className="text-accent" /> : <FileText size={48} className="text-accent" />}
                      <span style={{ fontWeight: 600 }}>{fileState.name}</span>
                      <Button variant="ghost" size="sm" onClick={() => setFileState(null)}>Remove File</Button>
                    </div>
                  ) : (
                    <>
                      <FileText size={24} className="text-secondary" />
                      <p>Drag and drop your PDF, ZIP, or Image file here</p>
                      <span className="upload-divider">or</span>
                      <div className="upload-actions">
                        <label className="btn btn-primary" style={{ cursor: 'pointer', display: 'inline-block', textAlign: 'center' }}>
                          Browse Files
                          <input type="file" style={{ display: 'none' }} onChange={handleFileChange} accept=".pdf,.zip,.png,.jpeg,.jpg" />
                        </label>
                      </div>
                    </>
                  )}
                </div>
              <div className="upload-form">
                <Input label="Title" placeholder="e.g., Quantum Mechanics Full Notes" />
                
                <div className="form-row">
                  <Input label="Price ($)" type="number" placeholder="0.00" />
                  <div className="input-group">
                    <label className="ui-input-label">Category</label>
                    <select className="ui-select">
                      <option>Physics</option>
                      <option>Mathematics</option>
                      <option>Chemistry</option>
                      <option>Computer Science</option>
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label className="ui-input-label">Description</label>
                  <textarea 
                    className="ui-textarea" 
                    rows={4} 
                    placeholder="Describe what's included in your resource..."
                  ></textarea>
                </div>

                <div className="form-actions mt-4">
                  <Button size="lg" className="w-full">Publish Resource</Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

const BookIcon = () => <FileText size={24} />;
