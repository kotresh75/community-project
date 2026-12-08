import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BookOpen, Search, ExternalLink, ChevronDown, Landmark, Globe } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const BLOGS = [
  {
    id: 'pmsuryaghar-guide',
    sourceType: 'gov',
    org: 'PM Surya Ghar (MNRE, Govt. of India)',
    url: 'https://pmsuryaghar.gov.in',
    category: 'Solar PV',
    sdg: 'SDG 7',
    title: 'How to Claim ₹78,000 Direct Solar Subsidy Under PM Surya Ghar',
    summary:
      'Step-by-step citizen walkthrough for residential rooftop solar registration, technical feasibility approval, ALMM panel installation, and Direct Benefit Transfer (DBT).',
    details:
      'Residential consumers receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW or above. Applications are submitted online with your electricity consumer number and bank details; DBT is credited within 30 days after DISCOM net-meter commissioning.',
    takeaway: 'Up to ₹78,000 DBT subsidy for residential 3 kW+ rooftop solar systems.'
  },
  {
    id: 'bescom-netmetering',
    sourceType: 'gov',
    org: 'BESCOM & Karnataka DISCOMs',
    url: 'https://bescom.karnataka.gov.in',
    category: 'Solar PV',
    sdg: 'SDG 7',
    title: 'Net-Metering & Bi-Directional Billing Rules in Karnataka',
    summary:
      'Understand how BESCOM, MESCOM, HESCOM, GESCOM, and CESC credit daytime solar exports against evening household grid consumption.',
    details:
      'Once your bi-directional meter is installed, surplus daytime solar units exported to the grid automatically offset units imported at night. Systems up to your sanctioned connected load are eligible for streamlined online feasibility approval.',
    takeaway: 'Exported daytime kWh offsets evening grid consumption on your monthly bill.'
  },
  {
    id: 'kredl-state-policy',
    sourceType: 'gov',
    org: 'KREDL (Karnataka Renewable Energy Dev. Ltd.)',
    url: 'https://kredlinfo.in',
    category: 'Policy & SDGs',
    sdg: 'SDG 7',
    title: 'Karnataka State Renewable Energy Policy & Nodal Facilitation',
    summary:
      'Overview of Karnataka’s state nodal agency supporting decentralized solar parks, biogas plants, and clean-energy awareness across districts.',
    details:
      'KREDL coordinates state-level renewable capacity targets, solar water-heater adoption, and institutional solar installations across schools, primary health centers, and gram panchayats.',
    takeaway: 'KREDL serves as Karnataka’s official nodal agency for state clean-energy programs.'
  },
  {
    id: 'pm-kusum-rural',
    sourceType: 'gov',
    org: 'PM-KUSUM (MNRE)',
    url: 'https://pmkusum.mnre.gov.in',
    category: 'Solar PV',
    sdg: 'SDG 7',
    title: 'Solar Agricultural Pumps & Feeder Solarization with 60% Subsidy',
    summary:
      'How farmers replace expensive diesel irrigation pumps with standalone solar water pumps backed by 30% Central + 30% State subsidies.',
    details:
      'Under Component B & C of PM-KUSUM, individual farmers and rural cooperatives receive up to 60% combined capital subsidy plus 30% institutional credit, leaving only 10% upfront contribution.',
    takeaway: 'Eliminates diesel pump fuel costs with 60% combined government subsidy.'
  },
  {
    id: 'gobardhan-biogas',
    sourceType: 'gov',
    org: 'GOBARdhan Portal (Dept. of Drinking Water & Sanitation)',
    url: 'https://gobardhan.co.in',
    category: 'Biogas & Waste',
    sdg: 'SDG 11',
    title: 'Turning Community Wet Waste & Cattle Slurry into Clean Biogas',
    summary:
      'How rural and peri-urban clusters register community biodigesters under GOBARdhan to generate cooking methane and organic slurry.',
    details:
      '1 kg of segregated organic food waste yields ~0.04 m³ of clean methane gas plus ~0.30 kg of organic compost. Community plants prevent landfill methane leaks and support clean village kitchens.',
    takeaway: 'Converts daily organic waste into zero-odor cooking fuel and organic fertilizer.'
  },
  {
    id: 'bee-star-appliances',
    sourceType: 'gov',
    org: 'Bureau of Energy Efficiency (BEE)',
    url: 'https://beeindia.gov.in',
    category: 'Energy Efficiency',
    sdg: 'SDG 7',
    title: 'Why 5-Star BLDC Fans & LED Retrofits Cut Bills Immediately',
    summary:
      'Compare watt-hour savings from replacing 75W induction ceiling fans with 28W BLDC motors and 60W bulbs with 9W LEDs.',
    details:
      'Efficiency upgrades require zero roof space or permits. Replacing 3 old ceiling fans (75W → 28W) running 12 hours daily saves ~615 kWh and avoids ~504 kg CO₂ per year on India’s grid.',
    takeaway: 'BLDC fans cut fan electricity draw by over 60% with immediate payback.'
  },
  {
    id: 'pmuy-clean-cooking',
    sourceType: 'gov',
    org: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    url: 'https://pmuy.gov.in',
    category: 'Clean Cooking',
    sdg: 'SDG 15',
    title: 'Displacing Firewood & Indoor Toxic Smoke for Forest Conservation',
    summary:
      'How clean cooking transitions protect women and children from indoor PM2.5 smoke while reducing local fuelwood harvesting.',
    details:
      'Traditional biomass chulhas emit fine particulate matter (PM2.5) and carbon monoxide indoors. Shifting to clean LPG or solar-powered induction cooktops protects both respiratory health and forest cover.',
    takeaway: 'Clean cooking saves local trees and eliminates indoor biomass smoke.'
  },
  {
    id: 'niti-sdg-index',
    sourceType: 'gov',
    org: 'NITI Aayog – SDG India Index',
    url: 'https://sdgindiaindex.niti.gov.in',
    category: 'Policy & SDGs',
    sdg: 'SDG 11',
    title: 'Tracking India’s State Progress on SDGs 7, 11 & 15',
    summary:
      'Explore official NITI Aayog indicators measuring clean energy access, sustainable cities, and forest cover across Indian states.',
    details:
      'The SDG India Index benchmarks states on household electricity access, clean cooking fuel coverage, municipal waste treatment, and tree cover—aligning directly with C.R.E.A.M.’s community metrics.',
    takeaway: 'Provides transparent state-by-state SDG 7, 11, and 15 accountability.'
  },
  {
    id: 'selco-grassroots',
    sourceType: 'nongov',
    org: 'SELCO Foundation',
    url: 'https://selcofoundation.org',
    category: 'Solar PV',
    sdg: 'SDG 7',
    title: 'Decentralized Solar Livelihoods & Rural Health Clinics in Karnataka',
    summary:
      'Lessons from SELCO Foundation on powering rural clinics, sewing machines, agro-mills, and schools with tailored solar micro-systems.',
    details:
      'Beyond home lighting, decentralized solar systems power vaccine refrigerators, millet mills, and tailoring workshops—demonstrating how clean energy directly boosts local community incomes.',
    takeaway: 'Tailored solar systems power healthcare, education, and rural livelihoods.'
  },
  {
    id: 'ceew-solar-transition',
    sourceType: 'nongov',
    org: 'CEEW (Council on Energy, Environment and Water)',
    url: 'https://www.ceew.in',
    category: 'Policy & SDGs',
    sdg: 'SDG 7',
    title: 'Overcoming Barriers to Residential Rooftop Solar & Clean Cooking',
    summary:
      'Data-driven policy insights on consumer awareness, upfront financing, and localized information portals in regional languages.',
    details:
      'CEEW research highlights that clear subsidy calculators, verified vendor checklists, and vernacular guidance dramatically accelerate household clean-energy adoption across Tier-2 and Tier-3 towns.',
    takeaway: 'Vernacular tools and transparent subsidy math drive faster household adoption.'
  },
  {
    id: 'cse-wet-waste',
    sourceType: 'nongov',
    org: 'CSE (Centre for Science and Environment)',
    url: 'https://www.cseindia.org',
    category: 'Biogas & Waste',
    sdg: 'SDG 11',
    title: 'Zero-Landfill Neighborhoods Through Decentralized Wet-Waste Sorting',
    summary:
      'Practical municipal and RWA strategies for 100% source segregation so organic waste feeds biogas digesters instead of landfills.',
    details:
      'Keeping wet kitchen waste separate from dry recyclables prevents toxic leachate and methane fires at dumpsites while enabling clean neighborhood composting and bio-methanation.',
    takeaway: 'Source segregation is the essential first step for circular urban waste.'
  },
  {
    id: 'cca-un-sdgs',
    sourceType: 'nongov',
    org: 'Clean Cooking Alliance & UN SDGs',
    url: 'https://cleancooking.org',
    category: 'Clean Cooking',
    sdg: 'SDG 15',
    title: 'Global Clean Cooking Standards & Induction Stove Adoption',
    summary:
      'International benchmarks on transitioning communities from charcoal and firewood to electric induction and clean biomass.',
    details:
      'Pairing rooftop solar generation with efficient electric induction cookstoves creates a resilient, zero-emission kitchen ecosystem aligned with UN SDG 7 and SDG 15.',
    takeaway: 'Solar + induction cooking achieves zero indoor air pollution.'
  }
];

