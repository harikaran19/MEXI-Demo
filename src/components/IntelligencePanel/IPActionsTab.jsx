import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AssignModal from './AssignModal';

export default function IPActionsTab({ sig, currentPanelSig, showToast, followFromChat, setActiveTab }) {
  const { trackAction } = useApp();
  const [assignTarget, setAssignTarget] = useState(null);
  const [showCustom, setShowCustom] = useState(false);
  const [customText, setCustomText] = useState('');

  const handleTrack = (action) => {
    trackAction({ ...action, signalName: sig.name, sigId: currentPanelSig });
    showToast('Action tracked');
  };

  const handleAssignDone = ({ assignee, dueDate, note }) => {
    trackAction({ ...assignTarget, signalName: sig.name, sigId: currentPanelSig, assignee, dueDate, note });
    showToast(`Assigned to ${assignee}`);
    setAssignTarget(null);
  };

  const handleCustomTrack = () => {
    if (!customText.trim()) return;
    trackAction({ t: customText.trim(), s: 'Custom action', signalName: sig.name, sigId: currentPanelSig });
    showToast('Custom action tracked');
    setCustomText('');
    setShowCustom(false);
  };

  const handleCustomAssign = () => {
    if (!customText.trim()) return;
    setAssignTarget({ t: customText.trim(), s: 'Custom action' });
    setShowCustom(false);
    setCustomText('');
  };

  return (
    <>
      <div className="ip-section-lbl">Executive Actions</div>
      {sig.acts.map((a, i) => (
        <div key={i} className="action-item-ip">
          <div className="action-num-ip">{i + 1}</div>
          <div style={{ flex: 1 }}>
            <div className="action-text-ip">{a.t}</div>
            <div className="action-src-ip">{a.s}</div>
            <div className="action-btns-ip">
              <div className="aib assign" onClick={() => setAssignTarget(a)}>Assign ↗</div>
              <div className="aib agent" onClick={() => handleTrack(a)}>+ Track</div>
            </div>
          </div>
        </div>
      ))}

      {/* Add Custom Action */}
      {!showCustom ? (
        <div
          onClick={() => setShowCustom(true)}
          style={{ marginTop: '10px', padding: '14px 16px', borderRadius: 'var(--r-card)', border: '1.5px dashed var(--primary-bd)', background: 'var(--accent-5)', cursor: 'pointer', textAlign: 'center', transition: 'all .12s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-4)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--accent-5)'}
        >
          <div style={{ fontFamily: 'var(--f-primary)', fontSize: '13px', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '4px' }}>
            + Add Custom Action
          </div>
          <div style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--ink-4)', lineHeight: 1.5 }}>
            Create your own action if the recommendations don't cover what's needed
          </div>
        </div>
      ) : (
        <div style={{ marginTop: '10px', padding: '14px', borderRadius: 'var(--r-card)', background: 'var(--canvas)', border: '1px solid var(--bd-2)' }}>
          <div style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: '8px' }}>
            New Custom Action
          </div>
          <textarea
            autoFocus
            value={customText}
            onChange={e => setCustomText(e.target.value)}
            placeholder="Describe the action..."
            rows={3}
            style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1.5px solid var(--bd-3)', background: '#fff', fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink)', outline: 'none', resize: 'none', boxSizing: 'border-box', lineHeight: 1.5 }}
          />
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <button onClick={handleCustomAssign} disabled={!customText.trim()} style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 600, padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: customText.trim() ? 'pointer' : 'default', background: 'var(--canvas)', color: 'var(--ink-3)', border: '1.5px solid var(--bd-2)', opacity: customText.trim() ? 1 : 0.5 }}>Assign ↗</button>
            <button onClick={handleCustomTrack} disabled={!customText.trim()} style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: customText.trim() ? 'pointer' : 'default', background: customText.trim() ? 'var(--accent-5)' : 'var(--canvas)', color: 'var(--primary-dark)', border: '1.5px solid var(--primary-bd)', opacity: customText.trim() ? 1 : 0.5 }}>+ Track</button>
            <button onClick={() => { setShowCustom(false); setCustomText(''); }} style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 600, padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer', background: 'var(--canvas)', color: 'var(--ink-4)', border: '1.5px solid var(--bd-2)' }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ fontFamily: 'var(--f-mono)', fontSize: '8.5px', color: 'var(--ink-4)', textAlign: 'center', marginTop: '8px', lineHeight: 1.5 }}>
        Every action is grounded in source data · Edit or add your own
      </div>

      <div style={{ marginTop: '10px', display: 'flex', gap: '6px', paddingTop: '10px', borderTop: '1px solid var(--bd)' }}>
        <div onClick={() => followFromChat(currentPanelSig)} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '7px 10px', borderRadius: 'var(--r-pill)', background: 'var(--canvas)', border: '1.5px solid var(--bd-2)', fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 600, color: 'var(--ink-3)', cursor: 'pointer' }}>
          + Follow this signal
        </div>
        <div onClick={() => setActiveTab('ask')} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '7px 10px', borderRadius: 'var(--r-pill)', background: 'var(--accent-5)', border: '1.5px solid var(--primary-bd)', fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 600, color: 'var(--primary-dark)', cursor: 'pointer' }}>
          Ask MExI →
        </div>
      </div>

      {assignTarget && (
        <AssignModal
          action={assignTarget}
          signalName={sig.name}
          onClose={() => setAssignTarget(null)}
          onAssign={handleAssignDone}
        />
      )}
    </>
  );
}
