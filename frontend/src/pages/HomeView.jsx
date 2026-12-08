import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Zap, Landmark, CheckSquare, Users, Calculator, ShieldCheck, Globe } from 'lucide-react';
import EnergyHubShowcase from '../components/EnergyHubShowcase';
import OpenDataPulse from '../components/OpenDataPulse';

gsap.registerPlugin(useGSAP);

export default function HomeView({ t, onNavigate, summary = {} }) {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.home-reveal', {
          opacity: 0,
          y: 14,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      });
    },
    { scope: pageRef }
  );

  const liveStats = [
    { label: t('stat_members') || 'Active Members', value: summary.total_members ?? 0, accent: '#6EE7B7', target: 'community' },
    { label: t('stat_habits') || 'Habits Adopted', value: summary.habits_adopted ?? 0, accent: '#34D399', target: 'practices' },
    { label: t('stat_pledges') || 'Pledges Committed', value: summary.total_pledges ?? 0, accent: '#FCD34D', target: 'practices' },
    { label: t('stat_drives') || 'Upcoming Drives', value: summary.upcoming_drives ?? 0, accent: '#93C5FD', target: 'community' }
  ];

  const portalTools = [
    {
      target: 'estimator',
      title: t('nav_estimator') || 'Impact Estimator',
      desc: 'Compute monthly kWh, ₹ bill savings, and annual CO₂ avoided.',
      icon: Calculator,
      color: '#0B2545'
    },
    {
      target: 'schemes',
      title: t('nav_schemes') || 'Schemes & Subsidies',
      desc: 'PM Surya Ghar, PM-KUSUM & GOBARdhan eligibility and DBT steps.',
      icon: Landmark,
      color: '#059669'
    },
    {
      target: 'practices',
      title: t('nav_practices') || 'Readiness Checklists',
      desc: 'Track verified household habits and submit community pledges.',
      icon: CheckSquare,
      color: '#D97706'
    },
    {
      target: 'community',
      title: t('nav_community') || 'Community Drives',
      desc: 'Join local clean-energy drives and read verified ward notices.',
      icon: Users,
      color: '#2563EB'
    }
  ];

  const standards = [
    {
      label: 'CEA Grid Baseline',
      value: '0.82 kg CO₂ / kWh',
      desc: 'Carbon-avoidance math uses the official Central Electricity Authority emission factor.',
      icon: ShieldCheck,
      color: '#047857'
    },
    {
      label: 'Multilingual Access',
      value: '10 Indian Languages',
      desc: 'Full UI localization and native voice-assisted guidance for inclusive participation.',
      icon: Globe,
      color: '#1D4ED8'
    },
    {
      label: 'Official Scheme Alignment',
      value: 'MNRE & KREDL',
      desc: 'Aligned with PM Surya Ghar, PM-KUSUM, GOBARdhan, and Karnataka DISCOM rules.',
      icon: Landmark,
      color: '#B45309'
    }
  ];

  const citizenSteps = [
    {
      step: '01',
      title: 'Estimate Household Impact',
      desc: 'Enter your monthly electricity bill, wet waste, or cooking fuel to calculate real kWh, ₹ savings, and CO₂ reductions.',
      action: 'Open Estimator',
      target: 'estimator',
      accent: '#0B2545'
    },
    {
      step: '02',
      title: 'Check Govt. DBT Subsidies',
      desc: 'Review eligibility, required documents, and the 5-stage Direct Benefit Transfer roadmap for central & state schemes.',
      action: 'View Schemes',
      target: 'schemes',
      accent: '#059669'
    },
    {
      step: '03',
      title: 'Adopt & Pledge Locally',
      desc: 'Complete verified green habits, submit a citizen pledge, and participate in neighborhood clean-energy drives.',
      action: 'Start Checklist',
      target: 'practices',
      accent: '#2563EB'
    }
  ];

  return (
    <div ref={pageRef}>
      {/* Band 1: Full-Width Photographic Hero with Atmospheric Scrim */}
      <section
        aria-label="Portal overview"
        className="home-reveal"
        style={{
          backgroundImage: `linear-gradient(105deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.80) 55%, rgba(4, 120, 87, 0.72) 100%), url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '16px',
          padding: '40px 32px',
          marginBottom: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          alignItems: 'center',
          color: '#FFFFFF',
          boxShadow: '0 20px 32px -12px rgba(11, 37, 69, 0.25)'
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: '#6EE7B7',
              marginBottom: '12px'
            }}
          >
            Community Renewable Energy Portal • SDGs 7, 11 &amp; 15
          </span>

          <h1
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              margin: '0 0 16px 0',
              letterSpacing: '-0.03em',
              color: '#FFFFFF'
            }}
          >
            {t('app_title')}
          </h1>

          <p
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.88)',
              margin: '0 0 24px 0',
              maxWidth: '58ch'
            }}
          >
            {t('tagline')}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button
              type="button"
              onClick={() => onNavigate('estimator')}
              className="btn-green hover-lift focus-ring touch-target"
              style={{ padding: '12px 24px', fontSize: '0.95rem' }}
            >
              <Zap size={18} aria-hidden="true" />
              <span>Launch Practice Estimator</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('schemes')}
              className="hover-lift focus-ring touch-target"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.32)',
                color: '#FFFFFF',
                padding: '12px 20px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.95rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>Check Govt. Subsidies</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right: Translucent Dark Glass Community Pulse Panel */}
        <div
          style={{
            backgroundColor: 'rgba(7, 25, 48, 0.56)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 16px 36px rgba(0, 0, 0, 0.25)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '16px',
              marginBottom: '16px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.86)', letterSpacing: '0.02em' }}>
              Live Community Pulse
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, color: '#6EE7B7' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#34D399' }} />
              <span>Real-time SQLite</span>
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {liveStats.map((stat) => (
              <button
                key={stat.label}
                type="button"
                onClick={() => onNavigate(stat.target)}
                className="focus-ring touch-target"
                style={{
                  textAlign: 'left',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '16px',
                  color: '#FFFFFF',
                  transition: 'background-color 0.15s ease, border-color 0.15s ease'
                }}
              >
                <div
                  style={{
                    fontSize: '1.875rem',
                    fontWeight: 800,
                    color: stat.accent,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontVariantNumeric: 'tabular-nums',
                    lineHeight: 1.1
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.82)', marginTop: '6px' }}>
                  {stat.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Interactive GSAP Clean Energy Explorer */}
      <div className="home-reveal">
        <EnergyHubShowcase onNavigate={onNavigate} />
      </div>

      {/* Band 2.5: Live Open APIs (Open-Meteo Solar/Air, World Bank SDGs, OGD India) */}
      <OpenDataPulse />

      {/* Band 3: Direct Portal Tools Grid */}
      <section aria-labelledby="tools-heading" className="home-reveal" style={{ marginBottom: '32px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 id="tools-heading" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Explore Portal Tools
          </h2>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            overflow: 'hidden'
          }}
        >
          {portalTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.target}
                type="button"
                onClick={() => onNavigate(tool.target)}
                className="focus-ring touch-target"
                style={{
                  textAlign: 'left',
                  background: '#FFFFFF',
                  border: 'none',
                  borderTop: idx === 0 ? 'none' : '1px solid #F1F5F9',
                  borderLeft: idx > 0 ? '1px solid #E2E8F0' : 'none',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                  transition: 'background-color 0.15s ease'
                }}
              >
                <div>
                  <Icon size={20} color={tool.color} aria-hidden="true" style={{ marginBottom: '12px' }} />
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '4px' }}>
                    {tool.title}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
                    {tool.desc}
                  </p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 600, color: tool.color }}>
                  <span>Open</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Band 4: Verified Standards + 3-Step Workflow */}
      <section
        aria-label="Verified engineering standards"
        className="home-reveal"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '16px',
          marginBottom: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          overflow: 'hidden'
        }}
      >
        {standards.map((std, idx) => {
          const Icon = std.icon;
          return (
            <div
              key={std.label}
              style={{
                padding: '24px',
                borderTop: idx === 0 ? 'none' : '1px solid #F1F5F9',
                borderLeft: idx > 0 ? '1px solid #E2E8F0' : 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Icon size={16} color={std.color} aria-hidden="true" />
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748B' }}>{std.label}</span>
              </div>
              <div
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  color: '#0F172A',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontVariantNumeric: 'tabular-nums',
                  marginBottom: '6px'
                }}
              >
                {std.value}
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.5, maxWidth: '42ch' }}>
                {std.desc}
              </p>
            </div>
          );
        })}
      </section>

      <section aria-labelledby="workflow-heading" className="home-reveal" style={{ marginBottom: '32px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 id="workflow-heading" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Three Steps to Clean Energy Adoption
          </h2>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            overflow: 'hidden'
          }}
        >
          {citizenSteps.map((s, idx) => (
            <article
              key={s.step}
              style={{
                padding: '24px',
                borderTop: idx === 0 ? 'none' : '1px solid #F1F5F9',
                borderLeft: idx > 0 ? '1px solid #E2E8F0' : 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    color: s.accent,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontVariantNumeric: 'tabular-nums',
                    lineHeight: 1,
                    marginBottom: '12px'
                  }}
                >
                  {s.step}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', margin: '0 0 8px 0' }}>
                  {s.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.55, maxWidth: '48ch' }}>
                  {s.desc}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate(s.target)}
                  className="focus-ring touch-target"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid #CBD5E1',
                    backgroundColor: '#FFFFFF',
                    color: '#0F172A',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0B2545';
                    e.currentTarget.style.color = '#FFFFFF';
                    e.currentTarget.style.borderColor = '#0B2545';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                    e.currentTarget.style.color = '#0F172A';
                    e.currentTarget.style.borderColor = '#CBD5E1';
                  }}
                >
                  <span>{s.action}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
