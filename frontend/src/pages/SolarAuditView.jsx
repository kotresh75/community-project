import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sun, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function SolarAuditView({ onNavigate }) {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.sdg7-reveal', {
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

  const pillars = [
    {
      num: '7.1',
      title: 'Universal Clean Electricity Access',
      desc: 'Ensure affordable, reliable, and modern electricity for urban and rural households without polluting diesel backup.'
    },
    {
      num: '7.2',
      title: 'Increase Renewable Energy Share',
      desc: 'Expand decentralized rooftop solar PV so communities generate clean power right where they consume it.'
    },
    {
      num: '7.3',
      title: 'Double Energy Efficiency Rate',
      desc: 'Shift from 60W bulbs and 75W ceiling fans to 9W LEDs and 28W BLDC fans to cut wasted grid power.'
    }
  ];

  const steps = [
    { title: '1. Sunlight Hits PV Panels', desc: 'Silicon solar cells absorb daylight and produce Direct Current (DC) electricity silently with zero moving parts.' },
    { title: '2. Inverter Converts to AC Power', desc: 'A grid-tied solar inverter converts DC into standard 230V AC electricity for your home appliances.' },
    { title: '3. Net-Meter Credits Surplus', desc: 'Extra daytime units flow back to the DISCOM grid and get deducted from your evening electricity bill.' }
  ];

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header
        className="sdg7-reveal"
        style={{
          background: 'linear-gradient(135deg, #92400E 0%, #D97706 100%)',
          color: '#FFFFFF',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '24px'
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 700, color: '#FEF3C7', marginBottom: '10px' }}>
          <Sun size={16} aria-hidden="true" />
          <span>United Nations Sustainable Development Goal 7</span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, margin: '0 0 10px 0', lineHeight: 1.15 }}>
          SDG 7: Affordable &amp; Clean Energy
        </h1>
        <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.9)', maxWidth: '65ch', lineHeight: 1.6 }}>
          Ensure access to affordable, reliable, sustainable, and modern energy for all by combining rooftop solar generation with household energy efficiency.
        </p>
      </header>

      {/* SDG 7 Targets */}
      <section className="sdg7-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
          Core SDG 7 Targets Explained
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {pillars.map((p) => (
            <div key={p.num} style={{ padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#FFFBEB' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#B45309', marginBottom: '4px' }}>Target {p.num}</div>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>{p.title}</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: 1.55 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How Solar Works */}
      <section className="sdg7-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
          How Rooftop Solar Supports SDG 7 in Practice
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {steps.map((s) => (
            <div key={s.title} style={{ padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0F172A', marginBottom: '6px' }}>{s.title}</div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Actions */}
      <div className="sdg7-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 600, color: '#047857' }}>
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>Every 1 kWh saved or generated cleanly avoids 0.82 kg CO₂ on India’s grid (CEA baseline).</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => onNavigate('estimator')} className="btn-primary focus-ring touch-target" style={{ padding: '10px 16px', fontSize: '0.88rem' }}>
            <Zap size={16} aria-hidden="true" />
            <span>Open Impact Estimator</span>
          </button>
          <button type="button" onClick={() => onNavigate('schemes')} className="btn-green focus-ring touch-target" style={{ padding: '10px 16px', fontSize: '0.88rem' }}>
            <span>View Solar Subsidies</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
