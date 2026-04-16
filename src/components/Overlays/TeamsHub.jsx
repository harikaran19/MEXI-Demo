import React, { useState, useRef, useEffect } from 'react';

const CHANNELS = ['executive-alerts', 'production', 'supply-chain', 'daily-brief'];

const CHANNEL_META = {
  'executive-alerts': { desc: 'Critical signals only' },
  'production':       { desc: 'Production floor updates' },
  'supply-chain':     { desc: 'Supplier & logistics alerts' },
  'daily-brief':      { desc: 'Morning summary · Auto-generated' },
};

const CHANNEL_MESSAGES = {
  'executive-alerts': [
    { id: 1, type: 'bot', time: '08:14', card: { severity: 'Critical', title: 'On-Time Delivery Collapse', metrics: [{ val: '58.3%', label: 'OTD Rate', color: '#C0300A' }, { val: '170', label: 'Overdue Orders', color: '#C0300A' }, { val: '₹924L', label: 'Revenue at Risk', color: '#C0300A' }], rec: 'Freeze new order commitments. Priority: Sakthi Auto (6,390 units, 0% delivery).', sigId: 'D5.01' } },
    { id: 2, type: 'user', time: '08:17', name: 'Alagan S.', initials: 'AS', text: 'Assigned to Karthik — review Sakthi Auto backlog by EOD.' },
    { id: 3, type: 'bot', time: '08:17', action: { title: 'Action assigned · Tracker updated', assignee: 'Karthik R. — Plant Head', task: 'Review Sakthi Auto delivery backlog', due: 'Due Today' } },
    { id: 4, type: 'user', time: '08:21', name: 'Alagan S.', initials: 'AS', text: '@MExI what is our biggest supply risk right now?' },
    { id: 5, type: 'bot', time: '08:21', ask: 'Supplier OTD Failure — 3 vendors missed delivery 3+ periods. ₹180L at risk. Recommend MD-level review with 30-day performance improvement notices.' },
  ],
  'production': [
    { id: 1, type: 'bot', time: '07:00', card: { severity: 'Critical', title: 'Production Order Completion at 7.5%', metrics: [{ val: '7.5%', label: 'WO Completion', color: '#C0300A' }, { val: '344', label: 'Open WOs', color: '#C0300A' }, { val: '₹424L', label: 'At Risk', color: '#C0300A' }], rec: 'Freeze new BTPL WO releases. Cross-reference open WOs against 170 overdue SOs.', sigId: 'P3.04' } },
    { id: 2, type: 'user', time: '07:15', name: 'Priya R.', initials: 'PR', text: 'Machine shop team briefed. Prioritising BTPL WOs from today.' },
    { id: 3, type: 'bot', time: '07:30', ask: 'Fleet efficiency at 43.4%. Setting time consuming 130,075 minutes — 53.6% of all non-productive time. SMED programme recommended for top 5 machine-operation combos.' },
    { id: 4, type: 'user', time: '08:00', name: 'Priya R.', initials: 'PR', text: '@MExI which machines have the worst efficiency?' },
    { id: 5, type: 'bot', time: '08:00', ask: 'HMC01 at 35.6%, HMC02 at 35.9%, VTL06 at 44.9%. Both HMCs are also operating without warranty cover since December 2025.' },
  ],
  'supply-chain': [
    { id: 1, type: 'bot', time: '06:45', card: { severity: 'Critical', title: 'Supplier OTD Failure — 3 Vendors', metrics: [{ val: '71%', label: 'Supplier OTD', color: '#C0300A' }, { val: '9', label: 'Critical Alerts', color: '#C0300A' }, { val: '₹180L', label: 'Supply Risk', color: '#C0300A' }], rec: 'MD-level review of 3 repeat-offender vendors. Issue 30-day Performance Improvement Notice.', sigId: 'S1.01' } },
    { id: 2, type: 'user', time: '07:10', name: 'Alagan S.', initials: 'AS', text: 'Vendor A (Castings) has missed 4 consecutive periods. Escalating to MD today.' },
    { id: 3, type: 'bot', time: '07:10', action: { title: 'Action assigned · Tracker updated', assignee: 'Suresh V. — Supply Chain', task: 'Issue PIP to Vendor A, B, C', due: 'Due Tomorrow' } },
    { id: 4, type: 'user', time: '07:45', name: 'Suresh V.', initials: 'SV', text: '@MExI what is the alternate vendor status for castings?' },
    { id: 5, type: 'bot', time: '07:45', ask: 'No qualified alternate vendor for Castings currently. Vendor A is sole source. Recommend initiating 60-day alternate qualification immediately.' },
  ],
  'daily-brief': [
    { id: 1, type: 'bot', time: '06:00', ask: '📋 Good morning. Here is your MExI Daily Brief for today.\n\n🔴 7 Critical signals active — ₹924L revenue at risk.\n🟡 5 Warning signals — ₹180L supply exposure.\n✅ 2 Normal signals — order pipeline healthy.\n\nTop priority: OTD at 58.3% vs 95% IATF target. Sakthi Auto (6,390 units) needs immediate attention.' },
    { id: 2, type: 'bot', time: '06:01', ask: 'Production: 344 of 372 WOs incomplete. Fleet efficiency 43.4%. Setup time consuming 53.6% of non-productive hours.\n\nSupply: 3 vendors on repeat default. No escalation triggered yet.\n\nMaintenance: HMC-02, VTL-14, VTL-15 operating without warranty cover.' },
    { id: 3, type: 'user', time: '08:30', name: 'Alagan S.', initials: 'AS', text: 'Thanks MExI. Scheduling MD review at 10am for OTD and supplier issues.' },
    { id: 4, type: 'bot', time: '08:30', ask: 'Noted. I will prepare a signal summary for the 10am review. Key signals to cover: D5.01 (OTD), S1.01 (Supplier OTD), P3.04 (WO Completion), M7.19 (Warranty Lapse).' },
  ],
};

