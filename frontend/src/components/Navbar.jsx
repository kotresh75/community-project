import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Home,
  Calculator,
  CheckSquare,
  Users,
  ChevronDown,
  Landmark,
  Sun,
  MapPin,
  Flame,
  LayoutDashboard,
  Wrench,
  BookOpen,
  ClipboardList,
  Award,
  Recycle,
  Zap,
  Lock
} from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function Navbar({ user, currentView, onViewChange, t }) {
  const [openGroup, setOpenGroup] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenGroup(null);
      }
    }
    function handleEsc(event) {
      if (event.key === 'Escape') setOpenGroup(null);
    }
    if (openGroup) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openGroup]);

  useGSAP(
    () => {
      if (!openGroup) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.nav-group-dropdown',
          { opacity: 0, y: -6, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [openGroup], scope: navRef }
  );

  const navGroups = [
    {
      id: 'savings',
      label: t('nav_savings_biogas'),
      icon: Calculator,
      accent: '#059669',
      items: [
        {
          id: 'estimator',
          label: t('nav_estimator'),
          desc: t('nav_desc_estimator'),
          icon: Calculator,
          color: '#0B2545'
        },
        {
          id: 'biogas-hub',
          label: t('nav_biogas_hub'),
          desc: t('nav_desc_biogas'),
          icon: Flame,
          color: '#059669'
        },
        {
          id: 'recycling',
          label: t('nav_recycling'),
          desc: t('nav_desc_recycling'),
          icon: Recycle,
          color: '#16A34A'
        }
      ]
    },
    {
      id: 'schemes',
      label: t('nav_schemes_learning'),
      icon: Landmark,
      accent: '#4F46E5',
      items: [
        {
          id: 'schemes',
          label: t('nav_schemes'),
          desc: t('nav_desc_schemes'),
          icon: Landmark,
          color: '#059669'
        },
        {
          id: 'articles',
          label: t('nav_articles'),
          desc: t('nav_desc_articles'),
          icon: BookOpen,
          color: '#4F46E5'
        }
      ]
    },
    {
      id: 'citizen',
      label: t('nav_citizen_action'),
      icon: CheckSquare,
      accent: '#0D9488',
      items: [
        {
          id: 'practices',
          label: t('nav_practices'),
          desc: t('nav_desc_practices'),
          icon: CheckSquare,
          color: '#059669'
        },
        {
          id: 'survey',
          label: t('nav_survey'),
          desc: t('nav_desc_survey'),
          icon: ClipboardList,
          color: '#0D9488'
        },
        {
          id: 'certificate',
          label: t('nav_certificate'),
          desc: t('nav_desc_certificate'),
          icon: Award,
          color: '#EA580C'
        }
      ]
    },
    {
      id: 'community',
      label: t('nav_community_admin'),
      icon: Users,
      accent: '#2563EB',
      items: [
        {
          id: 'community',
          label: t('nav_community'),
          desc: t('nav_desc_community'),
          icon: Users,
          color: '#2563EB'
        },
        {
          id: 'wards',
          label: t('nav_wards'),
          desc: t('nav_desc_wards'),
          icon: MapPin,
          color: '#1D4ED8'
        },
        {
          id: 'dashboard',
          label: t('nav_dashboard'),
          desc: t('nav_desc_dashboard'),
          icon: LayoutDashboard,
          color: '#7C3AED'
        }
      ]
    }
  ];

  const allItems = navGroups.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === currentView);
  const activeDetail =
    currentView === 'home' ? t('nav_home_detail') : activeItem ? `${activeItem.label} • ${activeItem.desc}` : '';

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      style={{
        width: '100%',
        backgroundColor: '#F8FAFC',
        borderBottom: '1px solid #E2E8F0',
        position: 'relative'
      }}
    >
      <div className="navbar-inner" style={{ paddingTop: '6px', paddingBottom: '6px' }}>
        <div
          className="navbar-tabs-wrapper"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap'
          }}
        >
          {/* Direct Home Link */}
          <button
            type="button"
            aria-current={currentView === 'home' ? 'page' : undefined}
            onClick={() => {
              setOpenGroup(null);
              onViewChange('home');
            }}
            className="focus-ring touch-target"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: '8px',
              border: currentView === 'home' ? '1px solid #A7F3D0' : '1px solid transparent',
              backgroundColor: currentView === 'home' ? '#ECFDF5' : 'transparent',
              color: currentView === 'home' ? '#047857' : '#334155',
              fontWeight: currentView === 'home' ? 700 : 600,
              fontSize: '0.88rem',
              transition: 'all 0.15s ease',
              whiteSpace: 'nowrap'
            }}
          >
            <Home
              size={16}
              color={currentView === 'home' ? '#059669' : '#64748B'}
              aria-hidden="true"
            />
            <span>{t('nav_home') || 'Home'}</span>
          </button>

          {/* Grouped Menu Dropdowns */}
          {navGroups.map((group) => {
            const GroupIcon = group.icon;
            const hasActiveChild = group.items.some((i) => i.id === currentView);
            const isOpen = openGroup === group.id;
            return (
              <div key={group.id} style={{ position: 'relative' }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenGroup((prev) => (prev === group.id ? null : group.id))}
                  className="focus-ring touch-target"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: hasActiveChild
                      ? '1px solid #A7F3D0'
                      : isOpen
                      ? '1px solid #CBD5E1'
                      : '1px solid transparent',
                    backgroundColor: hasActiveChild ? '#ECFDF5' : isOpen ? '#FFFFFF' : 'transparent',
                    color: hasActiveChild ? '#047857' : '#334155',
                    fontWeight: hasActiveChild || isOpen ? 700 : 600,
                    fontSize: '0.88rem',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <GroupIcon
                    size={16}
                    color={hasActiveChild ? '#059669' : '#64748B'}
                    aria-hidden="true"
                  />
                  <span>{group.label}</span>
                  <ChevronDown
                    size={14}
                    color={hasActiveChild ? '#059669' : '#64748B'}
                    aria-hidden="true"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={group.label}
                    className="nav-group-dropdown"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 'calc(100% + 6px)',
                      width: '310px',
                      maxWidth: 'calc(100vw - 32px)',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      boxShadow: '0 16px 36px -8px rgba(15, 23, 42, 0.18)',
                      padding: '8px',
                      zIndex: 999
                    }}
                  >
                    <div
                      style={{
                        padding: '6px 10px 8px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: group.accent,
                        borderBottom: '1px solid #F1F5F9',
                        marginBottom: '4px'
                      }}
                    >
                      {group.label} ({group.items.length})
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        const isCur = currentView === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              onViewChange(item.id);
                              setOpenGroup(null);
                            }}
                            className="focus-ring touch-target"
                            style={{
                              width: '100%',
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '10px',
                              padding: '9px 10px',
                              borderRadius: '8px',
                              border: isCur ? `1px solid ${item.color}` : '1px solid transparent',
                              backgroundColor: isCur ? '#F8FAFC' : 'transparent',
                              textAlign: 'left',
                              transition: 'background-color 0.15s ease'
                            }}
                          >
                            <ItemIcon size={17} color={item.color} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div style={{ minWidth: 0 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.86rem', fontWeight: 700, color: '#0F172A' }}>
                                <span>{item.label}</span>
                                {!user && ['practices', 'survey', 'certificate', 'dashboard'].includes(item.id) && (
                                  <Lock size={12} color="#D97706" aria-label="Sign in required to save or export" />
                                )}
                              </div>
                              <div style={{ fontSize: '0.76rem', color: '#475569', marginTop: '1px' }}>
                                {item.desc}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Page Detail */}
        {activeDetail && (
          <div
            className="nav-civic-badge"
            style={{
              fontSize: '0.8rem',
              color: '#475569',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
          >
            {activeDetail}
          </div>
        )}
      </div>
    </nav>
  );
}
