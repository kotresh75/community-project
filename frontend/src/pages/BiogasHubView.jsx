import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Flame, ArrowRight } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function BiogasHubView({ onNavigate, t }) {
  const pageRef = useRef(null);
  const [wetWasteKgDay, setWetWasteKgDay] = useState(25);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.bio-reveal', {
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

  // Standard anaerobic digestion yields: 1 kg wet waste -> ~0.04 m3 biogas; 1 m3 biogas ~ 0.45 kg LPG
  const dailyBiogasM3 = +(wetWasteKgDay * 0.04).toFixed(2);
  const monthlyBiogasM3 = +(dailyBiogasM3 * 30).toFixed(1);
  const annualLpgCylinders = +((monthlyBiogasM3 * 12 * 0.45) / 14.2).toFixed(1);
  const annualCompostKg = Math.round(wetWasteKgDay * 365 * 0.3);

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="bio-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#047857', marginBottom: '4px' }}>
          {t ? t('bio_kicker') : 'SDG 11 & SDG 15 • GOBARdhan Wet-Waste Circularity'}
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          {t ? t('nav_biogas_hub') : 'Biogas & Compost Hub'}
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          {t ? t('bio_subtitle') : 'Calculate clean methane cooking gas and organic compost output from segregated household or community wet waste.'}
        </p>
      </header>

      <div className="bio-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
            Daily Wet-Waste Input
          </h2>
          <label htmlFor="bio-kg" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
            Segregated Kitchen / Organic Waste (kg per day): <strong>{wetWasteKgDay} kg/day</strong>
          </label>
          <input
            id="bio-kg"
            type="range"
            min="2"
            max="250"
            value={wetWasteKgDay}
            onChange={(e) => setWetWasteKgDay(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#059669', minHeight: '44px' }}
          />
          <p style={{ margin: '12px 0 0 0', fontSize: '0.86rem', color: '#475569', lineHeight: 1.55 }}>
            Standard yield: 1 kg of segregated organic food waste generates ~0.04 m³ of biogas plus ~0.30 kg of nutrient-rich organic compost slurry.
          </p>
        </section>

        <section style={{ background: 'linear-gradient(145deg, #064E3B 0%, #059669 100%)', color: '#FFFFFF', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A7F3D0', fontSize: '0.82rem', fontWeight: 700 }}>
            <Flame size={16} aria-hidden="true" />
            <span>Estimated Biogas &amp; Compost Yield</span>
          </div>

          <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)' }}>Daily Clean Biogas</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.6rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                {dailyBiogasM3} m³
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)' }}>Monthly Biogas</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.6rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                {monthlyBiogasM3} m³
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)' }}>LPG Cylinders Replaced</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.35rem', fontWeight: 800, color: '#FDE68A', fontVariantNumeric: 'tabular-nums' }}>
                {annualLpgCylinders} / yr
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)' }}>Organic Compost</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.35rem', fontWeight: 800, color: '#A7F3D0', fontVariantNumeric: 'tabular-nums' }}>
                {annualCompostKg.toLocaleString('en-IN')} kg/yr
              </dd>
            </div>
          </dl>

          <button type="button" onClick={() => onNavigate('schemes')} className="btn-primary focus-ring touch-target" style={{ width: '100%', padding: '10px 16px' }}>
            <span>View GOBARdhan &amp; Bioenergy Subsidies</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>
      </div>
    </div>
  );
}
