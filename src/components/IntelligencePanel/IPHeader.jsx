import React from 'react';
import { BIZ_IMPACT_CARDS } from '../../data/mockData';

const FUNC_LABELS = {
  func_production: 'Production', func_supply: 'Supply', func_vendor: 'Vendor',
  func_demand: 'Demand', func_inventory: 'Inventory', func_quality: 'Quality', func_maintenance: 'Maintenance',
};

// Extract just the numeric/symbol part — e.g. "₹5L/day penalty" → "₹5L/day", "8–15% premium" → "8–15%"
function shortVal(val) {
  if (!val || val === '—') return '—';
  // Take everything up to the first space after a number/symbol pattern
  const match = val.match(/^[₹\d%\-–+\.]+[LKCrpd\/\-–%]*/);
  if (match) return match[0];
  // fallback: first word
  return val.split(' ')[0];
}

export default function IPHeader({ sig, currentPanelSig, badgeCls, badgeLabel, formatId, togglePanelMode, closePanel, activeTab, setActiveTab, headerFlash, originBizCard, onBackToBiz, originFuncCard, onBackToFunc, originAllSignals, onBackToAllSignals }) {
  const originCard = BIZ_IMPACT_CARDS.find(c => c.id === originBizCard);
  const funcLabel = originFuncCard ? FUNC_LABELS[originFuncCard] : null;

  const backLabel = originAllSignals ? 'All Signals' : originCard ? originCard.label : funcLabel;
  const onBack = originAllSignals ? onBackToAllSignals : originCard ? () => onBackToBiz(originCard.id) : funcLabel ? () => onBackToFunc(originFuncCard) : null;

  // Extract just the first token (number+unit) from a value string
  const shortVal = (v) => (!v || v === '—') ? '—' : v.split(/[\s/]/)[0];

  return (
    <div className={`ip-hdr ${headerFlash ? 'ip-hdr-flash' : ''}`}>
      <div className="ip-hdr-top">
        <div className="ip-hdr-left">
          {onBack && (
            <div className="ip-breadcrumb-icon" onClick={onBack} title={`Back to ${backLabel}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </div>
          )}
        </div>
        <div className="ip-hdr-actions">
          <div className="ip-close-btn" onClick={closePanel} title="Close">✕</div>
        </div>
      </div>

      <div className="ip-hdr-content">
        <div className="ip-sig-name">{sig.name}</div>
        <div className="ip-badge-row">
          <span className={`ip-badge ${badgeCls}`}>{badgeLabel}</span>
          <span className="ip-badge p">{sig.proc.split('·')[0].trim()}</span>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: 'var(--r-pill)', background: '#FFF4F1', border: '1px solid #FDB4A0', color: '#C0300A' }}>RR : {shortVal(sig.fvla?.rev)}</span>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: 'var(--r-pill)', background: '#FFFBEB', border: '1px solid #FDE68A', color: '#92650A' }}>CL : {shortVal(sig.fvla?.cap)}</span>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: 'var(--r-pill)', background: '#F0FDFB', border: '1px solid #99E6DE', color: '#0A6E64' }}>MI : {shortVal(sig.fvla?.mar)}</span>
        </div>
      </div>
      <div className="ip-tabs">
        {['what', 'why', 'impact', 'actions', 'ask'].map(tab => (
          <div key={tab} className={`ip-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </div>
        ))}
      </div>
    </div>
  );
}
