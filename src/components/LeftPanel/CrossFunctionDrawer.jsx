import React from 'react';

const FUNC_DATA = {
  func_production: {
    label: 'Production', value: '43.4%', delta: '↓ 6.2%', color: 'r', stat: '6 alerts · ₹424L',
    summaryNote: 'Fleet efficiency at 43.4% — 344 of 372 WOs incomplete. Setup time consuming 53.6% of all non-productive time.',
    topAction: 'Freeze new BTPL WO releases. Priority sequence: cross-ref WOs vs overdue SO lines by value × delay days.',
    breakdown: [
      { sigId: 'P3.04', contribution: '₹424L', pct: 55, label: 'Production WO backlog risk', sev: 'r' },
      { sigId: 'P3.01', contribution: '₹77L', pct: 17, label: 'Fleet avg 43.4% — 22 of 24 machines below 60%', sev: 'r' },
      { sigId: 'S1.01', contribution: '₹180L', pct: 12, label: 'Supplier delays starving production input', sev: 'r' },
      { sigId: 'M7.19', contribution: 'Unprotected', pct: 8, label: '3 machines no warranty — breakdown risk on production path', sev: 'r' },
      { sigId: 'P3.03', contribution: '₹18K/day', pct: 5, label: '194K min No-Operator downtime', sev: 'a' },
      { sigId: 'P3.13', contribution: '2,168 hrs', pct: 3, label: '53.6% of all non-productive time', sev: 'a' },
    ],
  },
  func_supply: {
    label: 'Supply', value: '71%', delta: '↓ 4%', color: 'r', stat: '9 alerts · ₹180L',
    summaryNote: '3 repeat-offender vendors missing delivery dates for 3+ consecutive periods. No escalation triggered.',
    topAction: 'MD-level review of 3 repeat-offender vendors. Issue 30-day Performance Improvement Notice.',
    breakdown: [
      { sigId: 'S1.01', contribution: '₹180L', pct: 62, label: '3 repeat offenders · 9 critical alerts', sev: 'r' },
      { sigId: 'S1.04', contribution: '₹42L', pct: 24, label: 'No escalation triggered for 3–4 periods', sev: 'r' },
      { sigId: 'S1.16', contribution: '8–15% premium', pct: 14, label: '8 of 12 vendors below 75% reliability', sev: 'a' },
    ],
  },
  func_vendor: {
    label: 'Vendor', value: '8 ops', delta: '↑ 2 ops', color: 'a', stat: '3 alerts · ₹42L',
    summaryNote: '8 subcontracting operations have only one qualified vendor. MP Tech is single-source for 2 critical ops simultaneously.',
    topAction: 'Qualify alternate vendor for Turning-2 and Stress Relieving within 60 days.',
    breakdown: [
      { sigId: 'V2.07', contribution: '16,380 pcs', pct: 68, label: 'MP Tech sole vendor for 2 critical ops', sev: 'a' },
      { sigId: 'S1.04', contribution: '₹42L', pct: 32, label: 'No alternate sourcing in place', sev: 'r' },
    ],
  },
  func_demand: {
    label: 'Demand', value: '58.3%', delta: '↓ 4.1%', color: 'r', stat: '58% OTD',
    summaryNote: 'OTD at 58.3% against IATF target of 95%. 170 orders past committed delivery date. Penalty clauses active.',
    topAction: 'MD-level calls for Toshiba, Rotzler, Bull Machine this week. Freeze new order commitments.',
    breakdown: [
      { sigId: 'D5.01', contribution: '₹247L', pct: 60, label: 'OTD Collapse — overdue order value', sev: 'r' },
      { sigId: 'D5.08', contribution: '₹843L', pct: 28, label: '70.6% of total order book in one customer', sev: 'r' },
      { sigId: 'P3.04', contribution: '↓ 2.4%', pct: 12, label: 'WO completion failure reducing throughput', sev: 'a' },
    ],
  },
  func_inventory: {
    label: 'Inventory', value: '₹28L', delta: '↑ ₹6L', color: 'a', stat: '2 alerts · ₹28L',
    summaryNote: 'Excess raw material and stalled WIP locking capital. ₹38L in WIP recovering at <10% per period.',
    topAction: 'SMED audit on VTL-06/HMC-02 to release ₹38L trapped WIP this weekend.',
    breakdown: [
      { sigId: 'P3.01', contribution: '₹38L', pct: 55, label: 'Stalled WIP on floor — recovering <10%/period', sev: 'r' },
      { sigId: 'P3.03', contribution: '₹6L', pct: 45, label: 'Excess stock above safety level', sev: 'a' },
    ],
  },
  func_quality: {
    label: 'Quality', value: 'No data', delta: '—', color: 'g', stat: 'No data yet',
    summaryNote: 'Quality module active but no signal data recorded yet for this period.',
    topAction: 'Configure quality signal thresholds and connect to production data sources.',
    breakdown: [],
  },
  func_maintenance: {
    label: 'Maintenance', value: '20 PM due', delta: '↑ 5', color: 'r', stat: '20 PM due',
    summaryNote: '3 machines operating without warranty since December 2025. 85% PM compliance — 15% of scheduled maintenance not actioned.',
    topAction: 'Contact OEM for VTL-14, VTL-15, HMC-02 AMC renewal this week. HMC-02 first priority.',
    breakdown: [
      { sigId: 'M7.19', contribution: 'Full repair cost', pct: 55, label: 'VTL-14, VTL-15, HMC-02 unprotected 99–103 days', sev: 'r' },
      { sigId: 'M7.09', contribution: '₹8L', pct: 30, label: '14,793 min downtime · PM overdue', sev: 'a' },
      { sigId: 'P3.01', contribution: '4,042 hrs', pct: 15, label: 'Non-productive time from maintenance gaps', sev: 'a' },
    ],
  },
};

