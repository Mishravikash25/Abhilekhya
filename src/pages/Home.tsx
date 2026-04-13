import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/ui/Button';
import { ArrowRight, BookOpen, Search, Zap, CheckCircle, UploadCloud, TrendingUp, Cpu } from 'lucide-react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <Helmet>
        <title>ABHILEKHYA | The Premium Study Ecosystem</title>
        <meta name="description" content="The ultimate SaaS platform for students. Access high-quality handwritten notes, previous year questions (PYQs), and AI tools to ace any exam." />
      </Helmet>
      
      {/* SaaS Premium Hero Section */}
      <section className="saas-hero-section">
        <div className="saas-hero-badge">
          <span className="saas-badge-dot"></span>
          ABHILEKHYA OS 2.0 is now live
        </div>
        <h1 className="saas-hero-title">
          Master your subjects with <br />
          <span className="text-muted">supreme clarity.</span>
        </h1>
        <p className="saas-hero-subtitle">
          The all-in-one operating system for ambitious students. A curated marketplace of premium college notes, university PYQs, and an intelligent AI study companion natively integrated.
        </p>
        <div className="saas-hero-actions">
          <Button size="lg" variant="primary" rightIcon={<ArrowRight size={16} />} onClick={() => navigate('/explore')}>
            Start Exploring
          </Button>
          <Button size="lg" variant="secondary" onClick={() => navigate('/login')}>
            Sign in
          </Button>
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section className="saas-trust-section">
        <p className="trust-label">TRUSTED BY STUDENTS AT TOP UNIVERSITIES</p>
        <div className="trust-metrics">
           <div className="metric"><h2>50k+</h2><p>Premium Notes</p></div>
           <div className="metric"><h2>99%</h2><p>Match Accuracy</p></div>
           <div className="metric"><h2>$1M+</h2><p>Earned by Sellers</p></div>
           <div className="metric"><h2>24/7</h2><p>AI Availability</p></div>
        </div>
      </section>

      {/* Stripe-style Features Grid */}
      <section className="saas-features-section">
        <div className="saas-container">
          <p className="saas-section-label">INFRASTRUCTURE FOR LEARNING</p>
          <h2 className="saas-section-title">Everything you need to <br/>scale your academic performance.</h2>
          
          <div className="saas-features-grid">
            <div className="saas-feature-block">
              <div className="saas-icon-box"><BookOpen size={20} /></div>
              <h3>Curated Marketplace</h3>
              <p>Forget digging through random Google Drives. Access a verified, searchable database of high-quality university notes and mind maps graded for accuracy.</p>
            </div>
            
            <div className="saas-feature-block">
              <div className="saas-icon-box"><Cpu size={20} /></div>
              <h3>Native AI Companion</h3>
              <p>Stuck on an equation? Our proprietary educational AI gives you instant clarification natively integrated into your reading workflow.</p>
            </div>
            
            <div className="saas-feature-block">
              <div className="saas-icon-box"><UploadCloud size={20} /></div>
              <h3>Zero-Friction Selling</h3>
              <p>Upload your semester notes, set a price, and get paid instantly. We handle the discovery, authentication, and secure delivery infrastructure.</p>
            </div>
            
            <div className="saas-feature-block">
              <div className="saas-icon-box"><CheckCircle size={20} /></div>
              <h3>University PYQs</h3>
              <p>Decades of previous year questions perfectly digitized, indexed, and categorized by our OCR pipeline, making finding exact matches effortless.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="saas-cta-section">
        <div className="saas-container ta-center">
          <h2 className="saas-cta-title">Ready to upgrade your workflow?</h2>
          <p className="saas-cta-subtitle">Join the thousands of students already experiencing the future of learning.</p>
          <Button size="lg" variant="primary" onClick={() => navigate('/signup')}>
            Create your free account
          </Button>
        </div>
      </section>
    </div>
  );
};
