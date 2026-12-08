import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MapPin, Search, Calendar, Sun, ArrowRight } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function WardMapView({ drives = [], onNavigate, t }) {
  const pageRef = useRef(null);
  const [query, setQuery] = useState('Malleshwaram');
  const [geoResult, setGeoResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.ward-reveal', {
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

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/open/geocode?q=${encodeURIComponent(query.trim())}`);
      setGeoResult(await res.json());
    } catch {
      setGeoResult({ status: 'unavailable' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="ward-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#1D4ED8', marginBottom: '4px' }}>
          {t ? t('ward_kicker') : 'SDG 11 • OpenStreetMap Nominatim + Live Community Drives'}
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          {t ? t('nav_wards') : 'Ward Clean Energy Locator'}
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          {t ? t('ward_subtitle') : 'Search any Karnataka ward or PIN code via OpenStreetMap to inspect coordinates and active neighborhood drives.'}
        </p>
      </header>

      <div className="ward-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {/* Left: Ward Geocoding Lookup */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
            Search Karnataka Ward / Locality
          </h2>
          <form onSubmit={handleLookup} style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Indiranagar, Jayanagar, 560003..."
              aria-label="Ward or PIN code"
              className="focus-ring touch-target"
              style={{ flex: 1, minWidth: '200px', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem' }}
            />
            <button type="submit" disabled={loading} className="btn-primary focus-ring touch-target" style={{ padding: '10px 16px' }}>
              <Search size={16} aria-hidden="true" />
              <span>{loading ? 'Searching...' : 'Locate'}</span>
            </button>
          </form>

          {geoResult?.status === 'live' && geoResult.places?.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {geoResult.places.map((p, idx) => (
                <div key={idx} style={{ padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <MapPin size={16} color="#2563EB" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0F172A' }}>{p.display_name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
                        Lat: {p.lat.toFixed(4)}, Lon: {p.lon.toFixed(4)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {geoResult?.status === 'live' && geoResult.places?.length === 0 && (
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748B' }}>No matching Karnataka ward found. Try a neighborhood name or 6-digit PIN.</p>
          )}

          {geoResult?.status === 'unavailable' && (
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#B91C1C' }}>OpenStreetMap Nominatim is unreachable from this network.</p>
          )}
        </section>

        {/* Right: Real SQLite Scheduled Drives */}
        <section style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
              Active Community Drives ({drives.length})
            </h2>
            {drives.length === 0 ? (
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.55 }}>
                No community drives have been scheduled in the database yet. Coordinators can schedule drives in Community Drives.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {drives.slice(0, 4).map((d) => (
                  <div key={d.id} style={{ padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.92rem' }}>{d.title}</div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: '#475569', marginTop: '4px', flexWrap: 'wrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={13} /> {d.location}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={13} /> {d.drive_date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="button" onClick={() => onNavigate('community')} className="btn-green focus-ring touch-target" style={{ width: '100%', padding: '10px 16px' }}>
            <Sun size={16} aria-hidden="true" />
            <span>Open Community Drives</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>
      </div>
    </div>
  );
}
