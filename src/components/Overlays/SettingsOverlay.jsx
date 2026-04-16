import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const INTEGRATIONS = [
  {
    id: 'teams',
    name: 'Microsoft Teams',
    desc: 'Get signal alerts and risk updates delivered directly to your Teams channels.',
    icon: (
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none">
        <rect width="24" height="24" rx="6" fill="#5059C9"/>
        <path d="M13.5 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="#fff"/>
        <path d="M16 9h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1z" fill="#fff"/>
        <path d="M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" fill="#7B83EB"/>
        <path d="M10 11H7a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z" fill="#7B83EB"/>
      </svg>
    ),
  },
  {
    id: 'slack',
    name: 'Slack',
    desc: 'Push critical and warning signals to any Slack channel in real time.',
    icon: (
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none">
        <rect width="24" height="24" rx="6" fill="#4A154B"/>
        <path d="M8.5 14.5a1.5 1.5 0 0 1-3 0v-4a1.5 1.5 0 0 1 3 0v4z" fill="#E01E5A"/>
        <path d="M14.5 8.5a1.5 1.5 0 0 1 0-3h4a1.5 1.5 0 0 1 0 3h-4z" fill="#36C5F0"/>
        <path d="M15.5 14.5a1.5 1.5 0 0 1 3 0v4a1.5 1.5 0 0 1-3 0v-4z" fill="#2EB67D"/>
        <path d="M9.5 15.5a1.5 1.5 0 0 1 0 3H5.5a1.5 1.5 0 0 1 0-3h4z" fill="#ECB22E"/>
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    desc: 'Receive instant alert messages on your registered mobile number.',
    icon: (
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none">
        <rect width="24" height="24" rx="6" fill="#25D366"/>
        <path d="M12 4a8 8 0 0 0-6.93 12L4 20l4.1-1.07A8 8 0 1 0 12 4z" fill="#fff"/>
        <path d="M9.5 8.5c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4 0 1.3-.5 1.5-1s.2-1 .1-1c-.1-.1-.3-.2-.6-.3-.3-.2-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.1-.2.1-.4 0-.2-.1-.9-.3-1.7-1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.3-.4c.1-.1.1-.2.2-.4 0-.1 0-.3-.1-.4l-.7-1.7z" fill="#25D366"/>
      </svg>
    ),
  },
  {
    id: 'email',
    name: 'Email',
    desc: 'Send daily digests and critical alert summaries straight to your inbox.',
    icon: (
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none">
        <rect width="24" height="24" rx="6" fill="#0D9488"/>
        <path d="M4 8l8 5 8-5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="4" y="7" width="16" height="11" rx="1.5" stroke="#fff" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

const TABS = ['Alerts', 'Integrations'];

export function SettingsOverlay({ isOpen, onClose, showToast }) {
  const [tab, setTab] = useState('Alerts');
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);
  const { integrations, toggleIntegration } = useApp();

  if (!isOpen) return null;

  const handleSave = () => { showToast('Preferences saved'); onClose(); };

  const toggleConnect = (id) => {
    toggleIntegration(id);
    showToast(!integrations[id] ? `${id} connected` : `${id} disconnected`);
  };

  return (
    <div className="settings-overlay open" onClick={onClose}>
      <div className="settings-card pref-card" style={{ maxWidth: '480px' }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="settings-hdr pref-hdr">
          <div className="settings-title">Settings</div>
          <div className="settings-close" onClick={onClose}>✕</div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--bd)', flexShrink: 0 }}>
          {TABS.map(t => (
            <div
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '10px 20px',
                fontFamily: 'var(--f-body)', fontSize: '13px', fontWeight: 600,
                cursor: 'pointer',
                color: tab === t ? 'var(--primary)' : 'var(--ink-4)',
                borderBottom: tab === t ? '2px solid var(--primary)' : '2px solid transparent',
                marginBottom: '-1px', transition: 'all .12s',
              }}
            >{t}</div>
          ))}
        </div>

        {/* Body */}
        <div className="settings-body pref-body">

          {tab === 'Alerts' && (
            <div className="pref-section" style={{ borderBottom: 'none' }}>
              <div className="pref-sec-title">Alerts</div>
              <div className="pref-sec-helper">When and how should MExI notify you?</div>

              <div className="pref-field-label">Alert Types</div>
              <div className="pref-toggles">
                <div className="pref-toggle-row"><span className="pref-toggle-label">Financial Risks</span><div className="toggle on"></div></div>
                <div className="pref-toggle-row"><span className="pref-toggle-label">Operational Issues</span><div className="toggle on"></div></div>
                <div className="pref-toggle-row"><span className="pref-toggle-label">Quality Issues</span><div className="toggle"></div></div>
              </div>

              <div className="pref-field-label" style={{ marginTop: '14px' }}>Severity</div>
              <div className="pref-radios">
                <label className="pref-radio-row"><input type="radio" name="severity" value="critical" defaultChecked /><span>Critical Only</span></label>
                <label className="pref-radio-row"><input type="radio" name="severity" value="high" /><span>Critical + High</span></label>
              </div>

              <div className="pref-field-label" style={{ marginTop: '14px' }}>Delivery</div>
              <div className="pref-seg">
                <div className="pref-seg-opt active">Instant</div>
                <div className="pref-seg-opt">Daily Summary</div>
              </div>

              <div className="pref-field-label" style={{ marginTop: '14px' }}>Channel</div>
              <div className="pref-checks">
                <label className="pref-check-row"><input type="checkbox" defaultChecked /><span>Email</span></label>
                <label className="pref-check-row"><input type="checkbox" checked={whatsappEnabled} onChange={e => setWhatsappEnabled(e.target.checked)} /><span>WhatsApp</span></label>
              </div>
              {whatsappEnabled && <div className="pref-info-text">Messages will be sent to your registered mobile number</div>}
            </div>
          )}

          {tab === 'Integrations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '4px 0' }}>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', color: 'var(--ink-4)', marginBottom: '6px', lineHeight: 1.5, padding: '0 2px' }}>
                Connect MExI to your tools and stay on top of every signal—wherever your team works.
              </div>
              {INTEGRATIONS.map(intg => (
                <div key={intg.id} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '13px 16px', borderRadius: 'var(--r-card)',
                  background: 'var(--canvas)', border: '1px solid var(--bd)',
                }}>
                  {/* Icon container — fixed 40x40 */}
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    flexShrink: 0, overflow: 'hidden',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {React.cloneElement(intg.icon, { width: 40, height: 40 })}
                  </div>
                  {/* Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--f-primary)', fontSize: '14px', fontWeight: 700, color: 'var(--ink)', marginBottom: '2px' }}>{intg.name}</div>
                    <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', color: 'var(--ink-4)', lineHeight: 1.4 }}>{intg.desc}</div>
                  </div>
                  {/* Button */}
                  <button
                    onClick={() => toggleConnect(intg.id)}
                    style={{
                      fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 700,
                      padding: '7px 16px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                      flexShrink: 0, transition: 'all .12s', whiteSpace: 'nowrap',
                      ...(integrations[intg.id]
                        ? { background: 'var(--normal-bg)', color: 'var(--normal)', border: '1.5px solid var(--normal-bd)' }
                        : { background: 'var(--accent-5)', color: 'var(--primary-dark)', border: '1.5px solid var(--primary-bd)' }
                      ),
                    }}
                  >
                    {integrations[intg.id] ? '✓ Connected' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pref-footer">
          <div className="pref-cancel" onClick={onClose}>Cancel</div>
          <div className="pref-save" onClick={handleSave}>Save Settings</div>
        </div>
      </div>
    </div>
  );
}