export default function ArticlesView({ t }) {
  const pageRef = useRef(null);
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all'); // all | gov | nongov
  const [cat, setCat] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.art-reveal', {
          opacity: 0,
          y: 12,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      });
    },
    { scope: pageRef }
  );

  const filtered = BLOGS.filter((b) => {
    const matchSource = sourceFilter === 'all' || b.sourceType === sourceFilter;
    const matchCat = cat === 'All' || b.category === cat;
    const q = search.toLowerCase();
    const matchQ =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.summary.toLowerCase().includes(q) ||
      b.org.toLowerCase().includes(q);
    return matchSource && matchCat && matchQ;
  });

  const categories = ['All', 'Solar PV', 'Biogas & Waste', 'Clean Cooking', 'Energy Efficiency', 'Policy & SDGs'];

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="art-reveal" style={{ marginBottom: '24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#4F46E5', marginBottom: '4px' }}>
          {t ? t('art_kicker') : 'Curated from Official Government & Non-Government Portals'} ({BLOGS.length})
        </span>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
          {t ? t('art_title') : 'Knowledge Hub, Blogs & Official Guides'}
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '68ch' }}>
          {t ? t('art_subtitle') : 'Explore practical blogs synthesized from MNRE, PM Surya Ghar, KREDL, BESCOM, BEE, NITI Aayog, SELCO Foundation, CEEW, CSE, and UN SDG resources.'}
        </p>
      </header>

      {/* Search & Filters */}
      <div className="art-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '420px' }}>
            <Search size={16} color="#64748B" style={{ position: 'absolute', left: '12px', top: '14px' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t ? t('art_search_ph') : 'Search blogs, MNRE, SELCO, net-metering...'}
              aria-label="Search knowledge hub blogs"
              className="focus-ring touch-target"
              style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem', backgroundColor: '#FFFFFF' }}
            />
          </div>

          {/* Gov vs Non-Gov Filter */}
          <div role="group" aria-label="Filter by source type" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: `All Sources (${BLOGS.length})` },
              { id: 'gov', label: `Government (${BLOGS.filter((b) => b.sourceType === 'gov').length})` },
              { id: 'nongov', label: `Non-Gov & Research (${BLOGS.filter((b) => b.sourceType === 'nongov').length})` }
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={sourceFilter === s.id}
                onClick={() => setSourceFilter(s.id)}
                className="focus-ring touch-target"
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: sourceFilter === s.id ? '1px solid #047857' : '1px solid #E2E8F0',
                  backgroundColor: sourceFilter === s.id ? '#ECFDF5' : '#FFFFFF',
                  color: sourceFilter === s.id ? '#047857' : '#334155',
                  fontSize: '0.84rem',
                  fontWeight: 700
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className="focus-ring touch-target"
              style={{
                padding: '6px 12px',
                borderRadius: '9999px',
                border: cat === c ? '1px solid #0B2545' : '1px solid #E2E8F0',
                backgroundColor: cat === c ? '#0B2545' : '#FFFFFF',
                color: cat === c ? '#FFFFFF' : '#334155',
                fontSize: '0.82rem',
                fontWeight: 600
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid */}
      {filtered.length === 0 ? (
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '32px', textAlign: 'center', color: '#64748B' }}>
          No blog articles matched your search. Clear filters to view all {BLOGS.length} guides.
        </div>
      ) : (
        <div className="art-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {filtered.map((b) => {
            const isExpanded = expandedId === b.id;
            const isGov = b.sourceType === 'gov';
            return (
              <article
                key={b.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderTop: `3px solid ${isGov ? '#059669' : '#2563EB'}`,
                  borderRadius: '14px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: isGov ? '#047857' : '#1D4ED8',
                        backgroundColor: isGov ? '#ECFDF5' : '#EFF6FF',
                        padding: '3px 10px',
                        borderRadius: '9999px'
                      }}
                    >
                      {isGov ? <Landmark size={12} aria-hidden="true" /> : <Globe size={12} aria-hidden="true" />}
                      <span>{isGov ? 'Gov Portal' : 'Non-Gov / Research'} • {b.sdg}</span>
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B' }}>{b.category}</span>
                  </div>

                  <h2 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0F172A', margin: '0 0 6px 0', lineHeight: 1.3 }}>
                    {b.title}
                  </h2>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginBottom: '10px' }}>
                    Source: {b.org}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#334155', lineHeight: 1.55 }}>
                    {b.summary}
                  </p>

                  {isExpanded && (
                    <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #F1F5F9', fontSize: '0.88rem', color: '#475569', lineHeight: 1.6 }}>
                      {b.details}
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0B2545', marginBottom: '12px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
                    <BookOpen size={13} aria-hidden="true" style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
                    {b.takeaway}
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : b.id)}
                      className="focus-ring touch-target"
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        backgroundColor: '#FFFFFF',
                        color: '#0F172A',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>{isExpanded ? 'Hide Brief' : 'Read Full Brief'}</span>
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}
                      />
                    </button>

                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary focus-ring touch-target"
                      style={{
                        padding: '8px 14px',
                        fontSize: '0.84rem',
                        textDecoration: 'none'
                      }}
                    >
                      <span>Official Site</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
