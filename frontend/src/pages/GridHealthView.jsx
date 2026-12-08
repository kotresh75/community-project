import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Zap, Send } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function GridHealthView() {
  const pageRef = useRef(null);
  const [outages, setOutages] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [outageHoursMonth, setOutageHoursMonth] = useState(12);
  const [form, setForm] = useState({
    ward_name: '',
    duration_minutes: 45,
    voltage_issue: 'Low Voltage',
    backup_used: 'Solar Inverter'
  });

  const loadOutages = () => {
    fetch('/api/community/outages')
      .then((r) => r.json())
      .then((d) => setOutages(d.outages || []))
      .catch(() => setOutages([]));
  };

  useEffect(() => {
    loadOutages();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.grid-reveal', {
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
      const res = await fetch('/api/community/outages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setForm({ ...form, ward_name: '' });
        loadOutages();
      }
    } finally {
      setSubmitting(false);
    }
  };

  // DG backup ~ Rs 30/kWh vs Solar+Battery ~ Rs 7/kWh for 1.5 kW average load
  const monthlyKwhBackup = outageHoursMonth * 1.5;
  const dieselCostMonth = Math.round(monthlyKwhBackup * 30);
  const solarStorageCostMonth = Math.round(monthlyKwhBackup * 7);

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="grid-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#DC2626', marginBottom: '4px' }}>
          SDG 7 &amp; SDG 11 • SQLite Outage Log + DG vs. Solar Storage Economics
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          Grid Reliability &amp; Outage Intelligence
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          Compare diesel generator backup cost vs. solar battery storage and log real ward power outages into SQLite.
        </p>
      </header>

      <div className="grid-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        {/* Left: DG vs Solar Cost */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
            Diesel Backup vs. Solar+Battery Cost
          </h2>
          <label htmlFor="out-hrs" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
            Monthly Outage Hours: <strong>{outageHoursMonth} hrs/month</strong>
          </label>
          <input
            id="out-hrs"
            type="range"
            min="2"
            max="60"
            value={outageHoursMonth}
            onChange={(e) => setOutageHoursMonth(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#DC2626', minHeight: '44px', marginBottom: '12px' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#B91C1C' }}>Diesel Generator (₹30/kWh)</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                ₹{dieselCostMonth.toLocaleString('en-IN')}/mo
              </div>
            </div>
            <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#047857' }}>Solar + Battery (₹7/kWh)</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                ₹{solarStorageCostMonth.toLocaleString('en-IN')}/mo
              </div>
            </div>
          </div>
        </section>

        {/* Right: Log Ward Outage */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
            Report Ward Power Outage
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              type="text"
              required
              placeholder="Ward / Street Name"
              aria-label="Ward name"
              value={form.ward_name}
              onChange={(e) => setForm({ ...form, ward_name: e.target.value })}
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input
                type="number"
                min="5"
                required
                aria-label="Duration in minutes"
                value={form.duration_minutes}
                onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) || 15 })}
                className="focus-ring touch-target"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem' }}
              />
              <select
                aria-label="Backup used"
                value={form.backup_used}
                onChange={(e) => setForm({ ...form, backup_used: e.target.value })}
                className="focus-ring touch-target"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
              >
                <option value="Solar Inverter">Solar Inverter</option>
                <option value="Diesel Generator">Diesel Generator</option>
                <option value="No Backup">No Backup</option>
              </select>
            </div>
            <button type="submit" disabled={submitting} className="btn-primary focus-ring touch-target" style={{ width: '100%', padding: '10px 16px' }}>
              <Send size={15} aria-hidden="true" />
              <span>{submitting ? 'Logging...' : 'Log Outage'}</span>
            </button>
          </form>
        </section>
      </div>

      <section className="grid-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Zap size={18} color="#DC2626" aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#0F172A' }}>
            Recent Logged Outages ({outages.length})
          </h2>
        </div>
        {outages.length === 0 ? (
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569' }}>No ward outages logged yet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
            {outages.map((o) => (
              <div key={o.id} style={{ padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.9rem' }}>{o.ward_name}</div>
                <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '2px' }}>
                  {o.duration_minutes} mins • Backup: {o.backup_used}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
