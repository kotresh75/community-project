import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Download, LayoutDashboard } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function DashboardView({ summary = {}, drives = [], notices = [] }) {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.dash-reveal', {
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

  const exportCsv = () => {
    const rows = [
      ['Metric', 'Live SQLite Value'],
      ['Active Members', summary.total_members ?? 0],
      ['Habits Adopted', summary.habits_adopted ?? 0],
      ['Pledges Committed', summary.total_pledges ?? 0],
      ['Upcoming Drives', summary.upcoming_drives ?? 0],
      ['Total Drives Listed', drives.length],
      ['Published Notices', notices.length]
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cream-community-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="dash-reveal" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#7C3AED', marginBottom: '4px' }}>
            Live SQLite Analytics &amp; Academic Export
          </span>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
            Coordinator Analytics Dashboard
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
            Real-time aggregation of citizen participation, checklist adoption, drives, and notices for review reporting.
          </p>
        </div>

        <button type="button" onClick={exportCsv} className="btn-primary focus-ring touch-target" style={{ padding: '10px 18px' }}>
          <Download size={16} aria-hidden="true" />
          <span>Export Report (CSV)</span>
        </button>
      </header>

      <div className="dash-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <LayoutDashboard size={18} color="#7C3AED" aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
            Live Database Summary
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          {[
            { label: 'Registered Members', val: summary.total_members ?? 0 },
            { label: 'Completed Habits', val: summary.habits_adopted ?? 0 },
            { label: 'Citizen Pledges', val: summary.total_pledges ?? 0 },
            { label: 'Scheduled Drives', val: drives.length },
            { label: 'Published Notices', val: notices.length }
          ].map((item) => (
            <div key={item.label} style={{ padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                {item.val}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', marginTop: '4px' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
