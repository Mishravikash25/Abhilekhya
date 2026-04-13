import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';
import { ProtectedRoute } from './components/ProtectedRoute';

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Explore = lazy(() => import('./pages/Explore').then(m => ({ default: m.Explore })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then(m => ({ default: m.ProductDetail })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const Signup = lazy(() => import('./pages/Signup').then(m => ({ default: m.Signup })));
const Profile = lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const Chatbot = lazy(() => import('./pages/Chatbot').then(m => ({ default: m.Chatbot })));
const ChatRooms = lazy(() => import('./pages/ChatRooms').then(m => ({ default: m.ChatRooms })));
const Pyqs = lazy(() => import('./pages/Pyqs').then(m => ({ default: m.Pyqs })));
const MindMaps = lazy(() => import('./pages/MindMaps').then(m => ({ default: m.MindMaps })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })));

import { useAuth } from './context/AuthContext';
import { Button } from './components/ui/Button';
import './App.css';

const AppContent: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="app-container">
      <nav className="navbar glass">
        <div className="nav-container">
          <Link to="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.5px' }}>
            <img src="/logo.png" alt="ABHILEKHYA Logo" style={{ height: '40px', width: 'auto' }} />
            <span className="text-gradient">ABHILEKHYA</span>
          </Link>
          <div className="nav-links">
            <Link to="/explore" className="nav-link">Marketplace</Link>
            <Link to="/pyqs" className="nav-link">PYQs</Link>
            <Link to="/mind-maps" className="nav-link">Mind Maps</Link>
            <Link to="/chat-rooms" className="nav-link">Community</Link>
            <Link to="/chatbot" className="nav-link">AI</Link>
            {user?.role === 'SELLER' && (
              <Link to="/dashboard" className="nav-link">Sell Notes</Link>
            )}
            {user?.role === 'ADMIN' && (
              <Link to="/admin" className="nav-link text-accent" style={{ fontWeight: 600 }}>Admin Panel</Link>
            )}
          </div>
          <div className="nav-actions">
            {user ? (
              <>
                <Link to="/profile" className="nav-link" style={{ fontWeight: 600 }}>{user.name}</Link>
                <Button variant="ghost" onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost">Log In</Button></Link>
                <Link to="/signup"><Button variant="primary">Sign Up</Button></Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="/chat-rooms" element={<ChatRooms />} />
              <Route path="/pyqs" element={<Pyqs />} />
              <Route path="/mind-maps" element={<MindMaps />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<Profile />} />
              </Route>
              
              <Route element={<ProtectedRoute allowedRoles={['SELLER', 'ADMIN']} />}>
                <Route path="/dashboard" element={<Dashboard />} />
              </Route>
              
              <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                <Route path="/admin" element={<AdminDashboard />} />
              </Route>
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <footer className="footer pt-12">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo.png" alt="Abhilekhya Logo" style={{ height: '32px', marginBottom: '1rem' }} />
            <p className="footer-desc">The ultimate ecosystem for learners and educators.</p>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <Link to="/explore">Explore</Link>
            <Link to="/dashboard">Sell Notes</Link>
            <Link to="#">Pricing</Link>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <Link to="#">Help Center</Link>
            <Link to="#">Community</Link>
            <Link to="#">Blog</Link>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <Link to="#">Terms</Link>
            <Link to="#">Privacy</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-text">© 2026 ABHILEKHYA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
        <Toaster position="bottom-right" toastOptions={{ style: { background: '#242424', color: '#fff', border: '1px solid #333' } }} />
      </BrowserRouter>
    </HelmetProvider>
  );
}
