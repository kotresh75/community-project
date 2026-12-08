import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sun, Flame, Trees, ArrowRight, Play, Pause, Check } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const NODES = [
  {
    id: 'solar',
    title: 'Rooftop Solar PV Microgrid',
    sdgCode: 'SDG 7',
    sdgLabelKey: 'sdg7_label',
    sdgLabel: 'Affordable & Clean Energy',
    color: '#B45309',
    accent: '#D97706',
    softBg: '#FEF3C7',
    image: 'https://images.unsplash.com/photo-1655300283247-6b1924b1d152?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Monocrystalline rooftop solar PV panels installed on a residential home roof',
    icon: Sun,
    what: 'Photovoltaic roof panels convert daily sunlight into household AC electricity via an inverter and export surplus units through net-metering.',
    why: 'Reduces grid dependency (CEA 0.82 kg CO₂/kWh baseline) and qualifies residential rooftops for PM Surya Ghar DBT subsidies.',
    requirements: ['Shadow-free rooftop area', 'DISCOM net-meter connection', 'PM Surya Ghar portal registration'],
    actionLabel: 'Explore Solar Subsidies',
    target: 'schemes'
  },
  {
    id: 'biogas',
    title: 'Community Biogas & Wet Waste',
    sdgCode: 'SDG 11',
    sdgLabelKey: 'sdg11_label',
    sdgLabel: 'Sustainable Cities & Communities',
    color: '#047857',
    accent: '#059669',
    softBg: '#ECFDF5',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Segregated organic waste and community composting for biogas and fertilizer',
    icon: Flame,
    what: 'Segregated kitchen and organic waste decomposes anaerobically inside a sealed biodigester dome to generate clean methane gas.',
    why: 'Diverts wet waste from municipal landfills while returning nutrient-rich organic slurry for local gardens and farms.',
    requirements: ['Daily wet-waste segregation', 'Sealed biodigester dome', 'Community kitchen or ward piping'],
    actionLabel: 'Open Impact Estimator',
    target: 'estimator'
  },
  {
    id: 'cooking',
    title: 'Clean Cooking & Forest Conservation',
    sdgCode: 'SDG 15',
    sdgLabelKey: 'sdg15_label',
    sdgLabel: 'Life on Land',
    color: '#1D4ED8',
    accent: '#2563EB',
    softBg: '#EFF6FF',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Sunlit green forest canopy preserved through clean cooking adoption',
    icon: Trees,
    what: 'High-efficiency electric induction cooktops and clean fuel stoves replace traditional firewood and kerosene burners.',
    why: 'Prevents local deforestation and eliminates toxic indoor smoke that harms household respiratory health.',
    requirements: ['BEE star-rated induction stove', 'Solar or clean grid power supply', 'Household habit transition'],
    actionLabel: 'View Action Checklists',
    target: 'practices'
  }
];

