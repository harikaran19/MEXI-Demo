import React, { useRef, useEffect, useState } from 'react';

const ALERTS = [
  {
    id: 1, sev: 'r', read: false,
    title: 'Revenue at Risk — ₹924L',
    body: '<strong>170 orders</strong> are past committed delivery date. Risk increased by <strong>₹82L since yesterday.</strong> Immediate action on Sakthi Auto.',
    time: '2 min ago', sig: 'D5.01',
  },
  {
    id: 2, sev: 'r', read: false,
    title: 'Production Order Completion at 7.5%',
    body: 'WO completion collapsed to <strong>7.5%.</strong> 344 open WOs, only 35,993 of 408,767 units produced. BTPL critically exposed.',
    time: '18 min ago', sig: 'P3.04',
  },
  {
    id: 3, sev: 'a', read: false,
    title: 'Machine Fleet Efficiency at 43.4%',
    body: 'Fleet-wide efficiency below 60% since October 2025. Setting time consuming <strong>130,075 minutes</strong> — structural issue.',
    time: '3 hrs ago', sig: 'P3.01',
  },
  {
    id: 4, sev: 'a', read: true,
    title: 'Bonfiglioli Concentration — 70.6%',
    body: '<strong>70.6%</strong> of pending order book in one customer. OTD at 58.3% — any slip risks IATF penalty activation.',
    time: 'Yesterday', sig: 'D5.08',
  },
];

const SEV = {
  r: { color: '#C0300A', bg: '#FFF4F1', bd: '#FDB4A0', label: 'Critical', icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#C0300A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  )},
  a: { color: '#A16207', bg: '#FFFBEB', bd: '#FDE68A', label: 'Warning', icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#A16207" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  )},
  g: { color: '#0A7A50', bg: '#F0FDF6', bd: '#86EFBD', label: 'Info', icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#0A7A50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )},
};

const FILTERS = ['All', 'Unread', 'Critical', 'Warning'];

export default function AlertsPanel({ isOpen, onClose, openPanel }) {
  const ref = useRef(null);
  const [filter, setFilter] = useState('All');
  const [alerts, setAlerts] = useState(ALERTS);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    if (isOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unreadCount = alerts.filter(a => !a.read).length;

  const filtered = alerts.filter(a => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !a.read;
    if (filter === 'Critical') return a.sev === 'r';
    if (filter === 'Warning') return a.sev === 'a';
    return true;
  });

  const markAllRead = () => setAlerts(prev => prev.map(a => ({ ...a, read: true })));

  return (
    <div ref={ref} style={{
      position: 'fixed',
      top: '64px',
      right: '16px',
      width: '400px',
      maxHeight: '580px',
      background: 'var(--surface)',
      borderRadius: 'var(--r-xl)',
      boxShadow: 'var(--float-xl)',
      border: '1px solid var(--bd-2)',
      zIndex: 500,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      animation: 'fadeUp .18s ease',
    }}>

      {/* Header */}
      <div style={{
        background: 'var(--nav-bg)',
        padding: '14px 16px 12px',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--f-primary)', fontSize: '17px', fontWeight: 700, color: '#fff' }}>Alerts</span>
            {unreadCount === 0 && (
              <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, color: '#0A7A50', background: '#F0FDF6', border: '1px solid #86EFBD', borderRadius: 'var(--r-pill)', padding: '2px 8px' }}>All read</span>
            )}
            {unreadCount > 0 && (
              <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, color: '#fff', background: '#C0300A', borderRadius: 'var(--r-pill)', padding: '2px 8px' }}>{unreadCount} new</span>
            )}
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', color: '#fff', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>
        <div style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '12px' }}>
          Today · ACMA Industries
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600,
                padding: '5px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                border: filter === f ? 'none' : '1px solid rgba(255,255,255,0.2)',
                background: filter === f ? 'var(--primary)' : 'transparent',
                color: filter === f ? '#fff' : 'rgba(255,255,255,0.65)',
                transition: 'all .12s',
              }}
            >{f}</button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div style={{ overflowY: 'auto', flex: 1, background: 'var(--canvas)' }}>
        {filtered.map((alert, i) => {
          const s = SEV[alert.sev];
          return (
            <div
              key={alert.id}
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid var(--bd)',
                background: alert.read ? 'var(--surface)' : 'var(--primary-light)',
                display: 'flex', gap: '12px', alignItems: 'flex-start',
                transition: 'background .12s',
              }}
            >
              {/* Icon */}
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                background: s.bg, border: `1px solid ${s.bd}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {s.icon}
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontFamily: 'var(--f-primary)', fontSize: '13px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.3 }}>{alert.title}</span>
                  <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', color: 'var(--ink-4)', flexShrink: 0, whiteSpace: 'nowrap' }}>{alert.time}</span>
                </div>
                <div
                  style={{ fontFamily: 'var(--f-body)', fontSize: '12px', color: 'var(--ink-3)', lineHeight: 1.5, marginBottom: '8px' }}
                  dangerouslySetInnerHTML={{ __html: alert.body }}
                />
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{
                    fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700,
                    color: s.color, display: 'flex', alignItems: 'center', gap: '4px',
                    background: s.bg, border: `1px solid ${s.bd}`,
                    padding: '2px 8px', borderRadius: 'var(--r-pill)',
                  }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: s.color, display: 'inline-block' }} />
                    {s.label}
                  </span>
                  {alert.sig && (
                    <button
                      onClick={() => { onClose(); openPanel(alert.sig, 'what'); }}
                      style={{
                        fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 600,
                        color: 'var(--primary-dark)', background: 'var(--accent-5)',
                        border: '1.5px solid var(--primary-bd)', borderRadius: 'var(--r-pill)',
                        padding: '3px 10px', cursor: 'pointer', transition: 'all .12s',
                      }}
                    >View Signal →</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        padding: '10px 16px',
        borderTop: '1px solid var(--bd)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, background: 'var(--surface)',
      }}>
        <button onClick={markAllRead} style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600, color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}>
          Mark all as read
        </button>
        <button style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600, color: 'var(--ink-2)', background: 'var(--canvas)', border: '1px solid var(--bd-2)', borderRadius: 'var(--r-sm)', padding: '6px 14px', cursor: 'pointer' }}>
          Alert Settings
        </button>
      </div>
    </div>
  );
}
