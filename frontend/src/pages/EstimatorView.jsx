import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Zap,
  IndianRupee,
  Leaf,
  Lightbulb,
  TreeDeciduous,
  Wind,
  Sun,
  Flame,
  AlertCircle
} from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function EstimatorView({ t }) {
  const pageRef = useRef(null);

  const [inputs, setInputs] = useState({
    old_watts: 60,
    new_watts: 9,
    quantity: 5,
    hours_per_day: 6,
    days_per_month: 30,
    tariff_per_kwh: 7.0
  });

  const [result, setResult] = useState({
    monthly_kwh_saved: 45.9,
    monthly_cost_saved: 321.3,
    annual_kwh_saved: 550.8,
    annual_cost_saved: 3855.6,
    annual_co2_avoided_kg: 451.66
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState('explanation');
  const [activePreset, setActivePreset] = useState(0);

  const presets = [
    {
      id: 0,
      icon: Lightbulb,
      color: '#B45309',
      softBg: '#FEF3C7',
      name: '5× LED Bulbs',
      tag: '60W → 9W',
      desc: 'Living room & bedroom lighting',
      old_w: 60,
      new_w: 9,
      qty: 5,
      hours: 6
    },
    {
      id: 1,
      icon: Wind,
      color: '#1D4ED8',
      softBg: '#EFF6FF',
      name: '3× BLDC Fans',
      tag: '75W → 28W',
      desc: 'All-day ceiling fan upgrade',
      old_w: 75,
      new_w: 28,
      qty: 3,
      hours: 12
    },
    {
      id: 2,
      icon: Sun,
      color: '#047857',
      softBg: '#ECFDF5',
      name: 'Solar Water Heater',
      tag: '2000W → 0W',
      desc: 'Replaces electric geyser',
      old_w: 2000,
      new_w: 0,
      qty: 1,
      hours: 1.5
    },
    {
      id: 3,
      icon: Flame,
      color: '#0F766E',
      softBg: '#F0FDFA',
      name: 'Induction Cooktop',
      tag: '1800W → 900W',
      desc: 'Efficient daily meal prep',
      old_w: 1800,
      new_w: 900,
      qty: 1,
      hours: 2
    }
  ];

  // Live wattage reduction ratio for visual comparison bar
  const oldTotalW = Math.max(1, (inputs.old_watts || 0) * (inputs.quantity || 1));
  const newTotalW = Math.max(0, (inputs.new_watts || 0) * (inputs.quantity || 1));
  const newLoadPercent = Math.min(100, Math.max(0, Math.round((newTotalW / oldTotalW) * 100)));
  const reductionPercent = Math.max(0, 100 - newLoadPercent);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.est-reveal', {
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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.est-result-value',
          { opacity: 0.65, y: 4 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [result], scope: pageRef }
  );

  const calculateQuick = async (vals) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/tools/estimate-practice-impact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vals)
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Could not calculate impact');
      }
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setErrorMsg(err.message || 'Calculation service is temporarily unavailable.');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPreset = (p) => {
    setActivePreset(p.id);
    const newInputs = {
      ...inputs,
      old_watts: p.old_w,
      new_watts: p.new_w,
      quantity: p.qty,
      hours_per_day: p.hours
    };
    setInputs(newInputs);
    calculateQuick(newInputs);
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setActivePreset(null);
    calculateQuick(inputs);
  };

  const treeEquivalents = Math.round(result.annual_co2_avoided_kg / 21.7);
  const coalAvoidedKg = Math.round(result.annual_kwh_saved * 0.45);

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #CBD5E1',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 600,
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    minHeight: '44px'
  };

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      {/* Clean Editorial Header */}
      <header className="est-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#047857', marginBottom: '4px' }}>
          CEA Grid Emission Model (0.82 kg CO₂ / kWh)
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0', lineHeight: 1.15 }}>
          {t('nav_estimator') || 'Energy & Bill Savings Estimator'}
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          Compare old vs. energy-efficient appliances to see monthly electricity units, ₹ bill savings, and CO₂ emissions avoided.
        </p>
      </header>

      {/* Preset Quick-Fill Strip */}
      <section aria-label="Appliance presets" className="est-reveal" style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748B', marginBottom: '10px' }}>
          Quick Household Presets
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {presets.map((p) => {
            const PIcon = p.icon;
            const isSelected = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleApplyPreset(p)}
                className="focus-ring touch-target"
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  border: isSelected ? `1.5px solid ${p.color}` : '1px solid #E2E8F0',
                  backgroundColor: isSelected ? p.softBg : '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.15s ease'
                }}
              >
                <PIcon size={20} color={p.color} aria-hidden="true" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0F172A' }}>{p.name}</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: p.color, fontVariantNumeric: 'tabular-nums' }}>
                      {p.tag}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '2px' }}>{p.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split: Form (Left) & Live Impact Ledger (Right) */}
      <div
        className="est-reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginBottom: '32px',
          alignItems: 'stretch'
        }}
      >
        {/* Left: Accessible Form */}
        <section
          aria-labelledby="calc-form-title"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '24px'
          }}
        >
          <h2 id="calc-form-title" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0' }}>
            Appliance Parameters
          </h2>

          {errorMsg && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                borderRadius: '8px',
                backgroundColor: '#FEF2F2',
                border: '1px solid #FECACA',
                color: '#B91C1C',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '16px'
              }}
            >
              <AlertCircle size={16} aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleCalculate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
              <div>
                <label htmlFor="old_watts" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Old Power (Watts)
                </label>
                <input
                  id="old_watts"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  required
                  className="focus-ring"
                  value={inputs.old_watts}
                  onChange={(e) => setInputs({ ...inputs, old_watts: parseFloat(e.target.value) || 0 })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="new_watts" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  New Power (Watts)
                </label>
                <input
                  id="new_watts"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  required
                  className="focus-ring"
                  value={inputs.new_watts}
                  onChange={(e) => setInputs({ ...inputs, new_watts: parseFloat(e.target.value) || 0 })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
              <div>
                <label htmlFor="quantity" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Quantity
                </label>
                <input
                  id="quantity"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  required
                  className="focus-ring"
                  value={inputs.quantity}
                  onChange={(e) => setInputs({ ...inputs, quantity: parseInt(e.target.value, 10) || 1 })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="hours_per_day" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Hours / Day
                </label>
                <input
                  id="hours_per_day"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min="0.5"
                  max="24"
                  required
                  className="focus-ring"
                  value={inputs.hours_per_day}
                  onChange={(e) => setInputs({ ...inputs, hours_per_day: parseFloat(e.target.value) || 0 })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
              <div>
                <label htmlFor="days_per_month" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Days / Month
                </label>
                <input
                  id="days_per_month"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="31"
                  required
                  className="focus-ring"
                  value={inputs.days_per_month}
                  onChange={(e) => setInputs({ ...inputs, days_per_month: parseInt(e.target.value, 10) || 30 })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="tariff_per_kwh" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Tariff (₹ / unit)
                </label>
                <input
                  id="tariff_per_kwh"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min="1"
                  required
                  className="focus-ring"
                  value={inputs.tariff_per_kwh}
                  onChange={(e) => setInputs({ ...inputs, tariff_per_kwh: parseFloat(e.target.value) || 7.0 })}
                  style={inputStyle}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary focus-ring touch-target"
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '0.95rem',
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              <Zap size={18} aria-hidden="true" />
              <span>{loading ? 'Calculating...' : 'Calculate Savings'}</span>
            </button>
          </form>
        </section>

        {/* Right: Results & Power Drop Visualizer */}
        <section
          aria-label="Estimated savings results"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            justifyContent: 'space-between'
          }}
        >
          {/* Primary Results Card */}
          <div
            style={{
              background: 'linear-gradient(145deg, #0B2545 0%, #065F46 100%)',
              color: '#FFFFFF',
              borderRadius: '16px',
              padding: '24px',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px'
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6EE7B7', marginBottom: '8px' }}>
                Estimated Annual Savings
              </div>
              <div
                className="est-result-value"
                style={{
                  fontSize: 'clamp(2.2rem, 4vw, 2.85rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontVariantNumeric: 'tabular-nums'
                }}
              >
                ₹{Math.round(result.annual_cost_saved).toLocaleString('en-IN')}
                <span style={{ fontSize: '1rem', fontWeight: 500, color: 'rgba(255,255,255,0.75)', marginLeft: '6px' }}>
                  / year
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', marginTop: '6px', fontWeight: 600 }}>
                ₹{Math.round(result.monthly_cost_saved).toLocaleString('en-IN')} saved every month
              </div>
            </div>

            {/* Power Drop Bar */}
            <div style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px' }}>
                <span>Load Drop ({oldTotalW}W → {newTotalW}W)</span>
                <span style={{ color: '#6EE7B7' }}>{reductionPercent}% less power</span>
              </div>
              <div style={{ height: '8px', borderRadius: '9999px', backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${newLoadPercent}%`,
                    height: '100%',
                    borderRadius: '9999px',
                    backgroundColor: '#34D399',
                    transition: 'width 0.35s ease'
                  }}
                />
              </div>
            </div>

            {/* Split Units & CO2 */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.16)'
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>Electricity Saved</div>
                <div className="est-result-value" style={{ fontSize: '1.35rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                  {Math.round(result.annual_kwh_saved)} <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>kWh/yr</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#A7F3D0' }}>{result.monthly_kwh_saved} units/mo</div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>CO₂ Avoided</div>
                <div className="est-result-value" style={{ fontSize: '1.35rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                  {Math.round(result.annual_co2_avoided_kg)} <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>kg/yr</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#A7F3D0' }}>Clean air impact</div>
              </div>
            </div>
          </div>

          {/* Real-World Context Strip */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '12px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <TreeDeciduous size={22} color="#059669" aria-hidden="true" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0F172A' }}>
                Equivalent to planting {treeEquivalents} mature trees/year
              </div>
              <div style={{ fontSize: '0.8rem', color: '#475569' }}>
                Avoids burning ~{coalAvoidedKg} kg of thermal coal on the Indian grid.
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Reference Section (Hairline Columns, Zero Card-in-Card Nesting) */}
      <section
        aria-label="Metric explanations and engineering formula"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '16px',
          overflow: 'hidden'
        }}
      >
        <div
          role="tablist"
          aria-label="Calculation guide tabs"
          style={{
            display: 'flex',
            gap: '8px',
            padding: '16px 24px',
            borderBottom: '1px solid #E2E8F0',
            flexWrap: 'wrap'
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'explanation'}
            onClick={() => setActiveTab('explanation')}
            className="focus-ring touch-target"
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: activeTab === 'explanation' ? '1px solid #0B2545' : '1px solid #E2E8F0',
              backgroundColor: activeTab === 'explanation' ? '#0B2545' : '#FFFFFF',
              color: activeTab === 'explanation' ? '#FFFFFF' : '#334155',
              fontWeight: 700,
              fontSize: '0.86rem'
            }}
          >
            What Each Metric Means
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'formula'}
            onClick={() => setActiveTab('formula')}
            className="focus-ring touch-target"
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: activeTab === 'formula' ? '1px solid #0B2545' : '1px solid #E2E8F0',
              backgroundColor: activeTab === 'formula' ? '#0B2545' : '#FFFFFF',
              color: activeTab === 'formula' ? '#FFFFFF' : '#334155',
              fontWeight: 700,
              fontSize: '0.86rem'
            }}
          >
            CEA Engineering Formula
          </button>
        </div>

        {activeTab === 'explanation' && (
          <div
            role="tabpanel"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))'
            }}
          >
            <div style={{ padding: '24px', borderTop: '3px solid #059669' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Zap size={18} color="#059669" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
                  1. Units Saved (kWh)
                </h3>
              </div>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
                1 kWh equals <strong>1 unit</strong> on your home electricity meter. Lower-wattage appliances draw fewer watts per hour.
              </p>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#047857' }}>
                Direct reduction on monthly meter consumption.
              </div>
            </div>

            <div style={{ padding: '24px', borderTop: '3px solid #2563EB', borderLeft: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <IndianRupee size={18} color="#2563EB" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
                  2. Money Saved (₹)
                </h3>
              </div>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
                Your actual bill reduction: Units Saved multiplied by your local DISCOM tariff rate (₹/unit).
              </p>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1D4ED8' }}>
                Recurring monthly &amp; annual household savings.
              </div>
            </div>

            <div style={{ padding: '24px', borderTop: '3px solid #D97706', borderLeft: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Leaf size={18} color="#D97706" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
                  3. CO₂ Avoided (kg)
                </h3>
              </div>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
                Every 1 kWh saved avoids <strong>0.82 kg of CO₂</strong> emissions from thermal power generation.
              </p>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#B45309' }}>
                Measurable SDG 7 &amp; SDG 13 climate impact.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'formula' && (
          <div role="tabpanel" style={{ padding: '24px' }}>
            <div style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: '#0F172A', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div>1. Monthly Units Saved = [ (Old Watts - New Watts) × Qty × Hours/Day × Days ] / 1000</div>
              <div>2. Monthly Money Saved (₹) = Monthly Units Saved × Tariff (₹/unit)</div>
              <div>3. Annual CO₂ Avoided (kg) = (Monthly Units Saved × 12) × 0.82 kg CO₂/unit</div>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.55, margin: 0, maxWidth: '70ch' }}>
              <strong>Official Baseline:</strong> Central Electricity Authority (CEA), Ministry of Power, Govt. of India — <em>CO₂ Baseline Database for the Indian Power Sector</em>, establishing the national grid emission factor of <strong>0.82 kg CO₂/kWh</strong>.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
