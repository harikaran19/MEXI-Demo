import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ExecBriefModal({ openPanel }) {
  const { showExecBrief, setShowExecBrief } = useApp();
  if (!showExecBrief) return null;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 800, background: 'rgba(6,46,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
      onClick={() => setShowExecBrief(false)}>
      <div style={{ width: '520px', borderRadius: '20px', background: '#fff', boxShadow: '0 24px 64px rgba(0,0,0,0.25)', overflow: 'hidden' }}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--bd)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--f-primary)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '3px' }}>Good morning, Alagan</div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--ink-4)' }}>{dateStr} · {timeStr}</div>
          </div>
          <button onClick={() => setShowExecBrief(false)} style={{ background: 'var(--canvas)', border: '1px solid var(--bd-2)', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontSize: '13px', color: 'var(--ink-4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>

        {/* Today's Top 3 Actions */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--bd)' }}>
          <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink-4)', marginBottom: '12px' }}>
            Today's Top 3 Actions
          </div>
          {[
            { n: 1, text: 'MD-level calls — Toshiba (323d), Rotzler (504d), Bull Machine (535d)', tag: '₹247L at risk', sig: 'D5.01' },
            { n: 2, text: 'Freeze new BTPL WO releases — 196 WOs at 8.8% completion', tag: '₹424L exposure', sig: 'P3.04' },
            { n: 3, text: 'Escalate 3 repeat-offender suppliers to MD level', tag: '₹180L supply risk', sig: 'S1.01' },
          ].map(a => (
            <div key={a.n}
              onClick={() => { setShowExecBrief(false); openPanel(a.sig, 'actions'); }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', cursor: 'pointer', borderRadius: '8px', padding: '4px', transition: 'background .12s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--canvas)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--accent-5)', border: '1px solid var(--primary-bd)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-mono)', fontSize: '9px', fontWeight: 700, color: 'var(--primary-dark)', flexShrink: 0, marginTop: '2px' }}>{a.n}</div>
              <div>
                <div style={{ fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink)', lineHeight: 1.5 }}>{a.text}</div>
                <div style={{ fontFamily: 'var(--f-body)', fontSize: '10px', color: 'var(--critical)', marginTop: '1px', fontWeight: 600 }}>{a.tag}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Risk Increased */}
        <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--bd)', background: '#FFF4F1' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '14px', flexShrink: 0 }}>⚡</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: '#C0300A', marginBottom: '4px' }}>Risk Increased</div>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', color: 'var(--ink-2)', lineHeight: 1.5, marginBottom: '8px' }}>Supplier V1001 confirmed further delay. Exposure ₹42L → ₹48L. 10 orders impacted (was 8).</div>
              <button onClick={() => { setShowExecBrief(false); openPanel('S1.01', 'what'); }} style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: 'var(--r-pill)', background: '#C0300A', color: '#fff', border: 'none', cursor: 'pointer' }}>View →</button>
            </div>
          </div>
        </div>

        {/* Escalation */}
        <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--bd)', background: '#FFFBEB' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '14px', flexShrink: 0 }}>⚠</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: '#A16207', marginBottom: '4px' }}>Escalation</div>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', color: 'var(--ink-2)', lineHeight: 1.5, marginBottom: '8px' }}>No update on "Expedite 8 orders" — assigned 2 days ago. ₹42.5L at risk.</div>
              <button onClick={() => { setShowExecBrief(false); openPanel('P3.04', 'actions'); }} style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: 'var(--r-pill)', background: '#A16207', color: '#fff', border: 'none', cursor: 'pointer' }}>Escalate?</button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '12px 24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--normal)', fontWeight: 600 }}>✓ ₹12L resolved</span>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--warn)', fontWeight: 600 }}>↑ 2 worsened</span>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--primary)', fontWeight: 600 }}>⚡ 1 new</span>
        </div>
      </div>
    </div>
  );
}
