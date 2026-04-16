import React, { useState } from 'react';

const PEOPLE = [
  'Alagan S. (CEO)',
  'Priya R. (COO)',
  'Karthik M. (Production Head)',
  'Suresh V. (Supply Chain)',
  'Divya N. (Maintenance Lead)',
  'Ramesh K. (Quality Head)',
];

export default function AssignModal({ action, signalName, onClose, onAssign }) {
  const today = new Date();
  const defaultDue = new Date(today.setDate(today.getDate() + 3))
    .toISOString().split('T')[0];

  const [assignee, setAssignee] = useState('');
  const [dueDate, setDueDate] = useState(defaultDue);
  const [note, setNote] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState('');
  const [editingAction, setEditingAction] = useState(false);
  const [actionText, setActionText] = useState(action.t);

  const filtered = PEOPLE.filter(p => p.toLowerCase().includes(search.toLowerCase()));

  const handleAssign = () => {
    if (!assignee) return;
    onAssign({ assignee, dueDate, note, actionText });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9000,
      background: 'rgba(6,46,42,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={onClose}>
      <div style={{
        width: '480px', borderRadius: '20px', overflow: 'hidden',
        boxShadow: 'var(--float-xl)', background: 'var(--surface)',
      }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{
          background: 'var(--nav-bg)', padding: '18px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontFamily: 'var(--f-primary)', fontSize: '18px', fontWeight: 700, color: '#fff' }}>Assign Action</span>
          <button onClick={onClose} style={{
            width: '30px', height: '30px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
            color: '#fff', fontSize: '14px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Action preview — editable */}
          <div style={{ position: 'relative' }}>
            {editingAction ? (
              <textarea
                autoFocus
                value={actionText}
                onChange={e => setActionText(e.target.value)}
                onBlur={() => setEditingAction(false)}
                rows={2}
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: '10px',
                  border: '1.5px solid var(--primary)', background: 'var(--canvas)',
                  fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink-2)',
                  lineHeight: 1.5, outline: 'none', resize: 'none', boxSizing: 'border-box',
                  borderLeft: '3px solid var(--primary)',
                }}
              />
            ) : (
              <div style={{
                padding: '12px 36px 12px 14px', borderRadius: '10px',
                background: 'var(--canvas)', borderLeft: '3px solid var(--primary)',
                fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink-2)', lineHeight: 1.5,
              }}>
                {actionText}
              </div>
            )}
            {!editingAction && (
              <button
                onClick={() => setEditingAction(true)}
                title="Edit action"
                style={{
                  position: 'absolute', top: '8px', right: '8px',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--ink-4)', padding: '2px', lineHeight: 1,
                }}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
            )}
          </div>

          {/* Assign to */}
          <div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '6px' }}>Assign to</div>
            <div style={{ position: 'relative' }}>
              <input
                value={assignee || search}
                onChange={e => { setSearch(e.target.value); setAssignee(''); setShowDropdown(true); }}
                onFocus={() => setShowDropdown(true)}
                placeholder="Select person..."
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: '1px solid var(--bd-2)', background: 'var(--canvas)',
                  fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink)',
                  outline: 'none', boxSizing: 'border-box',
                }}
              />
              {showDropdown && filtered.length > 0 && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10,
                  background: 'var(--surface)', border: '1px solid var(--bd-2)',
                  borderRadius: '10px', boxShadow: 'var(--float)',
                  marginTop: '4px', overflow: 'hidden',
                }}>
                  {filtered.map(p => (
                    <div key={p} onClick={() => { setAssignee(p); setSearch(''); setShowDropdown(false); }}
                      style={{
                        padding: '10px 14px', fontFamily: 'var(--f-body)', fontSize: '13px',
                        color: 'var(--ink)', cursor: 'pointer', transition: 'background .1s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--canvas)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >{p}</div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Due date */}
          <div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '6px' }}>Due date</div>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              style={{
                width: '100%', padding: '11px 14px', borderRadius: '10px',
                border: '1px solid var(--bd-2)', background: 'var(--canvas)',
                fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink)',
                outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Note */}
          <div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '6px' }}>Note <span style={{ fontWeight: 400, color: 'var(--ink-4)' }}>(optional)</span></div>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Add a note for the assigned person..."
              rows={3}
              style={{
                width: '100%', padding: '11px 14px', borderRadius: '10px',
                border: '1px solid var(--bd-2)', background: 'var(--canvas)',
                fontFamily: 'var(--f-body)', fontSize: '13px', color: 'var(--ink)',
                outline: 'none', resize: 'none', boxSizing: 'border-box', lineHeight: 1.5,
              }}
            />
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
            <button onClick={onClose} style={{
              flex: 1, padding: '12px', borderRadius: '10px',
              background: 'var(--canvas)', border: '1px solid var(--bd-2)',
              fontFamily: 'var(--f-body)', fontSize: '13px', fontWeight: 600,
              color: 'var(--ink-3)', cursor: 'pointer',
            }}>Cancel</button>
            <button
              onClick={handleAssign}
              disabled={!assignee}
              style={{
                flex: 2, padding: '12px', borderRadius: '10px',
                background: assignee ? 'linear-gradient(135deg, var(--primary), var(--primary-dark))' : 'var(--bd)',
                border: 'none', fontFamily: 'var(--f-body)', fontSize: '13px', fontWeight: 700,
                color: assignee ? '#fff' : 'var(--ink-4)', cursor: assignee ? 'pointer' : 'default',
                transition: 'all .15s',
              }}
            >Assign &amp; Track →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
