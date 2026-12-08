import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { LogOut, Globe, UserCheck, ChevronDown, Check } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SUPPORTED_LANGUAGES } from '../i18n/languages';

gsap.registerPlugin(useGSAP);

export default function Header({ user, onLogout, onOpenAuth, lang, onLangChange, t }) {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const headerRef = useRef(null);
  const dropdownRef = useRef(null);

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangDropdownOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setLangDropdownOpen(false);
    }
    if (langDropdownOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [langDropdownOpen]);

  useGSAP(
    () => {
      if (!langDropdownOpen) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.lang-menu-panel',
          { opacity: 0, y: -6, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [langDropdownOpen], scope: headerRef }
  );

  const { contextSafe } = useGSAP({ scope: headerRef });

  const handleBrandHover = contextSafe(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.brand-solar-disc',
        { scale: 1, transformOrigin: 'center center' },
        { scale: 1.15, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }
      );
    });
  });

  return (
    <header
      ref={headerRef}
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        color: '#0F172A',
        borderBottom: '1px solid #E2E8F0'
      }}
    >
      <div className="header-inner">
        {/* Clean Editorial Wordmark with Custom Brand Emblem */}
        <div
          onMouseEnter={handleBrandHover}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}
        >
          <BrandLogo size={36} />
          <span
            style={{
              fontSize: '1.35rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: '#0B2545',
              fontFamily: "'Space Grotesk', sans-serif",
              lineHeight: 1,
              flexShrink: 0
            }}
          >
            C.R.E.A.M.
          </span>
          <span className="header-subtitle">{t('app_title')}</span>
        </div>

        {/* Right Actions: Language & Account */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <div ref={dropdownRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen((open) => !open)}
              aria-expanded={langDropdownOpen}
              aria-haspopup="listbox"
              aria-label={`Select language, current ${currentLangObj.label}`}
              className="focus-ring touch-target"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid #E2E8F0',
                color: '#0F172A',
                fontSize: '0.875rem',
                fontWeight: 600,
                transition: 'border-color 0.15s ease, background-color 0.15s ease'
              }}
            >
              <Globe size={16} color="#059669" aria-hidden="true" />
              <span className="header-lang-full">{currentLangObj.native} ({currentLangObj.label})</span>
              <span className="header-lang-short">{currentLangObj.native}</span>
              <ChevronDown
                size={14}
                color="#475569"
                aria-hidden="true"
                style={{
                  transform: langDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                aria-label="Regional languages"
                className="lang-menu-panel"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 8px)',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '10px',
                  boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.12)',
                  padding: '8px',
                  width: '224px',
                  zIndex: 100,
                  maxHeight: '340px',
                  overflowY: 'auto'
                }}
              >
                <div
                  style={{
                    padding: '6px 10px',
                    fontSize: '0.75rem',
                    color: '#64748B',
                    fontWeight: 600,
                    borderBottom: '1px solid #F1F5F9',
                    marginBottom: '4px'
                  }}
                >
                  Regional Languages (10)
                </div>
                {SUPPORTED_LANGUAGES.map((l) => {
                  const isSelected = lang === l.code;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onLangChange(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className="focus-ring touch-target"
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 10px',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: isSelected ? '#ECFDF5' : 'transparent',
                        color: isSelected ? '#047857' : '#0F172A',
                        fontSize: '0.875rem',
                        fontWeight: isSelected ? 700 : 500,
                        textAlign: 'left'
                      }}
                    >
                      <span>{l.native}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: isSelected ? '#047857' : '#64748B' }}>
                        {l.label}
                        {isSelected && <Check size={14} aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid #E2E8F0',
                  minHeight: '44px'
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: user.role === 'coordinator' ? '#D97706' : '#059669',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: '#FFFFFF',
                    flexShrink: 0
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="header-lang-full">
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.2 }}>
                    {user.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: user.role === 'coordinator' ? '#B45309' : '#475569', fontWeight: user.role === 'coordinator' ? 700 : 500 }}>
                    {user.role === 'coordinator' ? 'Admin / Coordinator' : 'Citizen'} • {user.community_area}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                aria-label={t('nav_logout')}
                className="focus-ring touch-target"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #FECACA',
                  color: '#B91C1C',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                <LogOut size={16} aria-hidden="true" />
                <span className="header-lang-full">{t('nav_logout')}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="btn-primary focus-ring touch-target"
              style={{ padding: '8px 16px', fontSize: '0.875rem' }}
            >
              <UserCheck size={16} aria-hidden="true" />
              <span>{t('btn_signin_join')}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
