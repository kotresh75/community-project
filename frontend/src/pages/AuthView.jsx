import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Lock,
  Mail,
  User,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Shield
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

gsap.registerPlugin(useGSAP);

export default function AuthView({ initialMode = 'login', onAuthSuccess, onNavigate, t }) {
  const pageRef = useRef(null);
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    area: 'Bangalore North',
    role: 'member',
    admin_code: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMode(initialMode || 'login');
    setError('');
  }, [initialMode]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.auth-page-reveal', {
          opacity: 0,
          y: 14,
          duration: 0.35,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      });
    },
    { dependencies: [mode], scope: pageRef }
  );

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
            community_area: form.area.trim() || 'Bangalore North',
            role: form.role,
            admin_code: form.role === 'coordinator' ? form.admin_code.trim() : ''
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
      onNavigate('home');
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

  const benefits = [
    'Save your 6-step household clean energy checklist in SQLite',
    'Submit verified community pledges & join local drives',
    'Generate your printable Green Citizen Certificate'
  ];

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="focus-ring touch-target"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '8px',
            border: '1px solid #E2E8F0',
            backgroundColor: '#FFFFFF',
            color: '#334155',
            fontSize: '0.88rem',
            fontWeight: 600
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t ? t('auth_back_home') : 'Back to Home'}</span>
        </button>
      </div>

      <section
        aria-labelledby="auth-page-title"
        className="auth-page-reveal"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          minHeight: '520px'
        }}
      >
        {/* Left: Editorial Clean-Energy Visual Panel */}
        <div
          style={{
            backgroundImage: `linear-gradient(145deg, rgba(11, 37, 69, 0.92) 0%, rgba(4, 120, 87, 0.82) 100%), url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#FFFFFF',
            padding: '40px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '24px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <BrandLogo size={40} />
              <span style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif" }}>
                C.R.E.A.M.
              </span>
            </div>

            <h1 id="auth-page-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, margin: '0 0 12px 0', lineHeight: 1.15 }}>
              {mode === 'login' ? (t ? t('auth_login_title') : 'Welcome Back to the Portal') : (t ? t('auth_reg_title') : 'Join Your Clean Energy Community')}
            </h1>
            <p style={{ margin: 0, fontSize: '0.98rem', color: 'rgba(255, 255, 255, 0.88)', lineHeight: 1.6, maxWidth: '48ch' }}>
              {mode === 'login'
                ? (t ? t('auth_login_desc') : 'Sign in with your citizen account to sync your household habits, pledges, and neighborhood drives.')
                : (t ? t('auth_reg_desc') : 'Create a free citizen account to track household energy transitions across your local ward.')}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.18)' }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FDE68A', marginBottom: '8px' }}>
                Guest Access (No Sign-In)
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.85)' }}>
                <li>• Live Open-Meteo &amp; NASA Data</li>
                <li>• All Solar, Biogas &amp; Bill Calculators</li>
                <li>• Govt. Schemes, Vendors &amp; Articles</li>
              </ul>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6EE7B7', marginBottom: '8px' }}>
                Signed-In Citizen Access
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem', color: '#ECFDF5' }}>
                {benefits.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                    <CheckCircle2 size={14} color="#6EE7B7" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Sign In / Sign Up Form Panel */}
        <div style={{ padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ maxWidth: '420px', width: '100%', margin: '0 auto' }}>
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
                marginBottom: '24px'
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => { setMode('login'); setError(''); }}
                className="focus-ring touch-target"
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: mode === 'login' ? '#FFFFFF' : 'transparent',
                  color: mode === 'login' ? '#0B2545' : '#475569',
                  fontWeight: 700,
                  fontSize: '0.92rem',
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
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: mode === 'register' ? '#FFFFFF' : 'transparent',
                  color: mode === 'register' ? '#047857' : '#475569',
                  fontWeight: 700,
                  fontSize: '0.92rem',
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
                  fontSize: '0.86rem',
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
                  <label htmlFor="page-auth-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Full Name
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                    <input
                      id="page-auth-name"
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
                <label htmlFor="page-auth-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                  <input
                    id="page-auth-email"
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
                <label htmlFor="page-auth-password" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Password {mode === 'register' && <span style={{ fontWeight: 500, color: '#64748B' }}>(min. 6 characters)</span>}
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                  <input
                    id="page-auth-password"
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
                  <label htmlFor="page-auth-area" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Community Ward / Area
                  </label>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={18} color="#64748B" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                    <input
                      id="page-auth-area"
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

              {mode === 'register' && (
                <div>
                  <label htmlFor="page-auth-role" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Account Role
                  </label>
                  <select
                    id="page-auth-role"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="focus-ring touch-target"
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: 600, backgroundColor: '#FFFFFF', color: '#0F172A' }}
                  >
                    <option value="member">Citizen Member</option>
                    <option value="coordinator">Admin / Coordinator</option>
                  </select>
                </div>
              )}

              {mode === 'register' && form.role === 'coordinator' && (
                <div>
                  <label htmlFor="page-auth-admin-code" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#B45309', marginBottom: '6px' }}>
                    Admin Access Code
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Shield size={18} color="#B45309" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '13px' }} />
                    <input
                      id="page-auth-admin-code"
                      type="password"
                      required
                      placeholder="Enter Admin / Coordinator code"
                      value={form.admin_code}
                      onChange={(e) => setForm({ ...form, admin_code: e.target.value })}
                      className="focus-ring"
                      style={{ ...inputBase, borderColor: '#F59E0B' }}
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
                <span>{loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
