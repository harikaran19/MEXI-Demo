import React from 'react';

export default function IPWhyTab({ sig }) {
  const w = sig.why;
  const confCls = w.confidence === 'high' ? 'high' : w.confidence === 'med' ? 'med' : 'low';
  const confLabel = w.confidence === 'high' ? 'High — data confirmed' : w.confidence === 'med' ? 'Medium — partial data' : 'Low — data gaps present';

  return (
    <>
      <div className="ip-section-lbl">Structured Explanation</div>
      <div className="explainer-card">
        <div className="expl-row">
          <div className="expl-label">Cause</div>
          <div className="expl-val">
            <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {w.cause.split(/\.\s+/).filter(s => s.trim()).map((sentence, i) => (
                <li key={i} style={{ lineHeight: 1.5 }}>{sentence.replace(/\.$/, '')}.</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="expl-row">
          <div className="expl-label">Impact</div>
          <div className="expl-val">
            <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {w.impact.split(/\.\s+/).filter(s => s.trim()).map((sentence, i) => (
                <li key={i} style={{ lineHeight: 1.5, fontWeight: 700 }}>{sentence.replace(/\.$/, '')}.</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="expl-row">
          <div className="expl-label">Timeline</div>
          <div className="expl-val">
            <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {w.timeline.split(/\.\s+/).filter(s => s.trim()).map((sentence, i) => (
                <li key={i} style={{ lineHeight: 1.5 }}>{sentence.replace(/\.$/, '')}.</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="expl-row"><div className="expl-label">Confidence</div><div className="expl-val"><span className={`conf-pill ${confCls}`}>{confLabel}</span></div></div>
        <div className="expl-row">
          <div className="expl-label">Recommend</div>
          <div className="expl-val">
            <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {w.rec.split(/\.\s+/).filter(s => s.trim()).map((sentence, i) => (
                <li key={i} style={{ lineHeight: 1.5, fontWeight: 700 }}>{sentence.replace(/\.$/, '')}.</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      {sig.hyps && sig.hyps.length > 0 ? (
        <>
          <div className="ip-section-lbl">Root Cause Hypotheses</div>
          {sig.hyps.map((h, i) => (
            <div key={i} className={`hyp-item ${h.c}`}>
              <div className="hyp-rank">{h.r}</div>
              <div><div className="hyp-title">{h.t}</div><div className="hyp-ev">{h.e}</div></div>
            </div>
          ))}
        </>
      ) : (
        <>
          <div className="ip-section-lbl">Root Cause Hypotheses</div>
          <div style={{
            borderRadius: 'var(--r-card)', border: '1px solid var(--bd)',
            background: 'var(--canvas)', padding: '12px 14px',
          }}>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '12px', fontWeight: 600, color: 'var(--ink-3)', marginBottom: '2px' }}>
              Explore root cause insights
            </div>
            <div style={{ fontFamily: 'var(--f-body)', fontSize: '11px', color: 'var(--ink-4)' }}>
              Ask MExI to uncover what's driving this issue.
            </div>
          </div>
        </>
      )}
    </>
  );
}