export default function TeamsHub({ isOpen, onClose, openPanel }) {
  const [activeChannel, setActiveChannel] = useState('executive-alerts');
  const [extraMessages, setExtraMessages] = useState({});
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  const currentMessages = [...(CHANNEL_MESSAGES[activeChannel] || []), ...(extraMessages[activeChannel] || [])];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChannel, extraMessages]);

  if (!isOpen) return null;

  const sendMessage = () => {
    if (!input.trim()) return;
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const userMsg = { id: Date.now(), type: 'user', time, name: 'Alagan S.', initials: 'AS', text: input.trim() };
    const botReply = { id: Date.now() + 1, type: 'bot', time, ask: 'MExI is processing your query. Connect to live data for real-time responses.' };
    setExtraMessages(prev => ({ ...prev, [activeChannel]: [...(prev[activeChannel] || []), userMsg, botReply] }));
    setInput('');
  };

  const renderMessage = (msg) => (
    <div key={msg.id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
      <div style={{ width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0, background: msg.type === 'bot' ? '#0D9488' : '#3D4B8A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-primary)', fontSize: '12px', fontWeight: 700, color: '#fff' }}>
        {msg.type === 'bot' ? 'M' : msg.initials}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>{msg.type === 'bot' ? 'MExI Bot' : msg.name}</span>
          {msg.type === 'bot' && <span style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700, padding: '1px 6px', borderRadius: '4px', background: '#E8EEEE', color: '#666' }}>Bot</span>}
          <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: '#aaa' }}>{msg.time}</span>
        </div>

        {msg.card && (
          <div style={{ border: '1px solid #E8EEEE', borderRadius: '10px', overflow: 'hidden', maxWidth: '480px' }}>
            <div style={{ background: '#C0300A', padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, color: '#fff' }}>MExI · Critical Signal</span>
              <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '100px', background: 'rgba(255,255,255,0.2)', color: '#fff' }}>Critical</span>
            </div>
            <div style={{ padding: '12px' }}>
              <div style={{ fontFamily: 'var(--f-primary)', fontSize: '15px', fontWeight: 700, color: '#1a1a2e', marginBottom: '10px' }}>{msg.card.title}</div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                {msg.card.metrics.map((m, i) => (
                  <div key={i} style={{ flex: 1, padding: '8px', background: '#F9F9F9', borderRadius: '8px', border: '1px solid #eee' }}>
                    <div style={{ fontFamily: 'var(--f-primary)', fontSize: '16px', fontWeight: 700, color: m.color }}>{m.val}</div>
                    <div style={{ fontFamily: 'var(--f-body)', fontSize: '10px', color: '#888', marginTop: '2px' }}>{m.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '8px 10px', background: '#FFF4F1', border: '1px solid #FDB4A0', borderRadius: '8px', fontFamily: 'var(--f-body)', fontSize: '12px', color: '#C0300A', marginBottom: '10px', lineHeight: 1.5 }}>{msg.card.rec}</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => { onClose(); openPanel(msg.card.sigId, 'what'); }} style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 700, padding: '7px 14px', borderRadius: '8px', background: '#2D2D42', color: '#fff', border: 'none', cursor: 'pointer' }}>View in Dashboard</button>
                <button style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600, padding: '7px 14px', borderRadius: '8px', background: '#fff', color: '#333', border: '1px solid #ddd', cursor: 'pointer' }}>Share to Team</button>
              </div>
            </div>
          </div>
        )}

        {msg.action && (
          <div style={{ border: '1px solid #E8EEEE', borderRadius: '10px', overflow: 'hidden', maxWidth: '480px' }}>
            <div style={{ background: '#0A7A50', padding: '8px 12px' }}>
              <span style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, color: '#fff' }}>{msg.action.title}</span>
            </div>
            <div style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#3D4B8A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-primary)', fontSize: '11px', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                {msg.action.assignee.split(' ').map(w => w[0]).slice(0, 2).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--f-body)', fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>{msg.action.assignee}</div>
                <div style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: '#888' }}>{msg.action.task}</div>
              </div>
              <span style={{ fontFamily: 'var(--f-body)', fontSize: '10px', fontWeight: 700, padding: '3px 10px', borderRadius: '100px', background: '#FFF8E6', color: '#A16207', border: '1px solid #FDE68A' }}>{msg.action.due}</span>
            </div>
          </div>
        )}

        {msg.ask && (
          <div style={{ maxWidth: '480px', padding: '10px 12px', background: '#F4F8F8', border: '1px solid #E8EEEE', borderRadius: '10px' }}>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#0D9488', marginBottom: '5px' }}>MExI · Ask Response</div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '13px', color: '#333', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{msg.ask}</div>
          </div>
        )}

        {msg.text && (
          <div style={{ fontFamily: 'var(--f-body)', fontSize: '13px', color: '#333', padding: '8px 12px', background: '#F9F9F9', borderRadius: '8px', maxWidth: '480px', lineHeight: 1.5 }}>{msg.text}</div>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 600, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'stretch', justifyContent: 'flex-end' }} onClick={onClose}>
      <div style={{ width: '780px', height: '100%', display: 'flex', boxShadow: '-8px 0 32px rgba(0,0,0,0.2)', animation: 'slideIn .25s ease' }} onClick={e => e.stopPropagation()}>

        {/* Sidebar */}
        <div style={{ width: '220px', background: '#2D2D42', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div style={{ padding: '16px 16px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--f-primary)', fontSize: '15px', fontWeight: 700, color: '#fff' }}>Teams Hub</span>
            <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '24px', height: '24px', color: '#fff', cursor: 'pointer', fontSize: '12px' }}>✕</button>
          </div>
          <div style={{ padding: '0 12px', marginBottom: '8px' }}>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '6px', paddingLeft: '4px' }}>Channels</div>
            {CHANNELS.map(ch => (
              <div key={ch} onClick={() => setActiveChannel(ch)} style={{ padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', background: activeChannel === ch ? 'rgba(255,255,255,0.12)' : 'transparent', fontFamily: 'var(--f-body)', fontSize: '13px', fontWeight: activeChannel === ch ? 600 : 400, color: activeChannel === ch ? '#fff' : 'rgba(255,255,255,0.65)', marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ opacity: 0.5 }}>#</span> {ch}
              </div>
            ))}
          </div>
          <div style={{ padding: '0 12px', marginTop: '8px' }}>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '9px', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '6px', paddingLeft: '4px' }}>Direct</div>
            {[{ name: 'MExI Bot', color: '#0D9488' }, { name: 'Plant Head', color: '#22c55e' }].map(u => (
              <div key={u.name} style={{ padding: '6px 10px', borderRadius: '6px', fontFamily: 'var(--f-body)', fontSize: '13px', color: 'rgba(255,255,255,0.65)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: u.color, flexShrink: 0 }} />
                {u.name}
              </div>
            ))}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid #E8EEEE', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <div>
              <div style={{ fontFamily: 'var(--f-primary)', fontSize: '15px', fontWeight: 700, color: '#1a1a2e' }}>#{activeChannel}</div>
              <div style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: '#888' }}>{CHANNEL_META[activeChannel]?.desc}</div>
            </div>
            <button style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600, padding: '6px 14px', borderRadius: '8px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer', color: '#333' }}>Share Signal</button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {currentMessages.map(renderMessage)}
            <div ref={bottomRef} />
          </div>

          <div style={{ padding: '10px 16px', borderTop: '1px solid #E8EEEE', display: 'flex', gap: '8px', flexShrink: 0 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder={`Message #${activeChannel} or @MExI...`} style={{ flex: 1, padding: '9px 14px', borderRadius: '8px', border: '1px solid #E8EEEE', fontFamily: 'var(--f-body)', fontSize: '13px', outline: 'none', background: '#F9F9F9' }} />
            <button onClick={sendMessage} style={{ padding: '9px 16px', borderRadius: '8px', background: '#0D9488', color: '#fff', border: 'none', fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
