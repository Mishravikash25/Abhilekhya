import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Mail, Lock, User, Briefcase } from 'lucide-react';
import './Auth.css';

export const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'STUDENT' | 'SELLER'>('STUDENT');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Signup failed');
      
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join Abhilekhya today. Are you a student or a seller?</p>
        </div>
        
        {error && <div className="auth-error">{error}</div>}
        
        <form onSubmit={handleSignup} className="auth-form">
          <div className="role-selector">
            <button 
              type="button" 
              className={`role-btn ${role === 'STUDENT' ? 'active' : ''}`}
              onClick={() => setRole('STUDENT')}
            >
              <User size={18} /> Student
            </button>
            <button 
              type="button" 
              className={`role-btn ${role === 'SELLER' ? 'active' : ''}`}
              onClick={() => setRole('SELLER')}
            >
              <Briefcase size={18} /> Seller
            </button>
          </div>

          <Input 
            label="Full Name" 
            type="text" 
            placeholder="John Doe" 
            leftIcon={<User size={16}/>}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="you@example.com" 
            leftIcon={<Mail size={16}/>}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••" 
            leftIcon={<Lock size={16}/>}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="auth-actions">
            <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
              Sign Up
            </Button>
          </div>
        </form>
        
        <div className="auth-footer">
          <p>Already have an account? <Link to="/login" className="text-gradient">Log in</Link></p>
        </div>
      </Card>
    </div>
  );
};
