import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Download,
  LayoutDashboard,
  Lock,
  Shield,
  Trash2,
  UserCheck,
  Search,
  BookmarkCheck,
  ClipboardList
} from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function DashboardView({ user, token, onOpenAuth, onRefreshData, summary = {}, drives = [], notices = [], t }) {
  const pageRef = useRef(null);
  const [adminTab, setAdminTab] = useState('users'); // users | moderation | pledges | field
  const [userSearch, setUserSearch] = useState('');
  const [adminData, setAdminData] = useState({
    users: [],
    pledges: [],
    surveys: [],
    outages: [],
    survey_count: 0,
    outage_count: 0
  });
  const [statusMsg, setStatusMsg] = useState('');

  const isAdmin = user && user.role === 'coordinator';
  const authHeader = { Authorization: `Bearer ${token || localStorage.getItem('cream_token') || ''}` };

  const loadAdminOverview = () => {
    if (!isAdmin) return;
    fetch('/api/admin/overview', { headers: authHeader })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setAdminData(d);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadAdminOverview();
  }, [user, token]);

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

  const handleToggleRole = async (targetUser) => {
    const nextRole = targetUser.role === 'coordinator' ? 'member' : 'coordinator';
    const res = await fetch(`/api/admin/users/${targetUser.id}/role`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...authHeader },
      body: JSON.stringify({ role: nextRole })
    });
    if (res.ok) {
      setStatusMsg(`Updated ${targetUser.name} to ${nextRole}.`);
      loadAdminOverview();
    }
  };

  const handleDeleteUser = async (targetUser) => {
    const res = await fetch(`/api/admin/users/${targetUser.id}`, { method: 'DELETE', headers: authHeader });
    if (res.ok) {
      setStatusMsg(`Removed user ${targetUser.name}.`);
      loadAdminOverview();
      if (onRefreshData) onRefreshData();
    }
  };

  const handlePledgeStatus = async (pledgeId, status) => {
    const res = await fetch(`/api/admin/pledges/${pledgeId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...authHeader },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      setStatusMsg(`Updated pledge #${pledgeId} status to ${status}.`);
      loadAdminOverview();
    }
  };

  const handleDeleteRecord = async (endpoint, label) => {
    const res = await fetch(endpoint, { method: 'DELETE', headers: authHeader });
    if (res.ok) {
      setStatusMsg(`Removed ${label}.`);
      loadAdminOverview();
      if (onRefreshData) onRefreshData();
    }
  };

  const exportCsv = (type = 'summary') => {
    let rows = [];
    let filename = 'cream-admin-report.csv';
    if (type === 'users') {
      filename = 'cream-users-export.csv';
      rows = [
        ['ID', 'Name', 'Email', 'Role', 'Ward/Area', 'Habits Completed', 'Pledges'],
        ...adminData.users.map((u) => [u.id, `"${u.name}"`, u.email, u.role, `"${u.community_area}"`, u.habits_count ?? 0, u.pledges_count ?? 0])
      ];
    } else {
      rows = [
        ['Metric', 'Live SQLite Value'],
        ['Active Members', summary.total_members ?? 0],
        ['Habits Adopted', summary.habits_adopted ?? 0],
        ['Pledges Committed', summary.total_pledges ?? 0],
        ['Upcoming Drives', summary.upcoming_drives ?? 0],
        ['Total Drives Listed', drives.length],
        ['Published Notices', notices.length],
        ['Citizen Surveys', adminData.survey_count],
        ['Grid Outages Logged', adminData.outage_count]
      ];
    }
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredUsers = adminData.users.filter((u) => {
    const q = userSearch.toLowerCase();
    return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.community_area.toLowerCase().includes(q);
  });

  return (
    <div ref={pageRef} style={{ width: '100%' }}>
      <header className="dash-reveal" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.78rem', fontWeight: 700, color: '#7C3AED', marginBottom: '4px' }}>
            {t ? t('dash_kicker') : 'Admin & Coordinator Control Center'}
          </span>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
            {t ? t('dash_title') : 'Admin & Coordinator Dashboard'}
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, maxWidth: '65ch' }}>
            {t ? t('dash_subtitle') : 'Manage registered users, verify citizen pledges, moderate drives/notices, review ward surveys, and export CSV reports.'}
          </p>
        </div>

        {isAdmin ? (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => exportCsv('users')} className="focus-ring touch-target" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', backgroundColor: '#FFFFFF', color: '#0F172A', fontWeight: 600, fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Download size={15} aria-hidden="true" />
              <span>{t ? t('dash_export_users') : 'Export Users CSV'}</span>
            </button>
            <button type="button" onClick={() => exportCsv('summary')} className="btn-primary focus-ring touch-target" style={{ padding: '10px 18px' }}>
              <Download size={16} aria-hidden="true" />
              <span>{t ? t('dash_export_summary') : 'Export Summary CSV'}</span>
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => onOpenAuth('login')} className="btn-primary focus-ring touch-target" style={{ padding: '10px 18px' }}>
            <Lock size={16} aria-hidden="true" />
            <span>{t ? t('dash_admin_signin') : 'Admin Sign In Required'}</span>
          </button>
        )}
      </header>

      {statusMsg && (
        <div role="status" style={{ padding: '10px 14px', borderRadius: '8px', backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0', color: '#047857', fontWeight: 600, fontSize: '0.88rem', marginBottom: '16px' }}>
          {statusMsg}
        </div>
      )}

      {/* Live Metrics Strip */}
      <div className="dash-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <LayoutDashboard size={18} color="#7C3AED" aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>
            {t ? t('dash_live_summary') : 'Live Database Summary'}
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
          {[
            { label: 'Registered Users', val: summary.total_members ?? 0 },
            { label: 'Completed Habits', val: summary.habits_adopted ?? 0 },
            { label: 'Citizen Pledges', val: summary.total_pledges ?? 0 },
            { label: 'Scheduled Drives', val: drives.length },
            { label: 'Published Notices', val: notices.length },
            ...(isAdmin ? [
              { label: 'Field Surveys', val: adminData.survey_count },
              { label: 'Logged Outages', val: adminData.outage_count }
            ] : [])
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

      {!isAdmin ? (
        <div className="dash-reveal" style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#92400E', marginBottom: '6px' }}>
            <Shield size={18} aria-hidden="true" />
            <span>Admin / Coordinator Controls Locked</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#B45309', lineHeight: 1.55 }}>
            Sign in with an <strong>Admin / Coordinator</strong> account (or register under Account Role → Admin / Coordinator with your access code) to manage users, verify pledges, moderate drives &amp; notices, and review surveys.
          </p>
        </div>
      ) : (
        <section className="dash-reveal" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden' }}>
          {/* Admin Management Tabs */}
          <div role="tablist" aria-label="Admin sections" style={{ display: 'flex', gap: '8px', padding: '16px 24px', borderBottom: '1px solid #E2E8F0', flexWrap: 'wrap', backgroundColor: '#F8FAFC' }}>
            {[
              { id: 'users', label: `Users (${adminData.users.length})`, icon: UserCheck },
              { id: 'pledges', label: `Pledges (${adminData.pledges.length})`, icon: BookmarkCheck },
              { id: 'moderation', label: `Drives & Notices (${drives.length + notices.length})`, icon: Shield },
              { id: 'field', label: `Surveys & Outages (${adminData.survey_count + adminData.outage_count})`, icon: ClipboardList }
            ].map((tab) => {
              const TIcon = tab.icon;
              const active = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAdminTab(tab.id)}
                  className="focus-ring touch-target"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: active ? '1px solid #0B2545' : '1px solid #E2E8F0',
                    backgroundColor: active ? '#0B2545' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#334155',
                    fontSize: '0.86rem',
                    fontWeight: 700
                  }}
                >
                  <TIcon size={15} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ padding: '24px' }}>
            {/* TAB 1: USERS MANAGEMENT */}
            {adminTab === 'users' && (
              <div>
                <div style={{ position: 'relative', maxWidth: '380px', marginBottom: '16px' }}>
                  <Search size={16} color="#64748B" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  <input
                    type="text"
                    placeholder="Search users by name, email, or ward..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    aria-label="Search registered users"
                    className="focus-ring touch-target"
                    style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '1rem' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {filteredUsers.map((u) => (
                    <div key={u.id} style={{ padding: '14px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.95rem' }}>
                          {u.name}
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: u.role === 'coordinator' ? '#B45309' : '#047857', backgroundColor: u.role === 'coordinator' ? '#FEF3C7' : '#ECFDF5', padding: '2px 8px', borderRadius: '9999px', marginLeft: '8px', textTransform: 'uppercase' }}>
                            {u.role === 'coordinator' ? 'Admin' : 'Member'}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '2px' }}>
                          {u.email} • {u.community_area} • {u.habits_count ?? 0} habits • {u.pledges_count ?? 0} pledges
                        </div>
                      </div>

                      {u.id !== user.id && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            onClick={() => handleToggleRole(u)}
                            className="focus-ring touch-target"
                            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '0.82rem', fontWeight: 600, color: '#0F172A' }}
                          >
                            {u.role === 'coordinator' ? 'Set Member' : 'Promote Admin'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(u)}
                            aria-label={`Remove user ${u.name}`}
                            className="focus-ring touch-target"
                            style={{ padding: '8px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', color: '#B91C1C' }}
                          >
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: PLEDGES VERIFICATION */}
            {adminTab === 'pledges' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {adminData.pledges.length === 0 ? (
                  <p style={{ margin: 0, color: '#64748B' }}>No citizen pledges submitted yet.</p>
                ) : (
                  adminData.pledges.map((p) => (
                    <div key={p.id} style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.92rem' }}>{p.title}</div>
                        <div style={{ fontSize: '0.8rem', color: '#475569' }}>
                          By {p.user_name} • {p.category} • Status: <strong>{p.status}</strong>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <select
                          aria-label={`Status for pledge ${p.title}`}
                          value={p.status}
                          onChange={(e) => handlePledgeStatus(p.id, e.target.value)}
                          className="focus-ring touch-target"
                          style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.86rem', backgroundColor: '#FFFFFF' }}
                        >
                          <option value="planned">Planned</option>
                          <option value="in_progress">In Progress</option>
                          <option value="adopted">Adopted</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(`/api/admin/pledges/${p.id}`, `pledge #${p.id}`)}
                          aria-label={`Delete pledge ${p.title}`}
                          className="focus-ring touch-target"
                          style={{ padding: '8px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', color: '#B91C1C' }}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: DRIVES & NOTICES MODERATION */}
            {adminTab === 'moderation' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {drives.map((d) => (
                  <div key={`d-${d.id}`} style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A' }}>Drive: {d.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#475569' }}>{d.location} • {d.drive_date}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecord(`/api/admin/drives/${d.id}`, `drive #${d.id}`)}
                      aria-label={`Delete drive ${d.title}`}
                      className="focus-ring touch-target"
                      style={{ padding: '8px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', color: '#B91C1C' }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {notices.map((n) => (
                  <div key={`n-${n.id}`} style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A' }}>Notice: {n.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#475569' }}>{n.category}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecord(`/api/admin/notices/${n.id}`, `notice #${n.id}`)}
                      aria-label={`Delete notice ${n.title}`}
                      className="focus-ring touch-target"
                      style={{ padding: '8px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', color: '#B91C1C' }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {drives.length === 0 && notices.length === 0 && (
                  <p style={{ margin: 0, color: '#64748B' }}>No drives or notices to moderate.</p>
                )}
              </div>
            )}

            {/* TAB 4: SURVEYS & OUTAGES */}
            {adminTab === 'field' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {adminData.surveys.map((s) => (
                  <div key={`s-${s.id}`} style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A' }}>Survey: {s.ward_name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#475569' }}>Cooking: {s.primary_cooking_fuel} • Solar: {s.rooftop_solar_status}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecord(`/api/admin/surveys/${s.id}`, `survey #${s.id}`)}
                      aria-label={`Delete survey ${s.id}`}
                      className="focus-ring touch-target"
                      style={{ padding: '8px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', color: '#B91C1C' }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {adminData.outages.map((o) => (
                  <div key={`o-${o.id}`} style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A' }}>Outage: {o.ward_name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#475569' }}>{o.duration_minutes} mins • Backup: {o.backup_used}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecord(`/api/admin/outages/${o.id}`, `outage #${o.id}`)}
                      aria-label={`Delete outage ${o.id}`}
                      className="focus-ring touch-target"
                      style={{ padding: '8px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', color: '#B91C1C' }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {adminData.surveys.length === 0 && adminData.outages.length === 0 && (
                  <p style={{ margin: 0, color: '#64748B' }}>No field surveys or outages logged yet.</p>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
