import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Flame, Trees, ArrowRight } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function GridHealthView({ onNavigate }) {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.sdg11-reveal', {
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
      <header
        className="sdg11-reveal"
        style={{
          background: 'linear-gradient(135deg, #065F46 0%, #1D4ED8 100%)',
          color: '#FFFFFF',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '24px'
        }}
      >
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#A7F3D0', marginBottom: '10px' }}>
          United Nations Sustainable Development Goals 11 &amp; 15
        </div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, margin: '0 0 10px 0', lineHeight: 1.15 }}>
          SDG 11 &amp; SDG 15: Sustainable Cities &amp; Life on Land
        </h1>
        <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.9)', maxWidth: '68ch', lineHeight: 1.6 }}>
          How neighborhood wet-waste biogas plants and smoke-free clean cooking protect urban air quality, reduce landfills, and preserve forest ecosystems.
        </p>
      </header>

      <div className="sdg11-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        {/* SDG 11 Card */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderTop: '4px solid #059669', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#047857', fontWeight: 700, fontSize: '0.82rem', marginBottom: '8px' }}>
              <Flame size={18} aria-hidden="true" />
              <span>SDG 11 • Sustainable Cities &amp; Communities</span>
            </div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
              Community Biogas &amp; Zero-Landfill Wet Waste
            </h2>
            <p style={{ margin: '0 0 12px 0', fontSize: '0.92rem', color: '#334155', lineHeight: 1.6 }}>
              When organic kitchen waste rots in open municipal landfills, it releases methane—a potent greenhouse gas—and pollutes groundwater.
            </p>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '6px', lineHeight: 1.5 }}>
              <li><strong>Source Segregation:</strong> Separating daily wet food scraps enables neighborhood bio-methanation.</li>
              <li><strong>Clean Fuel + Fertilizer:</strong> 1 kg of wet waste yields ~0.04 m³ of cooking gas plus nutrient-rich organic compost.</li>
            </ul>
          </div>

          <button type="button" onClick={() => onNavigate('biogas-hub')} className="btn-green focus-ring touch-target" style={{ padding: '10px 16px', fontSize: '0.88rem' }}>
            <span>Open Biogas &amp; Compost Calculator</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </section>

        {/* SDG 15 Card */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderTop: '4px solid #2563EB', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1D4ED8', fontWeight: 700, fontSize: '0.82rem', marginBottom: '8px' }}>
              <Trees size={18} aria-hidden="true" />
              <span>SDG 15 • Life on Land</span>
            </div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
              Clean Cooking &amp; Forest Conservation
            </h2>
            <p style={{ margin: '0 0 12px 0', fontSize: '0.92rem', color: '#334155', lineHeight: 1.6 }}>
              Dependence on firewood and charcoal drives local deforestation, soil erosion, and hazardous indoor PM2.5 smoke for families.
            </p>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '6px', lineHeight: 1.5 }}>
              <li><strong>Electric Induction &amp; LPG:</strong> Solar-powered induction stoves and PMUY LPG eliminate firewood harvesting.</li>
              <li><strong>Healthy Homes:</strong> Zero indoor soot and toxic smoke improves family respiratory health.</li>
            </ul>
          </div>

          <button type="button" onClick={() => onNavigate('practices')} className="btn-primary focus-ring touch-target" style={{ padding: '10px 16px', fontSize: '0.88rem' }}>
            <span>Start Clean Energy Checklist</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </section>
      </div>
    </div>
  );
}
