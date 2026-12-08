import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Recycle, ShieldAlert } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function RecyclingView({ t }) {
  const pageRef = useRef(null);
  const [batteryCount, setBatteryCount] = useState(2);
  const [batteryType, setBatteryType] = useState('lead_acid');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.rec-reveal', {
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

  const unitExchangeInr = batteryType === 'lead_acid' ? 2200 : 1200;
  const estBuyback = batteryCount * unitExchangeInr;

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="rec-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#16A34A', marginBottom: '4px' }}>
          {t ? t('rec_kicker') : 'SDG 15 • CPCB E-Waste & Battery Waste Management Rules'}
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          {t ? t('rec_title') : 'Solar & Battery E-Waste Recycling'}
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          {t ? t('rec_subtitle') : 'Estimate authorized buyback exchange value for spent inverter batteries and prevent heavy-metal soil & groundwater contamination.'}
        </p>
      </header>

      <div className="rec-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Recycle size={18} color="#16A34A" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
              Inverter Battery Exchange Estimator
            </h2>
          </div>

          <div>
            <label htmlFor="rec-type" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
              Battery Chemistry
            </label>
            <select
              id="rec-type"
              value={batteryType}
              onChange={(e) => setBatteryType(e.target.value)}
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
            >
              <option value="lead_acid">150Ah Lead-Acid Inverter Battery (~₹2,200/unit buyback)</option>
              <option value="lithium">Lithium-Ion Solar Storage Pack (~₹1,200/unit cell recovery)</option>
            </select>
          </div>

          <div>
            <label htmlFor="rec-count" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
              Number of Spent Units: <strong>{batteryCount}</strong>
            </label>
            <input
              id="rec-count"
              type="range"
              min="1"
              max="10"
              value={batteryCount}
              onChange={(e) => setBatteryCount(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#16A34A', minHeight: '44px' }}
            />
          </div>

          <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#047857' }}>Estimated Authorized Exchange Value</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
              ₹{estBuyback.toLocaleString('en-IN')}
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <ShieldAlert size={18} color="#DC2626" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
              Safe Disposal &amp; Material Recovery
            </h2>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: '#334155', lineHeight: 1.55 }}>
            <li><strong>Never dump in municipal bins:</strong> Lead-acid batteries and damaged PV cells contain lead, sulfuric acid, and cadmium that leach into groundwater.</li>
            <li><strong>Extended Producer Responsibility (EPR):</strong> Return spent batteries only to CPCB/KSPCB-authorized dealers or OEM buyback centers.</li>
            <li><strong>PV Module Circularity:</strong> Decommissioned silicon solar panels allow recovery of glass, aluminum frames, copper, and silver.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
