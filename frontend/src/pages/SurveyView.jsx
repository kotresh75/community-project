import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ClipboardList, Send, Lock } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function SurveyView({ user, token, onOpenAuth, t }) {
  const pageRef = useRef(null);
  const [surveys, setSurveys] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    ward_name: '',
    primary_cooking_fuel: 'LPG',
    rooftop_solar_status: 'Interested',
    wet_waste_segregation: 'Daily',
    monthly_bill_inr: 2000,
    notes: ''
  });

  const loadSurveys = () => {
    fetch('/api/community/surveys')
      .then((r) => r.json())
      .then((d) => setSurveys(d.surveys || []))
      .catch(() => setSurveys([]));
  };

  useEffect(() => {
    loadSurveys();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.surv-reveal', {
          opacity: 0,
          y: 12,
          duration: 0.35,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      });
    },
    { scope: pageRef }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.ward_name.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/community/surveys', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || localStorage.getItem('cream_token') || ''}`
        },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setForm({ ...form, ward_name: '', notes: '' });
        loadSurveys();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="surv-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#0D9488', marginBottom: '4px' }}>
          {t ? t('surv_kicker') : 'SQLite Persistent Field Data • Zero Dummy Records'}
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          {t ? t('nav_survey') : 'Citizen Field Survey'}
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          {t ? t('surv_subtitle') : 'Record real household energy, clean cooking, and waste-segregation baselines across community wards.'}
        </p>
      </header>

      <div className="surv-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0' }}>
            Submit Household Survey
          </h2>
          {!user ? (
            <div style={{ padding: '18px', borderRadius: '12px', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#92400E', marginBottom: '6px' }}>
                <Lock size={16} aria-hidden="true" />
                <span>Signed-In Citizens Only</span>
              </div>
              <p style={{ margin: '0 0 14px 0', fontSize: '0.88rem', color: '#B45309', lineHeight: 1.5 }}>
                Guests can view recorded ward surveys on the right. Sign in or create a citizen account to submit a new household survey.
              </p>
              <button type="button" onClick={() => onOpenAuth('login')} className="btn-primary focus-ring touch-target" style={{ padding: '8px 16px', fontSize: '0.86rem' }}>
                Sign In / Create Account
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label htmlFor="s-ward" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                Ward / Locality Name
              </label>
              <input
                id="s-ward"
                type="text"
                required
                placeholder="e.g. Malleshwaram Ward 45"
                value={form.ward_name}
                onChange={(e) => setForm({ ...form, ward_name: e.target.value })}
                className="focus-ring touch-target"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label htmlFor="s-fuel" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Cooking Fuel
                </label>
                <select
                  id="s-fuel"
                  value={form.primary_cooking_fuel}
                  onChange={(e) => setForm({ ...form, primary_cooking_fuel: e.target.value })}
                  className="focus-ring touch-target"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
                >
                  <option value="LPG">LPG</option>
                  <option value="Electric Induction">Electric Induction</option>
                  <option value="Biogas">Biogas</option>
                  <option value="Firewood / Biomass">Firewood / Biomass</option>
                </select>
              </div>
              <div>
                <label htmlFor="s-solar" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Rooftop Solar
                </label>
                <select
                  id="s-solar"
                  value={form.rooftop_solar_status}
                  onChange={(e) => setForm({ ...form, rooftop_solar_status: e.target.value })}
                  className="focus-ring touch-target"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
                >
                  <option value="Installed">Installed</option>
                  <option value="Interested">Interested</option>
                  <option value="Applied Subsidy">Applied Subsidy</option>
                  <option value="No Space">No Terrace Space</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label htmlFor="s-waste" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Wet-Waste Segregation
                </label>
                <select
                  id="s-waste"
                  value={form.wet_waste_segregation}
                  onChange={(e) => setForm({ ...form, wet_waste_segregation: e.target.value })}
                  className="focus-ring touch-target"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
                >
                  <option value="Daily">Daily Segregated</option>
                  <option value="Partial">Partial</option>
                  <option value="Not Yet">Not Yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="s-bill" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Monthly Bill (₹)
                </label>
                <input
                  id="s-bill"
                  type="number"
                  min="0"
                  value={form.monthly_bill_inr}
                  onChange={(e) => setForm({ ...form, monthly_bill_inr: Number(e.target.value) || 0 })}
                  className="focus-ring touch-target"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem' }}
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-green focus-ring touch-target" style={{ width: '100%', padding: '12px 16px' }}>
              <Send size={16} aria-hidden="true" />
              <span>{submitting ? 'Saving...' : 'Submit Survey to Database'}</span>
            </button>
          </form>
          )}
        </section>

        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <ClipboardList size={18} color="#0D9488" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
              Recorded Field Surveys ({surveys.length})
            </h2>
          </div>

          {surveys.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569' }}>
              No field surveys recorded yet. Submit the first household response on the left.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '420px', overflowY: 'auto' }}>
              {surveys.map((s) => (
                <div key={s.id} style={{ padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#0F172A', fontSize: '0.92rem' }}>
                    <span>{s.ward_name}</span>
                    <span style={{ color: '#047857', fontVariantNumeric: 'tabular-nums' }}>₹{s.monthly_bill_inr}/mo</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '4px' }}>
                    Cooking: {s.primary_cooking_fuel} • Solar: {s.rooftop_solar_status} • Waste: {s.wet_waste_segregation}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