export default function EnergyHubShowcase({ onNavigate, t }) {
  const [activeId, setActiveId] = useState('solar');
  const [isPlaying, setIsPlaying] = useState(true);
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.sdg-detail-panel',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [activeId], scope: containerRef }
  );

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = NODES.findIndex((n) => n.id === prev);
        return NODES[(idx + 1) % NODES.length].id;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const { contextSafe } = useGSAP({ scope: containerRef });

  const handleTogglePlay = contextSafe(() => {
    setIsPlaying((prev) => !prev);
  });

  const handleSelectNode = contextSafe((id) => {
    setIsPlaying(false);
    setActiveId(id);
  });

  const active = NODES.find((n) => n.id === activeId) || NODES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      ref={containerRef}
      aria-labelledby="energy-hub-title"
      style={{
        marginBottom: '32px',
        overflow: 'hidden',
        borderRadius: '16px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0'
      }}
    >
      {/* Header Bar */}
      <div className="energy-hub-header">
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#047857', marginBottom: '4px' }}>
            {t ? t('sdg_kicker') : 'UN Sustainable Development Goals (SDGs 7, 11, 15)'}
          </span>
          <h2 id="energy-hub-title" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', margin: 0, lineHeight: 1.25 }}>
            {t ? t('sdg_explorer_title') : 'Clean Energy & Community Practice Explorer'}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause automatic guide rotation' : 'Play automatic guide rotation'}
          className="focus-ring touch-target"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '8px',
            border: isPlaying ? '1px solid #059669' : '1px solid #CBD5E1',
            backgroundColor: isPlaying ? '#ECFDF5' : '#F8FAFC',
            color: isPlaying ? '#047857' : '#334155',
            fontSize: '0.875rem',
            fontWeight: 600,
            transition: 'all 0.2s ease-in-out'
          }}
        >
          {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          <span>{isPlaying ? (t ? t('auto_rotate_on') : 'Auto-Rotate: On') : (t ? t('auto_rotate_off') : 'Auto-Rotate: Off')}</span>
        </button>
      </div>

      {/* Clean 2-Column Editorial Split (Selector Left, Deep-Dive Right — No Isometric Shapes) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
        }}
      >
        {/* Left: 3 SDG Selector Tabs */}
        <div
          role="tablist"
          aria-label="Clean energy SDG guides"
          style={{
            padding: '24px',
            borderBottom: '1px solid #F1F5F9',
            borderRight: '1px solid #E2E8F0',
            backgroundColor: '#F8FAFC',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            justifyContent: 'center'
          }}
        >
          {NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectNode(node.id)}
                className="focus-ring touch-target"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '16px',
                  borderRadius: '12px',
                  border: isSelected ? `1.5px solid ${node.accent}` : '1px solid #E2E8F0',
                  backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                  boxShadow: isSelected ? '0 4px 12px rgba(15, 23, 42, 0.06)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={22} color={node.color} aria-hidden="true" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: isSelected ? node.color : '#64748B' }}>
                    {node.sdgCode} • {t ? t(node.sdgLabelKey) : node.sdgLabel}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginTop: '2px' }}>
                    {t ? t(`guide_${node.id}_title`) : node.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Structured Editorial Explanation + Visual Photo */}
        <article
          key={active.id}
          role="tabpanel"
          className="sdg-detail-panel"
          style={{
            padding: '24px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '20px'
          }}
        >
          <div>
            {/* Editorial Photo Banner */}
            <div
              style={{
                position: 'relative',
                height: '190px',
                borderRadius: '12px',
                overflow: 'hidden',
                marginBottom: '20px',
                border: '1px solid #E2E8F0'
              }}
            >
              <img
                src={active.image}
                alt={active.imageAlt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(15, 23, 42, 0.72) 0%, rgba(15, 23, 42, 0.08) 65%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '16px'
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    backgroundColor: active.softBg,
                    color: active.color,
                    padding: '4px 12px',
                    borderRadius: '9999px'
                  }}
                >
                  {active.sdgCode} • {t ? t(active.sdgLabelKey) : active.sdgLabel}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <ActiveIcon size={20} color={active.color} aria-hidden="true" />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', margin: 0, lineHeight: 1.25 }}>
                {t ? t(`guide_${active.id}_title`) : active.title}
              </h3>
            </div>

            <dl
              style={{
                margin: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '24px'
              }}
            >
              <div>
                <dt style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748B', marginBottom: '6px' }}>
                  {t ? t('how_it_works') : 'How it works'}
                </dt>
                <dd style={{ margin: 0, fontSize: '0.94rem', color: '#334155', lineHeight: 1.6, maxWidth: '52ch' }}>
                  {t ? t(`guide_${active.id}_desc`) : active.what}
                </dd>
              </div>

              <div>
                <dt style={{ fontSize: '0.78rem', fontWeight: 700, color: '#047857', marginBottom: '6px' }}>
                  {t ? t('why_it_matters') : 'Why it matters'}
                </dt>
                <dd style={{ margin: 0, fontSize: '0.94rem', color: '#334155', lineHeight: 1.6, maxWidth: '52ch' }}>
                  {t ? t(`guide_${active.id}_why`) : active.why}
                </dd>
              </div>
            </dl>
          </div>

          <div
            style={{
              borderTop: '1px solid #E2E8F0',
              paddingTop: '20px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {active.requirements.map((req, idx) => (
                <span
                  key={req}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: '#334155',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    padding: '6px 10px',
                    borderRadius: '8px'
                  }}
                >
                  <Check size={13} color={active.color} aria-hidden="true" />
                  <span>{t ? t(`req_${active.id}_${idx + 1}`) : req}</span>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate(active.target)}
              className="btn-primary focus-ring touch-target"
              style={{ padding: '10px 20px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}
            >
              <span>
                {t
                  ? active.id === 'solar'
                    ? t('btn_check_subsidies')
                    : active.id === 'biogas'
                      ? t('step1_btn')
                      : t('step3_btn')
                  : active.actionLabel}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
