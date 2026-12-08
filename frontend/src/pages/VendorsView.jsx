import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sun, Flame, Wind, Zap, ArrowRight } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const TECHNOLOGIES = [
  {
    name: 'Solar Photovoltaic (PV)',
    icon: Sun,
    color: '#D97706',
    bg: '#FEF3C7',
    source: 'Direct Sunlight',
    how: 'Semiconductor silicon cells convert photons directly into electricity (DC → AC via inverter).',
    bestFor: 'Home electricity, net-metering, daytime appliances & agricultural pumps.',
    benefit: 'Cuts grid bills up to 80%; eligible for PM Surya Ghar ₹78,000 DBT subsidy.'
  },
  {
    name: 'Solar Thermal Water Heating',
    icon: Zap,
    color: '#EA580C',
    bg: '#FFEDD5',
    source: 'Solar Heat Energy',
    how: 'Evacuated glass tubes absorb solar heat and transfer it directly to water in an insulated tank.',
    bestFor: 'Morning hot water in homes, hostels, apartments, and hospitals.',
    benefit: 'Replaces 2,000W electric geysers with zero electricity consumption.'
  },
  {
    name: 'Community Biogas (Bioenergy)',
    icon: Flame,
    color: '#059669',
    bg: '#ECFDF5',
    source: 'Segregated Kitchen & Cattle Waste',
    how: 'Anaerobic bacteria break down wet organic matter in an oxygen-free dome to produce methane gas.',
    bestFor: 'Community kitchens, eco-villages, farms & organic garden fertilizer.',
    benefit: 'Eliminates landfill methane emissions and produces free organic compost.'
  },
  {
    name: 'Appliance Efficiency (LED & BLDC)',
    icon: Wind,
    color: '#2563EB',
    bg: '#EFF6FF',
    source: 'Demand-Side Conservation',
    how: '9W LEDs and 28W brushless DC fans deliver identical light/airflow using 60–85% fewer watts.',
    bestFor: 'Every household—even renters with zero roof space.',
    benefit: 'Lowest upfront cost with immediate monthly electricity bill reduction.'
  }
];

export default function VendorsView({ onNavigate }) {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.re-reveal', {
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

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="re-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#047857', marginBottom: '4px' }}>
          Clean Energy Fundamentals • Easy Citizen &amp; Review Guide
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          Renewable Energy 101: Technologies Explained
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '68ch' }}>
          Understand how each clean energy technology works, where it fits best in your home or neighborhood, and why it matters for India’s energy transition.
        </p>
      </header>

      <div className="re-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        {TECHNOLOGIES.map((tech) => {
          const Icon = tech.icon;
          return (
            <article key={tech.name} style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderTop: `4px solid ${tech.color}`, borderRadius: '14px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <Icon size={22} color={tech.color} aria-hidden="true" />
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: tech.color, backgroundColor: tech.bg, padding: '3px 10px', borderRadius: '9999px' }}>
                  {tech.source}
                </span>
              </div>

              <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>{tech.name}</h2>

              <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', lineHeight: 1.55 }}>
                <div>
                  <dt style={{ fontWeight: 700, color: '#64748B', fontSize: '0.76rem' }}>How it works</dt>
                  <dd style={{ margin: 0, color: '#334155' }}>{tech.how}</dd>
                </div>
                <div>
                  <dt style={{ fontWeight: 700, color: '#64748B', fontSize: '0.76rem' }}>Best suited for</dt>
                  <dd style={{ margin: 0, color: '#334155' }}>{tech.bestFor}</dd>
                </div>
                <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '8px' }}>
                  <dt style={{ fontWeight: 700, color: '#047857', fontSize: '0.76rem' }}>Key benefit</dt>
                  <dd style={{ margin: 0, color: '#0F172A', fontWeight: 600 }}>{tech.benefit}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>

      <div className="re-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ fontSize: '0.92rem', color: '#334155', fontWeight: 600 }}>
          Ready to calculate your own household savings or check subsidy eligibility?
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => onNavigate('estimator')} className="btn-primary focus-ring touch-target" style={{ padding: '10px 16px', fontSize: '0.86rem' }}>
            <span>Try Impact Estimator</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => onNavigate('articles')} className="btn-green focus-ring touch-target" style={{ padding: '10px 16px', fontSize: '0.86rem' }}>
            <span>Read Gov &amp; Non-Gov Blogs</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
