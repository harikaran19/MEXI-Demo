import React from 'react';
import { BIZ_IMPACT_CARDS } from '../../data/mockData';

export default function BizImpactDrawer({ cardId, SIGNALS, onClose, openPanel }) {
  const card = BIZ_IMPACT_CARDS.find(c => c.id === cardId);
  if (!card) return null;

  const colorMap = {
    r: { accent: 'var(--critical)', bg: 'var(--critical-bg)', bd: 'var(--critical-bd)' },
    a: { accent: 'var(--warn)', bg: 'var(--warn-bg)', bd: 'var(--warn-bd)' },
    g: { accent: 'var(--normal)', bg: 'var(--normal-bg)', bd: 'var(--normal-bd)' },
  };

  const headerColor = colorMap[card.color] || colorMap['r'];

  return (
    <div className="intel-panel" id="intel-panel" style={{ borderLeft: '1px solid var(--bd-2)' }}>
      {/* HEADER */}
      <div className="bid-header" style={{ borderTop: `3px solid ${headerColor.accent}`, flexShrink: 0 }}>
        <div className="bid-header-top">
          <div>
            <div className="bid-eyebrow">BUSINESS IMPACT ANALYSIS</div>
            <div className="bid-title">{card.label}</div>
          </div>
          <button className="bid-close" onClick={onClose}>✕</button>
        </div>
        <div className="bid-kpi-strip">
          <div className="bid-kpi-main">
            <span className="bid-kpi-val" style={{ color: headerColor.accent }}>{card.value}</span>
            <span className="bid-kpi-delta" style={{ color: headerColor.accent, background: headerColor.bg, border: `1px solid ${headerColor.bd}` }}>
              {card.delta}
            </span>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="bid-body" style={{ flex: 1, overflowY: 'auto' }}>
        <div className="bid-body-top-row">
          <div className="bid-section-label">Signal Breakdown</div>
          <div className="bid-status-count">{card.breakdown.length} Signals</div>
        </div>

        <div className="bid-signal-list">
          {card.breakdown.map((b, idx) => {
            const sig = SIGNALS[b.sigId];
            const sc = colorMap[b.sev] || colorMap['a'];
            return (
              <div
                key={b.sigId}
                className="bid-sig-row"
                style={{ cursor: 'pointer' }}
                onClick={() => openPanel(b.sigId, 'what', card.id)}
              >
                <div className="bid-sig-left">
                  <div className="bid-sig-rank" style={{ background: sc.bg, color: sc.accent, borderColor: sc.bd }}>
                    #{idx + 1}
                  </div>
                  <div className="bid-sig-info">
                    <div className="bid-sig-name">{sig?.name || b.sigId}</div>
                    <div className="bid-sig-desc">{b.label}</div>
                  </div>
                </div>
                <div className="bid-sig-right">
                  <div className="bid-sig-contrib" style={{ color: sc.accent }}>{b.contribution}</div>
                  <div className="bid-sig-bar-wrap">
                    <div className="bid-sig-bar" style={{ width: `${b.pct}%`, background: sc.accent }} />
                  </div>
                  <div className="bid-sig-pct">{b.pct}%</div>
                  <div className="bid-sig-chevron" style={{ color: 'var(--primary)', fontSize: '14px' }}>›</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
