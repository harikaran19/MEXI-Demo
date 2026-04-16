import React from 'react';

const KPIs = [
  { id: 'otif', sigId: 'KPI.OTIF', label: 'OTIF', val: '68%', target: '75%', delta: '-7 pts', deltaNote: '↓ 1 pt yesterday', color: '#C0300A', bg: '#FFF4F1', bd: '#FDB4A0', deltaBg: 'rgba(192,48,10,0.1)', deltaBd: '#FDB4A0' },
  { id: 'oee',  sigId: 'KPI.OEE',  label: 'OEE',  val: '65%', target: '75%', delta: '-10 pts', deltaNote: '— No change',      color: '#C0300A', bg: '#FFF4F1', bd: '#FDB4A0', deltaBg: 'rgba(192,48,10,0.1)', deltaBd: '#FDB4A0' },
  { id: 'wc',   sigId: 'KPI.WC',   label: 'Working Capital', val: '105d', target: '75d', delta: '+30 days', deltaNote: '↑ 3 days last week', color: '#A16207', bg: '#FFFBEB', bd: '#FDE68A', deltaBg: 'rgba(161,98,7,0.1)', deltaBd: '#FDE68A' },
];

export default function KPITargets({ openPanel }) {
  return (
    <div style={{ padding: '0 12px 12px', flexShrink: 0 }}>
      <div style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: '8px' }}>
        KPI Targets
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {KPIs.map(k => (
          <div key={k.id}
            onClick={() => openPanel(k.sigId, 'what')}
            style={{
              background: k.bg, border: `1px solid ${k.bd}`,
              borderRadius: 'var(--r-card)', padding: '10px 12px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              cursor: 'pointer', transition: 'box-shadow .15s',
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--float-sm)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
          >
            {/* Left: label + value + target */}
            <div>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: k.color, marginBottom: '3px' }}>
                {k.label}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontFamily: 'var(--f-primary)', fontSize: '20px', fontWeight: 700, color: k.color, lineHeight: 1 }}>{k.val}</span>
                <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--ink-4)' }}>— {k.target}</span>
              </div>
            </div>

            {/* Right: delta chip + note */}
            <div style={{ textAlign: 'right' }}>
              <span style={{
                fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700,
                padding: '3px 8px', borderRadius: 'var(--r-pill)',
                background: k.deltaBg, border: `1px solid ${k.deltaBd}`, color: k.color,
                display: 'inline-block', marginBottom: '3px',
              }}>{k.delta}</span>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', color: 'var(--ink-4)' }}>{k.deltaNote}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
