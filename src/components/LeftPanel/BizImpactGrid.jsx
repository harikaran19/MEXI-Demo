
import React from 'react';
import { BIZ_IMPACT_CARDS } from '../../data/mockData';

const THEME = {
  r: { topBar: '#C0300A', label: '#C0300A', val: '#C0300A', deltaBg: '#FFF0EE', deltaBd: '#FDB4A0', deltaColor: '#C0300A' },
  a: { topBar: '#A16207', label: '#92650A', val: '#92650A', deltaBg: '#FFF8E6', deltaBd: '#FDE68A', deltaColor: '#92650A' },
  p: { topBar: '#0D9488', label: '#0A6E64', val: '#0A6E64', deltaBg: '#E6FBF8', deltaBd: '#99E6DE', deltaColor: '#0A6E64' },
};

export default function BizImpactGrid({ openBrief, openBizCard }) {
  return (
    <div style={{ padding: '12px 14px 0', flexShrink: 0 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '7px', fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: 'var(--critical)', flexShrink: 0 }} />
          Business Impact
        </span>
        <div onClick={openBrief} style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, color: 'var(--primary-dark)', background: 'var(--accent-5)', border: '1.5px solid var(--primary-bd)', borderRadius: 'var(--r-pill)', padding: '3px 16px', cursor: 'pointer' }}>
          Brief
        </div>
      </div>

      {/* Cards — equal height via align-items stretch */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '14px', alignItems: 'stretch' }}>
        {BIZ_IMPACT_CARDS.map(card => {
          const t = THEME[card.color] || THEME.r;
          return (
            <div
              key={card.id}
              onClick={() => openBizCard(card.id)}
              style={{
                background: '#fff',
                border: '1px solid #E4ECEC',
                borderRadius: '14px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'box-shadow .15s, transform .15s',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
            >
              {/* Top colour bar */}
              <div style={{ height: '4px', background: t.topBar, flexShrink: 0 }} />

              {/* Body — centered */}
              <div style={{
                padding: '12px 12px 12px',
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                gap: '8px',
                alignItems: 'center',
              }}>

                {/* Label */}
                <div style={{
                  fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700,
                  letterSpacing: '.06em', textTransform: 'uppercase',
                  color: t.label, lineHeight: 1.2,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  textAlign: 'center',
                }}>
                  {card.shortLabel || card.label}
                </div>

                {/* Value */}
                <div style={{
                  fontFamily: 'var(--f-primary)', fontSize: '26px', fontWeight: 700,
                  color: t.val, lineHeight: 1, letterSpacing: '-.02em',
                  textAlign: 'center',
                }}>
                  {card.value}
                </div>

                {/* Delta pill */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center',
                  padding: '4px 10px', borderRadius: '100px',
                  background: t.deltaBg, border: `1.5px solid ${t.deltaBd}`,
                  color: t.deltaColor, fontFamily: 'var(--f-body)',
                  fontSize: '10px', fontWeight: 600,
                }}>
                  {card.delta}
                </div>

                {/* Signals badge — pushed to bottom */}
                <div style={{ marginTop: 'auto' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center',
                    padding: '4px 10px', borderRadius: '8px',
                    background: '#EEF3F3',
                    fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700,
                    letterSpacing: '.07em', textTransform: 'uppercase',
                    color: 'var(--ink-3)',
                  }}>
                    {card.breakdown.length} Signals
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
