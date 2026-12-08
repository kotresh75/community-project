import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Users, CheckCircle2, BookmarkCheck, Calendar } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function ImpactStrip({ summary, t }) {
  const stripRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.impact-stat-cell', {
          opacity: 0,
          y: 12,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      });
    },
    { scope: stripRef }
  );

  const metrics = [
    {
      label: t('stat_members'),
      value: summary.total_members,
      icon: Users,
      accent: '#0B2545'
    },
    {
      label: t('stat_habits'),
      value: summary.habits_adopted,
      icon: CheckCircle2,
      accent: '#059669'
    },
    {
      label: t('stat_pledges'),
      value: summary.total_pledges,
      icon: BookmarkCheck,
      accent: '#D97706'
    },
    {
      label: t('stat_drives'),
      value: summary.upcoming_drives,
      icon: Calendar,
      accent: '#2563EB'
    }
  ];

  return (
    <section
      ref={stripRef}
      aria-label="Live community impact metrics"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}
    >
      {metrics.map((m, i) => {
        const Icon = m.icon;
        return (
          <div
            key={i}
            className="impact-stat-cell"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              borderTop: `3px solid ${m.accent}`,
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
                {m.label}
              </span>
              <Icon size={16} color={m.accent} aria-hidden="true" />
            </div>
            <div
              style={{
                fontSize: '1.875rem',
                fontWeight: 800,
                color: '#0F172A',
                lineHeight: 1.1,
                fontVariantNumeric: 'tabular-nums',
                fontFamily: "'Space Grotesk', sans-serif"
              }}
            >
              {m.value}
            </div>
          </div>
        );
      })}
    </section>
  );
}
