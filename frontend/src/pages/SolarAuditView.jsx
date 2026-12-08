import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sun, ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function SolarAuditView({ onNavigate }) {
  const pageRef = useRef(null);
  const [roofSqFt, setRoofSqFt] = useState(320);
  const [monthlyBill, setMonthlyBill] = useState(2800);
  const [shading, setShading] = useState('none');
  const [city, setCity] = useState('Bengaluru');
  const [nasaData, setNasaData] = useState(null);

  useEffect(() => {
    fetch(`/api/open/nasa-solar?city=${encodeURIComponent(city)}`)
      .then((r) => r.json())
      .then(setNasaData)
      .catch(() => setNasaData(null));
  }, [city]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.audit-reveal', {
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

  // Authentic MNRE / DISCOM rooftop solar engineering formulas
  const maxByAreaKw = Math.max(1, Math.floor(roofSqFt / 100)); // 100 sq.ft per kW standard
  const neededByBillKw = Math.max(1, Math.round(monthlyBill / 900)); // ~120 units/kW * Rs 7.5 = Rs 900/mo
  const recommendedKw = Math.min(10, Math.min(maxByAreaKw, neededByBillKw));
  const shadingFactor = shading === 'none' ? 1.0 : shading === 'partial' ? 0.82 : 0.65;
  const insolation = nasaData?.annual_all_sky_kwh_m2_day || 5.2;

  const totalCapex = recommendedKw * 60000;
  const subsidy =
    recommendedKw === 1 ? 30000 : recommendedKw === 2 ? 60000 : 78000;
  const netCost = Math.max(0, totalCapex - subsidy);
  const annualKwh = Math.round(recommendedKw * insolation * 365 * 0.78 * shadingFactor);
  const annualSavingsInr = Math.round(annualKwh * 7.5);
  const paybackYears = annualSavingsInr > 0 ? (netCost / annualSavingsInr).toFixed(1) : '—';
  const annualCo2Kg = Math.round(annualKwh * 0.82);

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="audit-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#B45309', marginBottom: '4px' }}>
          SDG 7 Engineering Tool • 100 sq.ft / kW MNRE Standard
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          Solar Roof Feasibility Audit
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          Size your rooftop PV plant from shadow-free terrace area, monthly DISCOM bill, and NASA satellite solar insolation.
        </p>
      </header>

      <div
        className="audit-reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginBottom: '24px'
        }}
      >
        {/* Inputs */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: 0 }}>
            Site &amp; Consumption Parameters
          </h2>

          <div>
            <label htmlFor="audit-city" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
              City (NASA POWER Insolation Lookup)
            </label>
            <select
              id="audit-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: 600, backgroundColor: '#FFFFFF' }}
            >
              {['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru', 'Belagavi', 'Kalaburagi', 'Shivamogga', 'Tumakuru'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="audit-sqft" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
              Shadow-Free Roof Area (sq.ft)
            </label>
            <input
              id="audit-sqft"
              type="number"
              min="100"
              step="20"
              value={roofSqFt}
              onChange={(e) => setRoofSqFt(Math.max(100, Number(e.target.value) || 100))}
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: 600 }}
            />
          </div>

          <div>
            <label htmlFor="audit-bill" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
              Average Monthly Electricity Bill (₹)
            </label>
            <input
              id="audit-bill"
              type="number"
              min="500"
              step="100"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Math.max(500, Number(e.target.value) || 500))}
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: 600 }}
            />
          </div>

          <div>
            <label htmlFor="audit-shade" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
              Terrace Shading Condition
            </label>
            <select
              id="audit-shade"
              value={shading}
              onChange={(e) => setShading(e.target.value)}
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: 600, backgroundColor: '#FFFFFF' }}
            >
              <option value="none">Clear Sun (No nearby tall trees/buildings)</option>
              <option value="partial">Partial Afternoon Shade (-18% yield)</option>
              <option value="heavy">Heavy Shade (-35% yield)</option>
            </select>
          </div>
        </section>

        {/* Results */}
        <section style={{ background: 'linear-gradient(145deg, #0B2545 0%, #065F46 100%)', color: '#FFFFFF', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FCD34D', fontSize: '0.82rem', fontWeight: 700, marginBottom: '8px' }}>
              <Sun size={16} aria-hidden="true" />
              <span>Recommended System Size</span>
            </div>
            <div style={{ fontSize: '2.75rem', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", fontVariantNumeric: 'tabular-nums', lineHeight: 1.05 }}>
              {recommendedKw} kW <span style={{ fontSize: '1rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>Rooftop PV</span>
            </div>
            <p style={{ margin: '8px 0 0 0', fontSize: '0.88rem', color: 'rgba(255,255,255,0.84)' }}>
              Requires ~{recommendedKw * 100} sq.ft • {nasaData?.status === 'live' ? `NASA live insolation: ${insolation} kWh/m²/day` : `Baseline insolation: ${insolation} kWh/m²/day`}
            </p>
          </div>

          <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.16)' }}>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>PM Surya Ghar Subsidy</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.35rem', fontWeight: 800, color: '#6EE7B7', fontVariantNumeric: 'tabular-nums' }}>
                ₹{subsidy.toLocaleString('en-IN')}
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>Net Out-of-Pocket</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.35rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                ₹{netCost.toLocaleString('en-IN')}
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>Est. Annual Generation</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.2rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                {annualKwh.toLocaleString('en-IN')} kWh/yr
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>Payback Period</dt>
              <dd style={{ margin: '2px 0 0 0', fontSize: '1.2rem', fontWeight: 700, color: '#FCD34D', fontVariantNumeric: 'tabular-nums' }}>
                {paybackYears} years
              </dd>
            </div>
          </dl>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.16)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', color: '#A7F3D0', fontWeight: 600 }}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Avoids {annualCo2Kg.toLocaleString('en-IN')} kg CO₂/year</span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('schemes')}
              className="btn-green focus-ring touch-target"
              style={{ padding: '10px 16px', fontSize: '0.86rem' }}
            >
              <span>Apply on PM Surya Ghar</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
