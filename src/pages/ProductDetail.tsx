import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Check, Star, Download, ShieldCheck, Clock, ArrowLeft } from 'lucide-react';
import './ProductDetail.css';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  console.log("Product ID:", id);

  return (
    <div className="pdp-container animate-fade-in">
      {/* Notion-style header */}
      <div className="pdp-header">
        <div style={{ position: 'absolute', top: '1.5rem', left: '2rem', zIndex: 10 }}>
          <Link to="/explore" style={{ textDecoration: 'none' }}>
            <Button variant="ghost" className="glass" leftIcon={<ArrowLeft size={16}/>}>Back to Marketplace</Button>
          </Link>
        </div>
        <div className="pdp-cover-image"></div>
        <div className="pdp-icon-wrapper glass">
          <span className="pdp-emoji">📘</span>
        </div>
      </div>

      <div className="pdp-content-grid">
        {/* Left Column: Details */}
        <div className="pdp-main-details">
          <h1 className="pdp-title">Quantum Mechanics Full Notes (Semester 1)</h1>
          <div className="pdp-author-section">
            <Avatar fallback="D" size="md" />
            <div className="author-info">
              <span className="author-name">Dr. Richard Feynman</span>
              <span className="author-badge text-gradient">Verified Educator</span>
            </div>
            <div className="pdp-rating">
              <Star size={16} fill="var(--accent-green)" color="var(--accent-green)" />
              <span className="rating-score">4.9</span>
              <span className="rating-count">(128 reviews)</span>
            </div>
          </div>

          <div className="pdp-description description-block">
            <h3>About this resource</h3>
            <p>This comprehensive set of handwritten notes covers the entire syllabus for introductory Quantum Mechanics. Beautifully diagrammed and logically structured, these notes are perfect for quick revision before midterms and finals.</p>
            
            <h4>What's included:</h4>
            <ul>
              <li>Wave-particle duality & Uncertainty Principle</li>
              <li>Schrödinger Equation derivations</li>
              <li>Quantum Harmonic Oscillator</li>
              <li>Hydrogen Atom simplified models</li>
            </ul>
            
            <div className="info-cards">
              <div className="info-card glass">
                <span className="glass-icon"><Clock size={20}/></span>
                <div>
                  <strong>Length</strong>
                  <p>124 Pages</p>
                </div>
              </div>
              <div className="info-card glass">
                <span className="glass-icon"><Download size={20}/></span>
                <div>
                  <strong>Format</strong>
                  <p>High-Res PDF</p>
                </div>
              </div>
            </div>
          </div>

          <div className="review-section" style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Student Reviews</h3>
            <div className="review-card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                <strong>Alex Turner</strong> <span style={{ color: 'var(--accent-green)' }}>★ 5.0</span>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>These notes perfectly summarize the entire semester. Passed my final with an A because of the specific derivations included.</p>
            </div>
            <div className="review-card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                <strong>Emma Swan</strong> <span style={{ color: 'var(--accent-green)' }}>★ 4.8</span>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>Very clean handwriting and logical progression. Would love if they added more practice problems, but 100% worth the price.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Checkout Card (Gumroad style) */}
        <aside className="pdp-checkout-sidebar">
          <Card className="checkout-card">
            <h2 className="price-tag">$12.00</h2>
            <p className="price-subtitle">Instant PDF Access</p>
            
            <div className="checkout-actions">
              <Button size="lg" variant="primary" className="w-full">Buy Now</Button>
              <Button size="lg" variant="secondary" className="w-full" onClick={() => alert("Preview Document Modal Opened")}>Preview Extract</Button>
            </div>
            
            <div className="checkout-guarantees">
              <div className="guarantee-item">
                <Check size={16} className="text-success" /> Instant access
              </div>
              <div className="guarantee-item">
                <ShieldCheck size={16} className="text-success" /> Secure payment
              </div>
              <div className="guarantee-item">
                <Check size={16} className="text-success" /> Lifetime updates
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
};
