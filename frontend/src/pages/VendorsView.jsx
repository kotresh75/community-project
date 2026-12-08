import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Wrench, ExternalLink, CheckSquare, Check } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const QUOTE_CHECKS = [
  'ALMM-approved solar PV modules (mandatory for PM Surya Ghar subsidy)',
  'Minimum 5-year Comprehensive Maintenance Contract (CMC) included',
  '25-year linear performance warranty certificate on solar panels',
  'DISCOM net-metering & bi-directional meter coordination included',
  'Vendor is empanelled on pmsuryaghar.gov.in for your state DISCOM'
];

const DISCOMS = [
  { name: 'BESCOM (Bengaluru & surrounding districts)', url: 'https://bescom.karnataka.gov.in' },
  { name: 'MESCOM (Mangaluru & coastal Karnataka)', url: 'https://mescom.karnataka.gov.in' },
  { name: 'HESCOM (Hubballi-Dharwad & Belagavi)', url: 'https://hescom.karnataka.gov.in' },
  { name: 'PM Surya Ghar National Vendor Directory', url: 'https://pmsuryaghar.gov.in' }
];

export default function VendorsView() {
  const pageRef = useRef(null);
  const [checked, setChecked] = useState([true, true, false, false, false]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.vend-reveal', {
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

  const toggle = (i) => {
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="vend-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#0284C7', marginBottom: '4px' }}>
          Quality Assurance &amp; Official DISCOM Directories
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          Empanelled Vendors &amp; Quote Verifier
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          Verify vendor quotes before paying an advance and open official Karnataka DISCOM &amp; MNRE empanelled portals.
        </p>
      </header>

      <div className="vend-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <CheckSquare size={18} color="#059669" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
              5-Point Vendor Quote Checklist ({checked.filter(Boolean).length}/5)
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {QUOTE_CHECKS.map((label, i) => {
              const on = checked[i];
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(i)}
                  className="focus-ring touch-target"
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: on ? '1px solid #86EFAC' : '1px solid #E2E8F0',
                    backgroundColor: on ? '#F0FDF4' : '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <span style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '6px',
                    border: on ? '2px solid #059669' : '2px solid #CBD5E1',
                    backgroundColor: on ? '#059669' : '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {on && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
                  </span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#0F172A' }}>{label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Wrench size={18} color="#0284C7" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
              Official DISCOM &amp; Empanelment Portals
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {DISCOMS.map((d) => (
              <a
                key={d.name}
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring touch-target"
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  backgroundColor: '#F8FAFC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  textDecoration: 'none',
                  color: '#0F172A',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}
              >
                <span>{d.name}</span>
                <ExternalLink size={16} color="#2563EB" aria-hidden="true" style={{ flexShrink: 0 }} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
