import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sun, Globe, Satellite, RefreshCw } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const DEFAULT_CITIES = [
  'Bengaluru',
  'Mysuru',
  'Hubballi',
  'Mangaluru',
  'Belagavi',
  'Kalaburagi',
  'Shivamogga',
  'Tumakuru',
  'New Delhi',
  'Mumbai'
];

export default function OpenDataPulse() {
  const sectionRef = useRef(null);
  const [city, setCity] = useState('Bengaluru');
  const [solarAir, setSolarAir] = useState(null);
  const [solarLoading, setSolarLoading] = useState(true);
  const [worldBank, setWorldBank] = useState(null);
  const [nasaSolar, setNasaSolar] = useState(null);

  const fetchCityData = async (targetCity) => {
    setSolarLoading(true);
    try {
      const [meteoRes, nasaRes] = await Promise.all([
        fetch(`/api/open/solar-and-air?city=${encodeURIComponent(targetCity)}`),
        fetch(`/api/open/nasa-solar?city=${encodeURIComponent(targetCity)}`)
      ]);
      setSolarAir(await meteoRes.json());
      setNasaSolar(await nasaRes.json());
    } catch {
      setSolarAir({ status: 'unavailable', city: targetCity });
      setNasaSolar({ status: 'unavailable', city: targetCity });
    } finally {
      setSolarLoading(false);
    }
  };

  useEffect(() => {
    fetchCityData(city);
  }, [city]);

  useEffect(() => {
    fetch('/api/open/india-sdg-stats')
      .then((r) => r.json())
      .then(setWorldBank)
      .catch(() => setWorldBank({ status: 'unavailable' }));
  }, []);

  useGSAP(
    () => {
      if (solarLoading || !solarAir) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.open-metric-val',
          { opacity: 0.6, y: 4 },
          { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [solarLoading, solarAir], scope: sectionRef }
  );

  const cityList = solarAir?.cities?.length ? solarAir.cities : DEFAULT_CITIES;
  const wbIndicators = worldBank?.indicators || {};

  return (
    <section
      ref={sectionRef}
      aria-labelledby="open-data-heading"
      className="home-reveal"
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        borderRadius: '16px',
        marginBottom: '32px',
        overflow: 'hidden'
      }}
    >
      {/* Header Bar with City Picker */}
      <div className="energy-hub-header">
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#047857', marginBottom: '4px' }}>
            Live Zero-Key Open APIs • Open-Meteo, NASA POWER &amp; World Bank
          </span>
          <h2 id="open-data-heading" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', margin: 0, lineHeight: 1.25 }}>
            Real-Time Local Solar &amp; National SDG Telemetry
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <label htmlFor="open-city-select" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569' }}>
            Location:
          </label>
          <select
            id="open-city-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="focus-ring touch-target"
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #CBD5E1',
              backgroundColor: '#F8FAFC',
              color: '#0F172A',
              fontSize: '1rem',
              fontWeight: 600
            }}
          >
            {cityList.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => fetchCityData(city)}
            disabled={solarLoading}
            aria-label="Refresh live solar and air quality data"
            className="focus-ring touch-target"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #CBD5E1',
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              opacity: solarLoading ? 0.6 : 1
            }}
          >
            <RefreshCw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 3-Column Open Data Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))'
        }}
      >
        {/* Column 1: Open-Meteo Solar Radiation & Air Quality */}
        <div style={{ padding: '24px', borderTop: '3px solid #D97706' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Sun size={18} color="#B45309" aria-hidden="true" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
              Open-Meteo Solar &amp; Air ({city})
            </h3>
          </div>

          {solarLoading ? (
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748B' }}>Fetching live satellite telemetry...</p>
          ) : solarAir?.status === 'live' ? (
            <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <dt style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B' }}>Solar Irradiance</dt>
                <dd className="open-metric-val" style={{ margin: '2px 0 0 0', fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                  {solarAir.solar_irradiance_kwh_m2 ?? '—'} <span style={{ fontSize: '0.78rem', fontWeight: 500 }}>kWh/m²</span>
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B' }}>Sunshine Today</dt>
                <dd className="open-metric-val" style={{ margin: '2px 0 0 0', fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                  {solarAir.sunshine_hours ?? '—'} <span style={{ fontSize: '0.78rem', fontWeight: 500 }}>hrs</span>
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B' }}>1 kW Est. Output</dt>
                <dd className="open-metric-val" style={{ margin: '2px 0 0 0', fontSize: '1.2rem', fontWeight: 800, color: '#047857', fontVariantNumeric: 'tabular-nums' }}>
                  {solarAir.estimated_1kw_daily_kwh ?? '—'} <span style={{ fontSize: '0.78rem', fontWeight: 500 }}>kWh/day</span>
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B' }}>Live PM2.5 Air</dt>
                <dd className="open-metric-val" style={{ margin: '2px 0 0 0', fontSize: '1.2rem', fontWeight: 800, color: '#1D4ED8', fontVariantNumeric: 'tabular-nums' }}>
                  {solarAir.pm2_5 ?? '—'} <span style={{ fontSize: '0.78rem', fontWeight: 500 }}>µg/m³</span>
                </dd>
              </div>
            </dl>
          ) : (
            <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
              Open-Meteo live telemetry is currently unreachable from this network. Start FastAPI with internet access to stream live values.
            </p>
          )}
        </div>

        {/* Column 2: World Bank Open Data (India SDG 7) */}
        <div style={{ padding: '24px', borderTop: '3px solid #059669', borderLeft: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Globe size={18} color="#047857" aria-hidden="true" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
              World Bank India SDGs
            </h3>
          </div>

          {worldBank?.status === 'live' ? (
            <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <dt style={{ fontSize: '0.84rem', color: '#475569' }}>Renewable Energy Share</dt>
                <dd style={{ margin: 0, fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                  {wbIndicators.renewable_share_pct?.value ?? '—'}%{' '}
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 500 }}>({wbIndicators.renewable_share_pct?.year})</span>
                </dd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <dt style={{ fontSize: '0.84rem', color: '#475569' }}>Clean Cooking Access</dt>
                <dd style={{ margin: 0, fontWeight: 800, color: '#047857', fontVariantNumeric: 'tabular-nums' }}>
                  {wbIndicators.clean_cooking_access_pct?.value ?? '—'}%{' '}
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 500 }}>({wbIndicators.clean_cooking_access_pct?.year})</span>
                </dd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <dt style={{ fontSize: '0.84rem', color: '#475569' }}>Electricity Access</dt>
                <dd style={{ margin: 0, fontWeight: 800, color: '#1D4ED8', fontVariantNumeric: 'tabular-nums' }}>
                  {wbIndicators.electricity_access_pct?.value ?? '—'}%{' '}
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 500 }}>({wbIndicators.electricity_access_pct?.year})</span>
                </dd>
              </div>
            </dl>
          ) : (
            <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
              World Bank Open Data API connects when FastAPI has internet access (zero API key needed).
            </p>
          )}
        </div>

        {/* Column 3: NASA POWER Satellite Climatology (Zero API Key) */}
        <div style={{ padding: '24px', borderTop: '3px solid #2563EB', borderLeft: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Satellite size={18} color="#1D4ED8" aria-hidden="true" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
              NASA POWER Solar ({city})
            </h3>
          </div>

          {solarLoading ? (
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748B' }}>Loading NASA satellite baseline...</p>
          ) : nasaSolar?.status === 'live' ? (
            <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <dt style={{ fontSize: '0.84rem', color: '#475569' }}>Annual Avg Insolation</dt>
                <dd className="open-metric-val" style={{ margin: 0, fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                  {nasaSolar.annual_all_sky_kwh_m2_day ?? '—'} <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 500 }}>kWh/m²/day</span>
                </dd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <dt style={{ fontSize: '0.84rem', color: '#475569' }}>Clear-Sky Potential</dt>
                <dd className="open-metric-val" style={{ margin: 0, fontWeight: 800, color: '#1D4ED8', fontVariantNumeric: 'tabular-nums' }}>
                  {nasaSolar.annual_clear_sky_kwh_m2_day ?? '—'} <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 500 }}>kWh/m²/day</span>
                </dd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <dt style={{ fontSize: '0.84rem', color: '#475569' }}>1 kW Annual Yield</dt>
                <dd className="open-metric-val" style={{ margin: 0, fontWeight: 800, color: '#047857', fontVariantNumeric: 'tabular-nums' }}>
                  {nasaSolar.estimated_annual_1kw_kwh ?? '—'} <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 500 }}>kWh/yr</span>
                </dd>
              </div>
            </dl>
          ) : (
            <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
              NASA POWER satellite climatology streams automatically when FastAPI has internet access (zero API key needed).
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
