// Builds public/og-image.png (the link-preview card for LinkedIn, Slack, etc.) on every build.
const path = require('path');
const sharp = require('sharp');

const W = 1200;
const H = 627;
const ink = '#0e1726';
const accent = '#0b7a75';
const muted = '#5b6577';
const font = "Geist, 'Helvetica Neue', Arial, sans-serif";
const mono = "'Geist Mono', Menlo, monospace";
const steps = ['Documents', 'OCR', 'De-identify', 'LLM', 'Timeline'];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#ffffff" />
  <rect width="${W}" height="10" fill="${accent}" />
  <text x="80" y="190" font-family="${font}" font-size="88" font-weight="700" letter-spacing="-3" fill="${ink}">Sathvika K</text>
  <text x="80" y="262" font-family="${font}" font-size="40" font-weight="600" fill="${accent}">Generative AI Engineer</text>
  <text x="80" y="322" font-family="${font}" font-size="27" fill="${muted}">5+ years · LLM services, RAG and ML across healthcare, telecom and fintech</text>
  <rect x="80" y="390" width="1040" height="120" rx="16" fill="#f3f6f9" />
  ${steps.map((s, i) => {
    const x = 120 + i * 205;
    return `<circle cx="${x + 14}" cy="450" r="14" fill="${ink}" />
      <text x="${x + 14}" y="456" text-anchor="middle" font-family="${mono}" font-size="15" fill="#fff">${i + 1}</text>
      <text x="${x + 38}" y="458" font-family="${mono}" font-size="22" fill="${i === steps.length - 1 ? accent : ink}">${s}</text>
      ${i < steps.length - 1 ? `<rect x="${x + 158}" y="449" width="34" height="2" fill="${accent}" />` : ''}`;
  }).join('')}
</svg>`;

sharp(Buffer.from(svg)).png().toFile(path.join(__dirname, '..', 'public', 'og-image.png'))
  .then(() => console.log('og-image.png generated'))
  .catch((e) => console.warn('og-image generation skipped:', e.message));
