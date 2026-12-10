import { useRef } from 'react';

// Animated illustration of her work: documents, notes and calls flow into an LLM,
// and come out as a streamed answer, a timeline and insights.
const L1 = [125, 170, 215, 260];
const L2 = [102, 147, 193, 238, 283];
const L3 = [125, 170, 215, 260];
const X = [210, 262, 314];
const IN = ['M122 108 C 165 108, 175 150, 210 170', 'M122 196 C 165 196, 175 196, 210 215', 'M122 286 C 165 286, 175 262, 210 260'];
const OUT = ['M314 125 C 350 125, 360 98, 390 98', 'M314 215 C 350 215, 360 206, 390 206', 'M314 260 C 350 260, 360 312, 390 312'];
const STARS = Array.from({ length: 34 }, (_, i) => ({ x: (i * 97) % 510 + 5, y: (i * 61) % 400 + 8, d: (i % 7) * 0.6, r: i % 5 === 0 ? 1.6 : 1 }));
const WAVE = [10, 22, 14, 30, 18, 26, 12, 24, 16, 8];

export default function AiScene() {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    el.style.setProperty('--gx', `${e.clientX - r.left}px`);
    el.style.setProperty('--gy', `${e.clientY - r.top}px`);
  };
  const reset = () => { const el = ref.current; if (el) { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); } };

  const links = [];
  L1.forEach((a, i) => L2.forEach((b, j) => links.push({ x1: X[0], y1: a, x2: X[1], y2: b, d: ((i + j) % 5) * 0.3 })));
  L2.forEach((a, i) => L3.forEach((b, j) => links.push({ x1: X[1], y1: a, x2: X[2], y2: b, d: 0.9 + ((i + j) % 5) * 0.3 })));
  const delay = (i, k) => `${(i % 3) * 0.5 + k * 1.2 + (i > 2 ? 1.2 : 0)}s`;

  return (
    <figure className="scene" ref={ref} onPointerMove={move} onPointerLeave={reset}>
      <svg viewBox="0 0 520 420" role="img" aria-label="Animation: documents, notes and calls flow into an LLM and come out as a streamed answer, a timeline and insights">
        <defs>
          <radialGradient id="core"><stop offset="0" stopColor="#7c5cff" stopOpacity="0.6" /><stop offset="0.55" stopColor="#2dd4bf" stopOpacity="0.14" /><stop offset="1" stopColor="#0d1626" stopOpacity="0" /></radialGradient>
          <linearGradient id="scan" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4fd1b5" stopOpacity="0" /><stop offset="1" stopColor="#4fd1b5" stopOpacity="0.55" /></linearGradient>
          <clipPath id="pdfclip"><rect x="34" y="70" width="88" height="76" rx="8" /></clipPath>
        </defs>

        <g className="stars">{STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${s.d}s` }} />)}</g>

        <g className="layer back">
          <g className="card-in">
            <rect x="34" y="70" width="88" height="76" rx="8" className="card" />
            <rect x="46" y="82" width="26" height="6" rx="3" className="ln hi" />
            {[96, 106, 116, 126].map((y, i) => <rect key={y} x="46" y={y} width={[64, 56, 60, 40][i]} height="4.5" rx="2.25" className="ln" />)}
            <g clipPath="url(#pdfclip)"><rect x="34" y="40" width="88" height="22" className="scanbar" fill="url(#scan)" /></g>
            <text x="112" y="88" className="tag" textAnchor="end">PDF</text>
          </g>
          <g className="card-in" style={{ animationDelay: '-1.6s' }}>
            <rect x="34" y="158" width="88" height="76" rx="8" className="card" />
            {[172, 184, 196, 208, 220].map((y, i) => <rect key={y} x="46" y={y} width={[58, 64, 44, 60, 36][i]} height="4.5" rx="2.25" className={`ln${i === 2 ? ' mark' : ''}`} />)}
          </g>
          <g className="card-in" style={{ animationDelay: '-3.2s' }}>
            <rect x="34" y="246" width="88" height="76" rx="8" className="card" />
            <circle cx="52" cy="264" r="7" className="call" /><path d="M49 262 q3 6 6 4" className="handset" />
            {WAVE.map((h, i) => <rect key={i} x={46 + i * 7} y={300 - h / 2} width="4" height={h} rx="2" className="wave" style={{ animationDelay: `${i * 0.11}s` }} />)}
          </g>
          <text x="78" y="380" className="cap">Data in</text>
          <text x="78" y="398" className="sub">Docs, notes, calls</text>
        </g>

        <g className="layer mid">
          <circle cx="262" cy="193" r="125" fill="url(#core)" className="core" />
          <g className="orbit o-a"><ellipse cx="262" cy="193" rx="96" ry="34" /><circle cx="358" cy="193" r="3.5" /></g>
          <g className="orbit o-b"><ellipse cx="262" cy="193" rx="96" ry="34" /><circle cx="166" cy="193" r="3" /></g>
          {links.map((l, i) => <line key={i} {...l} className="syn" style={{ animationDelay: `${l.d}s` }} />)}
          {[L1, L2, L3].map((col, c) => col.map((y, i) => (
            <circle key={`${c}-${i}`} cx={X[c]} cy={y} r="7" className={`node n${c}`} style={{ animationDelay: `${c * 0.6 + i * 0.12}s` }} />
          )))}
          <text x="262" y="380" className="cap">LLM</text>
          <text x="262" y="398" className="sub">Rules in code</text>
        </g>

        <g className="layer mid">
          {[...IN, ...OUT].map((d, i) => (
            <g key={d}>
              <path d={d} className="wire" />
              {[0, 1].map((k) => (
                <circle key={k} r="3.5" className="spark" opacity="0">
                  <set attributeName="opacity" to="1" begin={delay(i, k)} />
                  <animateMotion dur="2.4s" begin={delay(i, k)} repeatCount="indefinite" path={d} />
                </circle>
              ))}
            </g>
          ))}
        </g>

        <g className="layer front">
          <g className="out">
            <path d="M398 66 h92 a8 8 0 0 1 8 8 v42 a8 8 0 0 1 -8 8 h-70 l-10 9 v-9 h-12 a8 8 0 0 1 -8 -8 v-42 a8 8 0 0 1 8 -8 z" className="bubble" />
            {[[402, 80, 22], [428, 80, 30], [462, 80, 22], [402, 93, 34], [440, 93, 26], [470, 93, 16], [402, 106, 28]].map(([x, y, w], i) => (
              <rect key={i} x={x} y={y} width={w} height="5" rx="2.5" className="tok" style={{ animationDelay: `${i * 0.28}s` }} />
            ))}
            <rect x="434" y="104" width="2" height="9" className="caret" />
          </g>
          <g className="out" style={{ animationDelay: '-2s' }}>
            <rect x="390" y="172" width="108" height="70" rx="12" className="paper" />
            <line x1="406" y1="207" x2="482" y2="207" className="tl" />
            {[410, 444, 478].map((x, i) => <circle key={x} cx={x} cy="207" r="5" className="tdot" style={{ animationDelay: `${i * 0.35}s` }} />)}
            <rect x="400" y="185" width="22" height="4" rx="2" className="ln dk" />
            <rect x="434" y="220" width="22" height="4" rx="2" className="ln dk" />
            <rect x="468" y="185" width="22" height="4" rx="2" className="ln dk" />
          </g>
          <g className="out" style={{ animationDelay: '-4s' }}>
            <rect x="390" y="278" width="108" height="70" rx="12" className="paper" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={406 + i * 20} y={334 - [22, 34, 18, 42][i]} width="12" height={[22, 34, 18, 42][i]} rx="2" className="bar" style={{ animationDelay: `${i * 0.2}s` }} />)}
            <path d="M406 304 L426 296 L446 306 L466 288 L482 284" className="trend" />
          </g>
          <text x="444" y="380" className="cap">Answers</text>
          <text x="444" y="398" className="sub">Timelines, insights</text>
        </g>
      </svg>
    </figure>
  );
}
