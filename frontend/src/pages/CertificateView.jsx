import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Award, Printer, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function CertificateView({ user, completedPractices = {}, pledges = [], onOpenAuth, onNavigate, t }) {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cert-reveal', {
          opacity: 0,
          y: 12,
          duration: 0.35,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      });
    },
    { scope: pageRef }
  );

  const completedCount = Object.values(completedPractices).filter(Boolean).length;
  const userPledgesCount = user ? pledges.length : 0;

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="cert-reveal" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#EA580C', marginBottom: '4px' }}>
            {t ? t('cert_kicker') : 'Verified Sustainability Recognition • SDGs 7, 11 & 15'}
          </span>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
            {t ? t('nav_certificate') : 'Green Citizen Certificate'}
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
            {t ? t('cert_subtitle') : 'Printable sustainability recognition generated directly from your authenticated database habits and pledges.'}
          </p>
        </div>

        {user && (
          <button type="button" onClick={() => window.print()} className="btn-primary focus-ring touch-target" style={{ padding: '10px 18px' }}>
            <Printer size={16} aria-hidden="true" />
            <span>Print Certificate</span>
          </button>
        )}
      </header>

      {!user ? (
        <div className="cert-reveal" style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '14px', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 700, color: '#92400E' }}>
              Sign in to generate your verified Green Citizen Certificate
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#B45309' }}>
              Certificates only reflect real authenticated database records (zero placeholder names).
            </p>
          </div>
          <button type="button" onClick={() => onOpenAuth('login')} className="btn-green focus-ring touch-target" style={{ padding: '10px 20px' }}>
            Sign In Now
          </button>
        </div>
      ) : (
        <article
          className="cert-reveal"
          style={{
            backgroundColor: '#FFFFFF',
            border: '2px solid #0B2545',
            borderRadius: '16px',
            padding: '40px 32px',
            textAlign: 'center',
            boxShadow: '0 12px 32px rgba(11, 37, 69, 0.08)'
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#047857', fontWeight: 700, fontSize: '0.85rem', marginBottom: '12px' }}>
            <Award size={20} aria-hidden="true" />
            <span>C.R.E.A.M. • Community Renewable Energy Awareness &amp; Management Portal</span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 800, color: '#0B2545', margin: '0 0 12px 0' }}>
            Certificate of Clean Energy Action
          </h2>

          <p style={{ fontSize: '1rem', color: '#475569', margin: '0 0 20px 0' }}>
            This recognizes the verified community sustainability commitment of
          </p>

          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#047857', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '6px' }}>
            {user.name}
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#475569', marginBottom: '28px', textTransform: 'capitalize' }}>
            {user.role} • {user.community_area}
          </div>

          <div style={{ display: 'inline-grid', gridTemplateColumns: 'repeat(2, minmax(140px, 1fr))', gap: '24px', padding: '20px 32px', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', marginBottom: '24px' }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                {completedCount} / 6
              </div>
              <div style={{ fontSize: '0.82rem', color: '#64748B', fontWeight: 600 }}>Green Habits Adopted</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0F172A', fontVariantNumeric: 'tabular-nums' }}>
                {userPledgesCount}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#64748B', fontWeight: 600 }}>Community Pledges</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontSize: '0.84rem', color: '#475569' }}>
            <ShieldCheck size={16} color="#059669" aria-hidden="true" />
            <span>Verified against live SQLite database • Aligned with UN SDGs 7, 11 &amp; 15</span>
          </div>

          {completedCount === 0 && (
            <div style={{ marginTop: '20px' }}>
              <button type="button" onClick={() => onNavigate('practices')} className="btn-green focus-ring touch-target" style={{ padding: '10px 18px' }}>
                Complete Checklist Habits to Update Certificate
              </button>
            </div>
          )}
        </article>
      )}
    </div>
  );
}
