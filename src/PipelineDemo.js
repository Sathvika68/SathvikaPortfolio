import { useEffect, useRef, useState } from 'react';

// A synthetic note: every name, date and ID here is made up.
const NOTE =
  '03/14/2026 Spoke with payer rep about the case for Jane Doe (DOB 02/09/1961, member ID BRH-448213). ' +
  'Denied for missing records. Faxed records on 04/02/2026. No response as of 07/20/2026.';

const PHI = [
  { value: 'Jane Doe', token: '[PERSON_1]', kind: 'Name' },
  { value: '02/09/1961', token: '[DOB_1]', kind: 'Date of birth' },
  { value: 'BRH-448213', token: '[MEMBER_ID_1]', kind: 'Member ID' },
];

const STEPS = [
  { kind: 'data', label: 'Input', sub: 'Raw note' },
  { kind: 'code', label: 'Protect', sub: 'Hide patient data' },
  { kind: 'model', label: 'LLM reads', sub: 'Pull out events' },
  { kind: 'code', label: 'Python decides', sub: 'Apply the rules' },
  { kind: 'data', label: 'Output', sub: 'Recommendation' },
];

const EVENTS = [
  { date: '2026-03-14', event: 'Payer call: denied for missing records', who: '[PERSON_1]' },
  { date: '2026-04-02', event: 'Records faxed to payer' },
  { date: '2026-07-20', event: 'No payer response yet' },
];

function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

const OPEN_DAYS = daysBetween('2026-03-14', '2026-07-20');
const SILENT_DAYS = daysBetween('2026-04-02', '2026-07-20');

function splitWith(text, parts) {
  // Returns text split into plain strings and matched PHI parts, in order.
  const out = [];
  let rest = text;
  while (rest.length) {
    let first = null;
    for (const p of parts) {
      const i = rest.indexOf(p.value);
      if (i !== -1 && (first === null || i < first.i)) first = { i, p };
    }
    if (!first) { out.push(rest); break; }
    if (first.i > 0) out.push(rest.slice(0, first.i));
    out.push(first.p);
    rest = rest.slice(first.i + first.p.value.length);
  }
  return out;
}

function Note({ masked }) {
  return (
    <p className="demo-note">
      {splitWith(NOTE, PHI).map((piece, i) =>
        typeof piece === 'string' ? (
          <span key={i}>{piece}</span>
        ) : masked ? (
          <mark key={i} className="tok" title={`${piece.kind} replaced before the model call`}>{piece.token}</mark>
        ) : (
          <mark key={i} className="phi" title={piece.kind}>{piece.value}</mark>
        )
      )}
    </p>
  );
}

function Panel({ step }) {
  if (step === 0) {
    return (
      <>
        <p className="demo-caption"><strong>What's happening:</strong> a case note arrives. The orange text is patient data that must never reach the AI model.</p>
        <Note masked={false} />
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="demo-caption"><strong>What's happening:</strong> each piece of patient data is swapped for a safe placeholder (purple). The real values stay in a private table.</p>
        <Note masked />
        <table className="demo-map">
          <caption>Kept locally, never sent</caption>
          <tbody>
            {PHI.map((p) => (
              <tr key={p.token}><td><code>{p.token}</code></td><td>{p.kind}</td></tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  if (step === 2) {
    return (
      <>
        <p className="demo-caption"><strong>What's happening:</strong> the AI model reads only the masked note and lists what happened, as data. It does no math and makes no decision.</p>
        <pre className="demo-code" aria-label="Model output">{JSON.stringify({ events: EVENTS }, null, 2)}</pre>
      </>
    );
  }
  if (step === 3) {
    return (
      <>
        <p className="demo-caption"><strong>What's happening:</strong> ordinary Python code counts the days and applies the business rule, so every decision can be checked.</p>
        <pre className="demo-code" aria-label="Rule evaluation">
{`days_open    = ${OPEN_DAYS}     # 2026-03-14 → 2026-07-20
days_silent  = ${SILENT_DAYS}     # since records were sent

if days_open >= 90 and days_silent >= 90:
    action = "FOLLOW_UP"        # ✓ rule matched
elif last_event == "paid":
    action = "CLOSE"
else:
    action = "REASSIGN"`}
        </pre>
      </>
    );
  }
  return (
    <>
      <p className="demo-caption"><strong>Result:</strong> the real values come back for the analyst, along with the recommendation and the evidence behind it.</p>
      <div className="demo-result">
        <p className="demo-who"><strong>Jane Doe</strong> · member ID BRH-448213</p>
        <ol className="demo-timeline">
          {EVENTS.map((e) => (
            <li key={e.date}><time dateTime={e.date}>{e.date}</time> {e.event}</li>
          ))}
        </ol>
        <p className="demo-action">Recommendation: <strong>Follow up</strong> <span>{OPEN_DAYS} days open, {SILENT_DAYS} days without a payer response</span></p>
      </div>
    </>
  );
}

export default function PipelineDemo({ runSignal }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(null);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!playing) return undefined;
    if (step >= STEPS.length - 1) { setPlaying(false); return undefined; }
    timer.current = setTimeout(() => setStep((s) => s + 1), reduceMotion ? 400 : 1600);
    return () => clearTimeout(timer.current);
  }, [playing, step, reduceMotion]);

  useEffect(() => {
    if (runSignal) { setStep(0); setPlaying(true); }
  }, [runSignal]);

  const run = () => { setStep(0); setPlaying(true); };

  return (
    <section className="demo" aria-label="Interactive pipeline demo" id="demo">
      <div className="demo-head">
        <h2 className="demo-title">Try it: how my AI pipeline handles a patient record</h2>
        <p className="demo-intro">
          This mirrors a system I run in production, using made-up data. Press <strong>Run</strong> to watch all
          five steps (about 8 seconds), or click any step to look at it.
        </p>
        <ul className="demo-key" aria-label="Colour key">
          <li><span className="key-phi" aria-hidden="true" />Patient data</li>
          <li><span className="key-tok" aria-hidden="true" />Safe placeholder</li>
          <li><span className="key-model" aria-hidden="true" />AI model step</li>
          <li><span className="key-code" aria-hidden="true" />Plain code step</li>
        </ul>
      </div>
      <div className="demo-progress" aria-hidden="true"><span style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} /></div>
      <ol className="demo-steps">
        {STEPS.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              className={`demo-step step-${s.kind} ${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`}
              aria-current={i === step ? 'step' : undefined}
              onClick={() => { setPlaying(false); setStep(i); }}
            >
              <span className="demo-step-num">{i + 1}</span>
              <span className="demo-step-label">{s.label}</span>
              <span className="demo-step-sub">{s.sub}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="demo-panel" aria-live="polite" key={step}>
        <Panel step={step} />
      </div>
      <div className="demo-controls">
        <button type="button" className="btn btn-primary btn-small" onClick={run} disabled={playing}>
          {playing ? 'Running…' : step === STEPS.length - 1 ? '↻ Run again' : '▶ Run'}
        </button>
        <button type="button" className="btn btn-quiet btn-small" onClick={() => { setPlaying(false); setStep((s) => Math.min(s + 1, STEPS.length - 1)); }} disabled={step === STEPS.length - 1}>
          Next step
        </button>
        <span className="demo-count">Step {step + 1} of {STEPS.length} · Made-up data</span>
      </div>
    </section>
  );
}
