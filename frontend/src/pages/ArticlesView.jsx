import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BookOpen, Search } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const ARTICLES = [
  {
    id: 'net-metering',
    category: 'Solar PV',
    sdg: 'SDG 7',
    title: 'How Net-Metering Works on Karnataka DISCOMs',
    summary: 'Your bi-directional meter tracks daytime solar power exported to the grid and deducts those units from your evening consumption on your monthly BESCOM/MESCOM bill.',
    takeaway: 'Exported daytime kWh offsets evening grid usage 1:1 under residential net-metering.'
  },
  {
    id: 'almm',
    category: 'Policy',
    sdg: 'SDG 7',
    title: 'Why ALMM-Approved Solar Panels Are Mandatory for Subsidies',
    summary: 'To receive up to ₹78,000 DBT under PM Surya Ghar, panels must be on MNRE’s Approved List of Models and Manufacturers (ALMM) and installed by a registered vendor.',
    takeaway: 'Always verify DCR / ALMM compliance on your vendor invoice before installation.'
  },
  {
    id: 'biogas-segregation',
    category: 'Biogas',
    sdg: 'SDG 11',
    title: 'Source Segregation Rules for Community Biodigesters',
    summary: 'Anaerobic bacteria thrive on cooked food scraps, vegetable peels, and dairy slurry—never mix plastics, citrus rinds in excess, or chemical cleaners into wet-waste bins.',
    takeaway: 'Clean organic feedstock maximizes methane yield and keeps community units odor-free.'
  },
  {
    id: 'induction-health',
    category: 'Clean Cooking',
    sdg: 'SDG 15',
    title: 'Replacing Firewood with Electric Induction Cooktops',
    summary: 'Indoor biomass smoke exposes families to high PM2.5 concentrations. Pairing rooftop solar with BEE-rated induction stoves cuts cooking emissions to zero inside the home.',
    takeaway: 'Protects respiratory health and preserves local tree cover simultaneously.'
  }
];

export default function ArticlesView() {
  const pageRef = useRef(null);
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.art-reveal', {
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

  const filtered = ARTICLES.filter((a) => {
    const matchCat = cat === 'All' || a.category === cat;
    const q = search.toLowerCase();
    const matchQ = !q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="art-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#4F46E5', marginBottom: '4px' }}>
          Engineering &amp; Policy Briefs
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          Knowledge Hub &amp; Articles
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
          Plain-language technical guides covering net-metering, ALMM standards, biogas feedstock, and clean cooking.
        </p>
      </header>

      <div className="art-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '420px' }}>
          <Search size={16} color="#64748B" style={{ position: 'absolute', left: '12px', top: '14px' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search knowledge hub articles"
            className="focus-ring touch-target"
            style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['All', 'Solar PV', 'Policy', 'Biogas', 'Clean Cooking'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className="focus-ring touch-target"
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: cat === c ? '1px solid #0B2545' : '1px solid #E2E8F0',
                backgroundColor: cat === c ? '#0B2545' : '#FFFFFF',
                color: cat === c ? '#FFFFFF' : '#334155',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="art-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {filtered.map((a) => (
          <article key={a.id} style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#047857', backgroundColor: '#ECFDF5', padding: '3px 10px', borderRadius: '9999px' }}>
                  {a.category} • {a.sdg}
                </span>
                <BookOpen size={16} color="#64748B" aria-hidden="true" />
              </div>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0F172A', margin: '0 0 8px 0' }}>{a.title}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.55 }}>{a.summary}</p>
            </div>
            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '12px', fontSize: '0.84rem', fontWeight: 600, color: '#0B2545' }}>
              Key takeaway: {a.takeaway}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
