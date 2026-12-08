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
  LayoutGrid
} from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function Navbar({ currentView, onViewChange, t }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && navRef.current && !navRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEsc(event) {
      if (event.key === 'Escape') setDropdownOpen(false);
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [dropdownOpen]);

  useGSAP(
    () => {
      if (!dropdownOpen) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.nav-modules-menu',
          { opacity: 0, y: -6, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out', clearProps: 'transform' }
        );
      });
    },
    { dependencies: [dropdownOpen], scope: navRef }
  );

  const coreNavItems = [
    {
      id: 'home',
      label: t('nav_home') || 'Home',
      icon: Home,
      detail: 'Overview & Live Open Telemetry'
    },
    {
      id: 'estimator',
      label: t('nav_estimator') || 'Impact Estimator',
      icon: Calculator,
      detail: 'CEA 0.82 kg CO₂/kWh Savings Math'
    },
    {
      id: 'schemes',
      label: t('nav_schemes') || 'Schemes & Subsidies',
      icon: Landmark,
      detail: 'PM Surya Ghar, PM-KUSUM & DBT'
    },
    {
      id: 'practices',
      label: t('nav_practices') || 'Readiness Checklists',
      icon: CheckSquare,
      detail: 'Household Habits & Citizen Pledges'
    },
    {
      id: 'community',
      label: t('nav_community') || 'Community Drives',
      icon: Users,
      detail: 'Local Drives & Ward Notices'
    }
  ];

  const collections = [
    {
      title: 'Calculators & Engineering',
      accent: '#047857',
      items: [
        {
          id: 'solar-audit',
          label: 'Solar Roof Feasibility Audit',
          desc: 'Shadow-free area & payback sizing',
          icon: Sun,
          color: '#D97706'
        },
        {
          id: 'biogas-hub',
          label: 'Biogas & Compost Hub',
          desc: 'Wet-waste digester & compost yield',
          icon: Flame,
          color: '#059669'
        },
        {
          id: 'grid-health',
          label: 'Grid Reliability & Outages',
          desc: 'DG vs. solar cost & outage log',
          icon: Zap,
          color: '#DC2626'
        },
        {
          id: 'recycling',
          label: 'Solar & Battery Recycling',
          desc: 'Buyback estimator & safe disposal',
          icon: Recycle,
          color: '#16A34A'
        }
      ]
    },
    {
      title: 'Local Services & Field Data',
      accent: '#1D4ED8',
      items: [
        {
          id: 'wards',
          label: 'Ward Clean Energy Locator',
          desc: 'OpenStreetMap ward & drive lookup',
          icon: MapPin,
          color: '#2563EB'
        },
        {
          id: 'vendors',
          label: 'Empanelled Vendors & Techs',
          desc: '5-point quote check & DISCOM links',
          icon: Wrench,
          color: '#0284C7'
        },
        {
          id: 'survey',
          label: 'Citizen Field Survey',
          desc: 'Live SQLite household survey',
          icon: ClipboardList,
          color: '#0D9488'
        }
      ]
    },
    {
      title: 'Learning, Recognition & Reports',
      accent: '#0B2545',
      items: [
        {
          id: 'articles',
          label: 'Knowledge Hub & Articles',
          desc: 'Engineering & policy briefs',
          icon: BookOpen,
          color: '#4F46E5'
        },
        {
          id: 'certificate',
          label: 'Green Citizen Certificate',
          desc: 'Printable verified sustainability award',
          icon: Award,
          color: '#EA580C'
        },
        {
          id: 'dashboard',
          label: 'Coordinator Dashboard',
          desc: 'Live analytics & CSV report export',
          icon: LayoutDashboard,
          color: '#7C3AED'
        }
      ]
    }
  ];

  const allModules = collections.flatMap((c) => c.items);
  const activeCore = coreNavItems.find((i) => i.id === currentView);
  const activeModule = allModules.find((m) => m.id === currentView);
  const activeDetail = activeCore?.detail || activeModule?.desc || '';
  const isModuleActive = Boolean(activeModule);

  const renderModuleButton = (m) => {
    const MIcon = m.icon;
    const isCur = currentView === m.id;
    return (
      <button
        key={m.id}
        type="button"
        role="menuitem"
        onClick={(e) => {
          e.stopPropagation();
          onViewChange(m.id);
          setDropdownOpen(false);
        }}
        className="focus-ring touch-target"
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
          padding: '10px 12px',
          borderRadius: '8px',
          border: isCur ? `1px solid ${m.color}` : '1px solid transparent',
          backgroundColor: isCur ? '#F8FAFC' : 'transparent',
          textAlign: 'left',
          transition: 'background-color 0.15s ease'
        }}
      >
        <MIcon size={17} color={m.color} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0F172A' }}>{m.label}</div>
          <div style={{ fontSize: '0.76rem', color: '#475569', marginTop: '1px' }}>{m.desc}</div>
        </div>
      </button>
    );
  };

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
          className="navbar-tabs-wrapper hide-scrollbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            overflowX: 'auto'
          }}
        >
          {coreNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  setDropdownOpen(false);
                  onViewChange(item.id);
                }}
                className="focus-ring touch-target"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: isActive ? '1px solid #A7F3D0' : '1px solid transparent',
                  backgroundColor: isActive ? '#ECFDF5' : 'transparent',
                  color: isActive ? '#047857' : '#334155',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.88rem',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0
                }}
              >
                <Icon
                  size={16}
                  color={isActive ? '#059669' : '#64748B'}
                  strokeWidth={isActive ? 2.2 : 1.9}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Tools & Civic Modules Menu Button */}
          <div ref={dropdownRef} style={{ flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="focus-ring touch-target"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: isModuleActive || dropdownOpen ? '1px solid #0B2545' : '1px solid transparent',
                backgroundColor: isModuleActive || dropdownOpen ? '#FFFFFF' : 'transparent',
                color: isModuleActive || dropdownOpen ? '#0B2545' : '#334155',
                fontWeight: isModuleActive || dropdownOpen ? 700 : 500,
                fontSize: '0.88rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              <LayoutGrid
                size={16}
                color={isModuleActive || dropdownOpen ? '#0B2545' : '#64748B'}
                aria-hidden="true"
              />
              <span>{activeModule ? activeModule.label : 'All Modules'}</span>
              <ChevronDown
                size={14}
                color="#64748B"
                aria-hidden="true"
                style={{
                  transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}
              />
            </button>
          </div>
        </div>

        {/* Contextual Active Page Detail */}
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

      {/* Full-Width 3-Collection Mega Menu */}
      {dropdownOpen && (
        <div
          role="menu"
          aria-label="All portal modules"
          className="nav-modules-menu"
          style={{
            position: 'absolute',
            left: '24px',
            right: '24px',
            top: 'calc(100% + 4px)',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '14px',
            boxShadow: '0 20px 44px -8px rgba(15, 23, 42, 0.18)',
            padding: '20px 24px',
            maxHeight: '78vh',
            overflowY: 'auto',
            zIndex: 999
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px'
            }}
          >
            {collections.map((col, idx) => (
              <div
                key={col.title}
                style={{
                  borderLeft: idx > 0 ? '1px solid #F1F5F9' : 'none',
                  paddingLeft: idx > 0 ? '20px' : 0
                }}
              >
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: col.accent,
                    padding: '0 12px 10px',
                    borderBottom: '1px solid #F1F5F9',
                    marginBottom: '8px'
                  }}
                >
                  {col.title}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {col.items.map(renderModuleButton)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