const colorMap = {
  r: { accent: 'var(--critical)', bg: 'var(--critical-bg)', bd: 'var(--critical-bd)', label: 'Critical' },
  a: { accent: 'var(--warn)', bg: 'var(--warn-bg)', bd: 'var(--warn-bd)', label: 'Warning' },
  g: { accent: 'var(--normal)', bg: 'var(--normal-bg)', bd: 'var(--normal-bd)', label: 'Normal' },
};

export default function CrossFunctionDrawer({ funcId, SIGNALS, onClose, openPanel }) {
  const data = FUNC_DATA[funcId];
  if (!data) return null;

  const hc = colorMap[data.color] || colorMap['r'];
  const alertCount = data.breakdown.length;
  const critCount = data.breakdown.filter(b => b.sev === 'r').length;

  // Business impact cards — computed from breakdown contributions
  const bizContributions = {
    func_production: { rev: '₹424L', cap: '₹77L', mar: '₹18K/day' },
    func_supply:     { rev: '₹180L', cap: '—',    mar: '8–15% premium' },
    func_vendor:     { rev: '16,380 pcs', cap: '₹42L', mar: '—' },
    func_demand:     { rev: '₹247L', cap: '—',    mar: 'IATF penalty' },
    func_inventory:  { rev: '—',     cap: '₹38L', mar: '—' },
    func_quality:    { rev: '—',     cap: '—',    mar: '—' },
    func_maintenance:{ rev: '—',     cap: '₹8L',  mar: '—' },
  };
  const contrib = bizContributions[funcId] || {};

  const BIZ_CARDS = [
    { label: 'Revenue at Risk', val: contrib.rev || '—', color: '#C0300A', bg: '#FFF4F1', bd: '#FDB4A0' },
    { label: 'Capital Locked',  val: contrib.cap || '—', color: '#92650A', bg: '#FFFBEB', bd: '#FDE68A' },
    { label: 'Margin Impact',   val: contrib.mar || '—', color: '#0A6E64', bg: '#F0FDFB', bd: '#99E6DE' },
  ].filter(c => c.val !== '—');

  return (
    <div className="intel-panel" id="intel-panel" style={{ borderLeft: '1px solid var(--bd-2)' }}>
      {/* HEADER */}
      <div className="bid-header" style={{ borderTop: `3px solid ${hc.accent}`, flexShrink: 0 }}>
        <div className="bid-header-top">
          <div>
            <div className="bid-eyebrow">CROSS-FUNCTION HEALTH</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="bid-title">{data.label}</div>
              <span style={{
                fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700,
                padding: '3px 10px', borderRadius: 'var(--r-pill)',
                background: hc.bg, border: `1.5px solid ${hc.bd}`, color: hc.accent,
                whiteSpace: 'nowrap',
              }}>
                {critCount} alerts
              </span>
            </div>
          </div>
          <button className="bid-close" onClick={onClose}>✕</button>
        </div>

        {/* Business Impact Contributions */}
        {BIZ_CARDS.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${BIZ_CARDS.length}, 1fr)`, gap: '8px', marginTop: '12px' }}>
            {BIZ_CARDS.map((c, i) => (
              <div key={i} style={{ background: '#fff', border: `1px solid ${c.bd}`, borderRadius: '10px', padding: '10px 10px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                <div style={{ fontFamily: 'var(--f-body)', fontSize: '8px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: c.color, textAlign: 'center', whiteSpace: 'nowrap' }}>{c.label}</div>
                <div style={{ fontFamily: 'var(--f-primary)', fontSize: '18px', fontWeight: 700, color: c.color, lineHeight: 1 }}>{c.val}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BODY */}
      <div className="bid-body" style={{ flex: 1, overflowY: 'auto' }}>
        {data.breakdown.length > 0 ? (
          <>
            <div className="bid-body-top-row">
              <div className="bid-section-label">Risk Drivers</div>
              <div className="bid-status-count">{data.breakdown.length} Signals</div>
            </div>

            <div className="bid-signal-list">
              {data.breakdown.map((b, idx) => {
                const sig = SIGNALS?.[b.sigId];
                const sc = colorMap[b.sev] || colorMap['a'];

                return (
                  <div
                    key={b.sigId}
                    className="bid-sig-row"
                    style={{ cursor: 'pointer' }}
                    onClick={() => openPanel(b.sigId, 'what')}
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
          </>
        ) : (
          <div style={{ padding: '28px', textAlign: 'center', fontFamily: 'var(--f-body)', color: 'var(--ink-4)', fontSize: '13px' }}>
            No signal data available yet.
          </div>
        )}

        {/* Summary note and top action removed */}
      </div>
    </div>
  );
}
