import React from 'react';

const METRICS = [
  { key: 'rev', subKey: 'revS', label: 'Revenue at Risk', color: '#C0300A' },
  { key: 'cap', subKey: 'capS', label: 'Capital Locked',  color: '#A16207' },
  { key: 'mar', subKey: 'marS', label: 'Margin Impact',   color: '#0A6E64' },
];

export default function IPImpactTab({ sig }) {
  const f = sig.fvla;
  return (
    <>
      <div className="ip-section-lbl">Financial Impact</div>
      <div style={{
        borderRadius: '14px',
        border: '1px solid var(--bd-2)',
        background: 'var(--surface)',
        overflow: 'hidden',
        boxShadow: 'var(--float-xs)',
      }}>
        {METRICS.map((m, i) => {
          const val = f[m.key];
          const sub = f[m.subKey];
          const hasValue = val && val !== '—';
          if (!hasValue) return null;
          const visibleMetrics = METRICS.filter(x => f[x.key] && f[x.key] !== '—');
          const visibleIndex = visibleMetrics.findIndex(x => x.key === m.key);
          return (
            <div key={m.key} style={{
              padding: '14px 16px',
              borderBottom: visibleIndex < visibleMetrics.length - 1 ? '1px solid var(--bd)' : 'none',
            }}>
              {/* Label */}
              <div style={{
                fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700,
                letterSpacing: '.08em', textTransform: 'uppercase',
                color: hasValue ? m.color : 'var(--ink-4)',
                marginBottom: '5px',
              }}>
                {m.label}
              </div>

              {/* Value */}
              <div style={{
                fontFamily: 'var(--f-primary)', fontSize: '22px', fontWeight: 700,
                color: m.color, lineHeight: 1, letterSpacing: '-.02em',
              }}>
                {val}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
