
import React, { useRef, useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const STATUS_COLORS = {
  open: { color: '#C0300A', bg: '#FFF4F1', bd: '#FDB4A0', label: 'Open' },
  inprogress: { color: '#A16207', bg: '#FFFBEB', bd: '#FDE68A', label: 'In Progress' },
  done: { color: '#0A7A50', bg: '#F0FDF6', bd: '#86EFBD', label: 'Done' },
};

const FILTERS = ['All', 'Open', 'In Progress', 'Done'];

export default function ActionTracker({ isOpen, onClose, openPanel }) {
  const ref = useRef(null);
  const { trackedActions, updateActionStatus, removeAction } = useApp();
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    if (isOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const openCount = trackedActions.filter(a => a.status === 'open').length;
  const inProgressCount = trackedActions.filter(a => a.status === 'inprogress').length;
  const doneCount = trackedActions.filter(a => a.status === 'done').length;

  const filtered = trackedActions.filter(a => {
    if (filter === 'All') return true;
    if (filter === 'Open') return a.status === 'open';
    if (filter === 'In Progress') return a.status === 'inprogress';
    if (filter === 'Done') return a.status === 'done';
    return true;
  });

  return (
    <div ref={ref} style={{
      position: 'fixed', top: '64px', right: '16px',
      width: '400px', maxHeight: '580px',
      background: 'var(--surface)', borderRadius: 'var(--r-xl)',
      boxShadow: 'var(--float-xl)', border: '1px solid var(--bd-2)',
      zIndex: 500, display: 'flex', flexDirection: 'column',
      overflow: 'hidden', animation: 'fadeUp .18s ease',
    }}>

      {/* Header */}
      <div style={{ background: 'var(--nav-bg)', padding: '14px 16px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '3px' }}>
          <div>
            <div style={{ fontFamily: 'var(--f-primary)', fontSize: '17px', fontWeight: 700, color: '#fff' }}>Action Tracker</div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginTop: '2px' }}>
              From Signal Actions Tab
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', color: '#fff', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>

        {/* Counts */}
        <div style={{ display: 'flex', gap: '14px', margin: '10px 0 12px', fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600 }}>
          <span style={{ color: '#FF4D4D' }}>● {openCount} open</span>
          <span style={{ color: '#F5A623' }}>● {inProgressCount} in progress</span>
          <span style={{ color: '#4CD964' }}>● {doneCount} done</span>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600,
              padding: '5px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
              border: filter === f ? 'none' : '1px solid rgba(255,255,255,0.2)',
              background: filter === f ? 'var(--primary)' : 'transparent',
              color: filter === f ? '#fff' : 'rgba(255,255,255,0.65)',
              transition: 'all .12s',
            }}>{f}</button>
          ))}
        </div>
      </div>

      {/* List */}
      <div style={{ overflowY: 'auto', flex: 1, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink-4)', lineHeight: 1.6 }}>
            No tracked actions yet.<br />
            Click <strong>+ Track</strong> next to any recommended action in the <strong>Actions tab</strong> inside any signal panel.
          </div>
        )}
        {filtered.map(action => {
          const sc = STATUS_COLORS[action.status];
          return (
            <div key={action.id} style={{
              borderRadius: 'var(--r-card)', border: '1px solid var(--bd)',
              background: 'var(--surface)', padding: '12px 14px',
              boxShadow: 'var(--float-xs)',
            }}>
              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{
                  fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700,
                  color: sc.color, background: sc.bg, border: `1px solid ${sc.bd}`,
                  padding: '2px 9px', borderRadius: 'var(--r-pill)',
                }}>{sc.label}</span>
                <span style={{
                  fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 600,
                  color: 'var(--primary-dark)', background: 'var(--accent-5)',
                  border: '1px solid var(--primary-bd)', padding: '2px 9px',
                  borderRadius: 'var(--r-pill)', flex: 1, overflow: 'hidden',
                  textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{action.signalName}</span>
                <button onClick={() => removeAction(action.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-4)', fontSize: '13px', padding: '0 2px', flexShrink: 0 }}>✕</button>
              </div>

              {/* Action text */}
              <div style={{ fontFamily: 'var(--f-primary)', fontSize: '13px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4, marginBottom: '4px' }}>{action.text}</div>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '10px', color: 'var(--ink-4)', marginBottom: '10px' }}>Added {action.addedAt}</div>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '8px' }}>
                {action.status === 'open' && (
                  <button onClick={() => updateActionStatus(action.id, 'inprogress')} style={{
                    fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700,
                    padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                    color: '#fff', border: 'none',
                  }}>Mark In Progress →</button>
                )}
                {action.status === 'inprogress' && (
                  <button onClick={() => updateActionStatus(action.id, 'done')} style={{
                    fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700,
                    padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                    background: 'var(--normal)', color: '#fff', border: 'none',
                  }}>Mark Done ✓</button>
                )}
                {action.status === 'done' && (
                  <button onClick={() => updateActionStatus(action.id, 'open')} style={{
                    fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700,
                    padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                    background: 'var(--canvas)', color: 'var(--ink-3)', border: '1px solid var(--bd-2)',
                  }}>Reopen</button>
                )}
                {action.sigId && (
                  <button onClick={() => { onClose(); openPanel(action.sigId, 'what'); }} style={{
                    fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 600,
                    padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                    background: 'var(--canvas)', color: 'var(--ink-3)', border: '1px solid var(--bd-2)',
                  }}>View Signal</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        padding: '10px 16px', borderTop: '1px solid var(--bd)',
        fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--ink-4)',
        textAlign: 'center', lineHeight: 1.5, flexShrink: 0, background: 'var(--surface)',
      }}>
        Actions are added from the <strong style={{ color: 'var(--ink-3)' }}>Actions tab</strong> inside any signal panel. Click <strong style={{ color: 'var(--ink-3)' }}>+ Track</strong> next to any recommended action.
      </div>
    </div>
  );
}
