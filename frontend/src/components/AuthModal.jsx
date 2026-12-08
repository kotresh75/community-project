import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { X, Lock, Mail, User, MapPin, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';

gsap.registerPlugin(useGSAP);

export default function AuthModal({ isOpen, initialMode = 'login', onClose, onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ name: '', email: '', password: '', area: 'Bangalore North' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode || 'login');
      setError('');
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useGSAP(
    () => {
      if (!isOpen) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.auth-dialog-card',
          { opacity: 0, y: 14, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [isOpen], scope: dialogRef }
  );

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);

    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload =
      mode === 'login'
        ? { email: form.email.trim(), password: form.password }
        : {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            community_area: form.area.trim() || 'Bangalore North'
          };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || 'Authentication failed. Please verify your credentials.');
        setLoading(false);
        return;
      }

      localStorage.setItem('cream_token', data.access_token);
      onAuthSuccess(data.access_token, data.user);
      onClose();
    } catch {
      setError('Network error reaching the authentication server.');
    } finally {
      setLoading(false);
    }
  };

  const inputBase = {
    width: '100%',
    padding: '10px 12px 10px 40px',
    border: '1px solid #CBD5E1',
    borderRadius: '8px',
    fontSize: '1rem',
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
    minHeight: '44px'
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 100
      }}
    >
      <div
        className="auth-dialog-card"
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          maxWidth: '440px',
          width: '100%',
          boxShadow: '0 24px 48px -12px rgba(15, 23, 42, 0.25)',
          overflow: 'hidden',
          border: '1px solid #E2E8F0'
        }}
      >
        {/* Clean Light Header */}
        <div
          style={{
            padding: '24px 24px 16px',
            borderBottom: '1px solid #F1F5F9',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BrandLogo size={36} />
            <div>
              <h2 id="auth-modal-title" style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                {mode === 'login' ? 'Sign in to C.R.E.A.M.' : 'Create Citizen Account'}
              </h2>
              <p style={{ margin: '2px 0 0 0', fontSize: '0.84rem', color: '#475569' }}>
                {mode === 'login'
                  ? 'Access your saved checklists, pledges & certificate.'
                  : 'Track clean energy habits in your community ward.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="focus-ring touch-target"
            style={{
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              width: '44px',
              height: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#475569',
              flexShrink: 0
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div style={{ padding: '20px 24px 24px' }}>
          {/* Segmented Mode Switcher */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '6px',
              padding: '4px',
              backgroundColor: '#F1F5F9',
              borderRadius: '10px',
              marginBottom: '20px'
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => { setMode('login'); setError(''); }}
              className="focus-ring touch-target"
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: mode === 'login' ? '#FFFFFF' : 'transparent',
                color: mode === 'login' ? '#0B2545' : '#475569',
                fontWeight: 700,
                fontSize: '0.88rem',
                boxShadow: mode === 'login' ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => { setMode('register'); setError(''); }}
              className="focus-ring touch-target"
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: mode === 'register' ? '#FFFFFF' : 'transparent',
                color: mode === 'register' ? '#047857' : '#475569',
                fontWeight: 700,
                fontSize: '0.88rem',
                boxShadow: mode === 'register' ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FEF2F2',
                border: '1px solid #FECACA',
                color: '#B91C1C',
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '16px'
              }}
            >
              <AlertCircle size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Full Name
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                  <input
                    id="auth-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Anand Kumar"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="focus-ring"
                    style={inputBase}
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@community.org"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="focus-ring"
                  style={inputBase}
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                Password {mode === 'register' && <span style={{ fontWeight: 500, color: '#64748B' }}>(min. 6 characters)</span>}
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="focus-ring"
                  style={{ ...inputBase, paddingRight: '46px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="focus-ring"
                  style={{
                    position: 'absolute',
                    right: '4px',
                    top: '4px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '6px',
                    border: 'none',
                    background: 'transparent',
                    color: '#64748B',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label htmlFor="auth-area" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Community Ward / Area
                </label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                  <input
                    id="auth-area"
                    type="text"
                    required
                    placeholder="e.g. Ward 45 - Malleshwaram"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className="focus-ring"
                    style={inputBase}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={mode === 'login' ? 'btn-primary focus-ring touch-target' : 'btn-green focus-ring touch-target'}
              style={{
                width: '100%',
                padding: '12px 16px',
                marginTop: '4px',
                fontSize: '0.95rem',
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              <span>
                {loading
                  ? 'Processing...'
                  : mode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
