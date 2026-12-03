const fs = require('fs');
const path = require('path');

const stationsDir = path.join(__dirname, '..', 'assets', 'stations');
const propsDir = path.join(__dirname, '..', 'assets', 'props');
const zonesDir = path.join(__dirname, '..', 'assets', 'zones');

[stationsDir, propsDir, zonesDir].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));

function wrapSvg(content, size = 480) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" fill="none">
  <defs>
    <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#171110" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#171110" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#171110" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="steelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E6E8EC"/>
      <stop offset="45%" stop-color="#9CA3AF"/>
      <stop offset="100%" stop-color="#4B5563"/>
    </linearGradient>
    <linearGradient id="crimsonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#B81D2B"/>
      <stop offset="55%" stop-color="#8B111C"/>
      <stop offset="100%" stop-color="#560910"/>
    </linearGradient>
    <linearGradient id="yellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE169"/>
      <stop offset="55%" stop-color="#F5C518"/>
      <stop offset="100%" stop-color="#C99700"/>
    </linearGradient>
    <linearGradient id="charcoalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#352D2B"/>
      <stop offset="60%" stop-color="#171110"/>
      <stop offset="100%" stop-color="#0A0707"/>
    </linearGradient>
    <linearGradient id="iceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D7F7FF"/>
      <stop offset="50%" stop-color="#5CD6FF"/>
      <stop offset="100%" stop-color="#0E7490"/>
    </linearGradient>
    <linearGradient id="woodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E7BA8A"/>
      <stop offset="55%" stop-color="#C58B52"/>
      <stop offset="100%" stop-color="#875425"/>
    </linearGradient>
  </defs>
  ${content}
</svg>`;
}

const stations = {
  barbell: (hq) => `
    <ellipse cx="240" cy="252" rx="196" ry="72" fill="url(#shadowGrad)" />
    <g transform="rotate(-18 240 240)">
      <!-- Bar shaft -->
      <rect x="44" y="230" width="392" height="20" rx="10" fill="url(#steelGrad)" stroke="#171110" stroke-width="3"/>
      ${hq ? `
        <rect x="135" y="231" width="60" height="18" fill="#6B7280" opacity="0.5"/>
        <rect x="285" y="231" width="60" height="18" fill="#6B7280" opacity="0.5"/>
        <rect x="234" y="230" width="12" height="20" fill="#171110" opacity="0.25"/>
      ` : ''}
      <!-- Left plates -->
      <rect x="78" y="136" width="22" height="208" rx="6" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="102" y="152" width="18" height="176" rx="5" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="122" y="174" width="14" height="132" rx="4" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="64" y="216" width="14" height="48" rx="4" fill="url(#steelGrad)" stroke="#171110" stroke-width="2.5"/>
      <!-- Right plates -->
      <rect x="380" y="136" width="22" height="208" rx="6" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="360" y="152" width="18" height="176" rx="5" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="344" y="174" width="14" height="132" rx="4" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="402" y="216" width="14" height="48" rx="4" fill="url(#steelGrad)" stroke="#171110" stroke-width="2.5"/>
      ${hq ? `
        <circle cx="89" cy="240" r="5" fill="#F5C518"/>
        <circle cx="391" cy="240" r="5" fill="#F5C518"/>
        <text x="240" y="218" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="13" fill="#8B111C" letter-spacing="3">ELEIKO 20KG</text>
      ` : ''}
    </g>
  `,
  kettlebells: (hq) => `
    <circle cx="176" cy="272" r="95" fill="url(#shadowGrad)" />
    <circle cx="310" cy="212" r="82" fill="url(#shadowGrad)" />
    <!-- Yellow 16kg Kettlebell -->
    <g transform="translate(245, 115)">
      <path d="M26 52 C26 14, 102 14, 102 52" stroke="url(#steelGrad)" stroke-width="16" stroke-linecap="round"/>
      <circle cx="64" cy="108" r="56" fill="url(#yellowGrad)" stroke="#171110" stroke-width="4"/>
      <circle cx="64" cy="108" r="32" fill="#171110" opacity="0.12"/>
      ${hq ? `<text x="64" y="116" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="22" fill="#171110">16KG</text>` : ''}
    </g>
    <!-- Crimson 32kg Kettlebell -->
    <g transform="translate(94, 174)">
      <path d="M28 60 C28 12, 128 12, 128 60" stroke="url(#steelGrad)" stroke-width="20" stroke-linecap="round"/>
      <circle cx="78" cy="126" r="68" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="4.5"/>
      <circle cx="78" cy="126" r="44" stroke="#F5C518" stroke-width="3" stroke-dasharray="8 6"/>
      ${hq ? `
        <text x="78" y="133" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="26" fill="#FFFFFF">32KG</text>
        <text x="78" y="152" text-anchor="middle" font-family="monospace" font-size="10" fill="#F5C518">IRON TIDE</text>
      ` : ''}
    </g>
  `,
  sled: (hq) => `
    <ellipse cx="240" cy="252" rx="165" ry="120" fill="url(#shadowGrad)" />
    <g transform="rotate(14 240 240)">
      <!-- Skis -->
      <rect x="86" y="124" width="308" height="32" rx="14" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="86" y="324" width="308" height="32" rx="14" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
      <!-- Cross tray -->
      <rect x="132" y="144" width="212" height="192" rx="14" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="4"/>
      <rect x="150" y="162" width="176" height="156" rx="8" fill="#171110" opacity="0.22"/>
      <!-- Vertical push poles (overhead circles) -->
      <circle cx="144" cy="176" r="18" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3.5"/>
      <circle cx="144" cy="304" r="18" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3.5"/>
      <!-- Center weight horn + plate -->
      <circle cx="256" cy="240" r="64" fill="url(#charcoalGrad)" stroke="#F5C518" stroke-width="4"/>
      <circle cx="256" cy="240" r="42" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
      <circle cx="256" cy="240" r="14" fill="url(#steelGrad)" stroke="#171110" stroke-width="3"/>
      ${hq ? `
        <text x="256" y="212" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="11" fill="#171110">PROWLER</text>
        <path d="M350 220 L388 240 L350 260" stroke="#F5C518" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      ` : ''}
    </g>
  `,
  ropes: (hq) => `
    <circle cx="240" cy="248" r="168" fill="url(#shadowGrad)" />
    <!-- Anchor ring -->
    <rect x="206" y="64" width="68" height="36" rx="10" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
    <circle cx="240" cy="82" r="10" fill="#F5C518"/>
    <!-- Left wave rope -->
    <path d="M222 96 C 145 140, 290 190, 155 245 C 85 275, 230 330, 140 398" stroke="#171110" stroke-width="32" stroke-linecap="round"/>
    <path d="M222 96 C 145 140, 290 190, 155 245 C 85 275, 230 330, 140 398" stroke="url(#crimsonGrad)" stroke-width="24" stroke-linecap="round"/>
    ${hq ? `<path d="M222 96 C 145 140, 290 190, 155 245 C 85 275, 230 330, 140 398" stroke="#F5C518" stroke-width="5" stroke-dasharray="10 14" stroke-linecap="round"/>` : ''}
    <!-- Right wave rope -->
    <path d="M258 96 C 335 140, 190 190, 325 245 C 395 275, 250 330, 340 398" stroke="#171110" stroke-width="32" stroke-linecap="round"/>
    <path d="M258 96 C 335 140, 190 190, 325 245 C 395 275, 250 330, 340 398" stroke="url(#charcoalGrad)" stroke-width="24" stroke-linecap="round"/>
    ${hq ? `<path d="M258 96 C 335 140, 190 190, 325 245 C 395 275, 250 330, 340 398" stroke="#8B111C" stroke-width="5" stroke-dasharray="10 14" stroke-linecap="round"/>` : ''}
    <!-- Handles -->
    <rect x="118" y="380" width="44" height="28" rx="8" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3" transform="rotate(-24 140 394)"/>
    <rect x="318" y="380" width="44" height="28" rx="8" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3" transform="rotate(24 340 394)"/>
  `,
  erg: (hq) => `
    <ellipse cx="240" cy="248" rx="185" ry="95" fill="url(#shadowGrad)" />
    <g transform="rotate(-28 240 240)">
      <!-- Monorail -->
      <rect x="64" y="226" width="330" height="28" rx="8" fill="url(#steelGrad)" stroke="#171110" stroke-width="3"/>
      <rect x="70" y="235" width="318" height="10" fill="#171110" opacity="0.25"/>
      <!-- Flywheel housing -->
      <circle cx="348" cy="240" r="68" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="4"/>
      <circle cx="348" cy="240" r="50" fill="url(#crimsonGrad)" stroke="#F5C518" stroke-width="3"/>
      <circle cx="348" cy="240" r="18" fill="#171110"/>
      ${hq ? `
        <path d="M348 190 L348 290 M298 240 L398 240" stroke="#F5C518" stroke-width="2" opacity="0.7"/>
        <rect x="275" y="205" width="34" height="70" rx="6" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
      ` : ''}
      <!-- Sliding seat -->
      <rect x="148" y="208" width="58" height="64" rx="14" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="3.5"/>
      <!-- Handlebar -->
      <rect x="242" y="182" width="16" height="116" rx="8" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
      <!-- Rear stabilizer -->
      <rect x="52" y="196" width="20" height="88" rx="8" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
    </g>
  `,
  rings: (hq) => `
    <circle cx="168" cy="260" r="102" fill="url(#shadowGrad)" />
    <circle cx="312" cy="236" r="102" fill="url(#shadowGrad)" />
    <!-- Straps -->
    <rect x="148" y="42" width="22" height="145" rx="6" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="3"/>
    <rect x="310" y="34" width="22" height="135" rx="6" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="3"/>
    <!-- Buckles -->
    <rect x="142" y="110" width="34" height="22" rx="4" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
    <rect x="304" y="102" width="34" height="22" rx="4" fill="url(#yellowGrad)" stroke="#171110" stroke-width="3"/>
    <!-- Left Birch Ring -->
    <circle cx="159" cy="262" r="76" stroke="#171110" stroke-width="30"/>
    <circle cx="159" cy="262" r="76" stroke="url(#woodGrad)" stroke-width="23"/>
    ${hq ? `<circle cx="159" cy="262" r="76" stroke="#8B111C" stroke-width="4" stroke-dasharray="14 26"/>` : ''}
    <!-- Right Birch Ring -->
    <circle cx="321" cy="238" r="76" stroke="#171110" stroke-width="30"/>
    <circle cx="321" cy="238" r="76" stroke="url(#woodGrad)" stroke-width="23"/>
    ${hq ? `<circle cx="321" cy="238" r="76" stroke="#F5C518" stroke-width="4" stroke-dasharray="14 26"/>` : ''}
  `,
  icebath: (hq) => `
    <ellipse cx="240" cy="256" rx="176" ry="132" fill="url(#shadowGrad)" />
    <!-- Outer Cedar & Charcoal Tub Rim -->
    <rect x="66" y="114" width="348" height="252" rx="118" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="5"/>
    <rect x="86" y="134" width="308" height="212" rx="98" fill="url(#woodGrad)" stroke="#171110" stroke-width="3"/>
    <!-- Chilled Water -->
    <rect x="106" y="154" width="268" height="172" rx="78" fill="url(#iceGrad)" stroke="#0E7490" stroke-width="3"/>
    <!-- Ripples + Ice blocks -->
    <ellipse cx="240" cy="240" rx="92" ry="52" stroke="#FFFFFF" stroke-width="2.5" opacity="0.55"/>
    <ellipse cx="240" cy="240" rx="54" ry="28" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8" opacity="0.7"/>
    <rect x="155" y="188" width="32" height="28" rx="6" fill="#FFFFFF" opacity="0.75" transform="rotate(15 171 202)"/>
    <rect x="292" y="255" width="36" height="30" rx="6" fill="#FFFFFF" opacity="0.7" transform="rotate(-20 310 270)"/>
    ${hq ? `
      <rect x="190" y="96" width="100" height="32" rx="8" fill="#8B111C" stroke="#171110" stroke-width="3"/>
      <text x="240" y="117" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="#F5C518">38°F OZONE</text>
    ` : ''}
  `,
  rollers: (hq) => `
    <ellipse cx="240" cy="252" rx="166" ry="124" fill="url(#shadowGrad)" />
    <!-- Trigger Foam Roller -->
    <g transform="rotate(-22 220 220)">
      <rect x="92" y="154" width="256" height="92" rx="44" fill="url(#crimsonGrad)" stroke="#171110" stroke-width="4"/>
      <ellipse cx="340" cy="200" rx="22" ry="44" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3"/>
      ${hq ? `
        <line x1="130" y1="164" x2="130" y2="236" stroke="#F5C518" stroke-width="5"/>
        <line x1="165" y1="164" x2="165" y2="236" stroke="#171110" stroke-width="4" opacity="0.4"/>
        <line x1="200" y1="164" x2="200" y2="236" stroke="#F5C518" stroke-width="5"/>
        <line x1="235" y1="164" x2="235" y2="236" stroke="#171110" stroke-width="4" opacity="0.4"/>
        <line x1="270" y1="164" x2="270" y2="236" stroke="#F5C518" stroke-width="5"/>
      ` : ''}
    </g>
    <!-- Percussion Gun / Lacrosse Ball -->
    <circle cx="332" cy="336" r="38" fill="url(#yellowGrad)" stroke="#171110" stroke-width="4"/>
    <circle cx="332" cy="336" r="14" fill="#8B111C"/>
    <rect x="108" y="294" width="128" height="44" rx="14" fill="url(#charcoalGrad)" stroke="#171110" stroke-width="3.5" transform="rotate(10 172 316)"/>
    <circle cx="240" cy="328" r="20" fill="url(#steelGrad)" stroke="#171110" stroke-width="3"/>
  `,
};

Object.entries(stations).forEach(([key, builder]) => {
  fs.writeFileSync(path.join(stationsDir, `${key}-sm.svg`), wrapSvg(builder(false), 480));
  fs.writeFileSync(path.join(stationsDir, `${key}-lg.svg`), wrapSvg(builder(true), 480));
});

// Loose gym gear props for modal burst
const props = {
  chalk: `<rect x="30" y="30" width="120" height="120" rx="14" fill="#FFFFFF" stroke="#171110" stroke-width="6" transform="rotate(-12 90 90)"/><text x="90" y="96" text-anchor="middle" font-family="Arial Black" font-size="22" fill="#8B111C" transform="rotate(-12 90 90)">CHALK</text>`,
  collar: `<circle cx="90" cy="90" r="56" fill="none" stroke="#8B111C" stroke-width="24"/><circle cx="90" cy="90" r="56" fill="none" stroke="#171110" stroke-width="4"/><rect x="132" y="72" width="30" height="36" rx="6" fill="#F5C518" stroke="#171110" stroke-width="4"/>`,
  timer: `<rect x="28" y="44" width="124" height="92" rx="16" fill="#171110" stroke="#F5C518" stroke-width="5"/><text x="90" y="102" text-anchor="middle" font-family="monospace" font-size="34" font-weight="bold" fill="#F5C518">03:00</text>`,
  wraps: `<circle cx="90" cy="90" r="54" fill="#F5C518" stroke="#171110" stroke-width="5"/><circle cx="90" cy="90" r="24" fill="#8B111C" stroke="#171110" stroke-width="4"/>`,
  flask: `<rect x="54" y="32" width="72" height="124" rx="18" fill="#171110" stroke="#171110" stroke-width="4"/><rect x="68" y="16" width="44" height="20" rx="5" fill="#F5C518" stroke="#171110" stroke-width="4"/><rect x="54" y="76" width="72" height="32" fill="#8B111C"/>`,
  towel: `<rect x="34" y="42" width="112" height="96" rx="10" fill="#8B111C" stroke="#171110" stroke-width="5" transform="rotate(8 90 90)"/><line x1="46" y1="110" x2="134" y2="122" stroke="#F5C518" stroke-width="8"/>`,
};

Object.entries(props).forEach(([key, body]) => {
  fs.writeFileSync(
    path.join(propsDir, `${key}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180" fill="none">${body}</svg>`
  );
});

// 9 Zones architectural editorial illustrations
const zoneSpecs = [
  { id: 'lifting-platform', bg: '#171110', accent: '#8B111C', accent2: '#F5C518', label: '01', motif: 'barbell' },
  { id: 'turf-track', bg: '#1F1816', accent: '#F5C518', accent2: '#8B111C', label: '02', motif: 'track' },
  { id: 'boxing-ring', bg: '#8B111C', accent: '#F5C518', accent2: '#171110', label: '03', motif: 'ring' },
  { id: 'reformer-loft', bg: '#2A2220', accent: '#F5C518', accent2: '#FFFFFF', label: '04', motif: 'arch' },
  { id: 'sauna', bg: '#5C1116', accent: '#F5C518', accent2: '#FF8A3D', label: '05', motif: 'heat' },
  { id: 'cold-plunge', bg: '#0E242E', accent: '#5CD6FF', accent2: '#F5C518', label: '06', motif: 'wave' },
  { id: 'conditioning-bay', bg: '#171110', accent: '#F5C518', accent2: '#8B111C', label: '07', motif: 'grid' },
  { id: 'fuel-bar', bg: '#3E1014', accent: '#F5C518', accent2: '#FFFFFF', label: '08', motif: 'cup' },
  { id: 'rooftop-deck', bg: '#1B2228', accent: '#F5C518', accent2: '#8B111C', label: '09', motif: 'sun' },
];

zoneSpecs.forEach((z) => {
  let motifSvg = '';
  if (z.motif === 'barbell') {
    motifSvg = `<line x1="40" y1="300" x2="360" y2="300" stroke="#F5C518" stroke-width="10"/><rect x="70" y="210" width="32" height="180" rx="6" fill="#8B111C" stroke="#FFF" stroke-width="3"/><rect x="298" y="210" width="32" height="180" rx="6" fill="#8B111C" stroke="#FFF" stroke-width="3"/>`;
  } else if (z.motif === 'track') {
    motifSvg = `<line x1="90" y1="80" x2="90" y2="540" stroke="#F5C518" stroke-width="4" stroke-dasharray="16 12"/><line x1="200" y1="80" x2="200" y2="540" stroke="#FFFFFF" stroke-width="2" opacity="0.35"/><line x1="310" y1="80" x2="310" y2="540" stroke="#F5C518" stroke-width="4" stroke-dasharray="16 12"/>`;
  } else if (z.motif === 'ring') {
    motifSvg = `<rect x="56" y="180" width="288" height="220" stroke="#F5C518" stroke-width="6"/><line x1="56" y1="235" x2="344" y2="235" stroke="#FFFFFF" stroke-width="4"/><line x1="56" y1="290" x2="344" y2="290" stroke="#FFFFFF" stroke-width="4"/><line x1="56" y1="345" x2="344" y2="345" stroke="#FFFFFF" stroke-width="4"/>`;
  } else if (z.motif === 'arch') {
    motifSvg = `<path d="M80 460 V240 A120 120 0 0 1 320 240 V460" stroke="#F5C518" stroke-width="6"/><line x1="120" y1="310" x2="280" y2="310" stroke="#FFFFFF" stroke-width="4" opacity="0.5"/><line x1="120" y1="360" x2="280" y2="360" stroke="#FFFFFF" stroke-width="4" opacity="0.5"/>`;
  } else if (z.motif === 'heat') {
    motifSvg = `<path d="M120 420 Q 150 320 120 220 M200 440 Q 230 310 200 180 M280 420 Q 310 320 280 220" stroke="#F5C518" stroke-width="8" stroke-linecap="round"/><rect x="70" y="450" width="260" height="24" rx="6" fill="#FF8A3D"/>`;
  } else if (z.motif === 'wave') {
    motifSvg = `<path d="M30 280 Q 110 220 200 280 T 370 280" stroke="#5CD6FF" stroke-width="10" fill="none"/><path d="M30 340 Q 110 280 200 340 T 370 340" stroke="#FFFFFF" stroke-width="5" opacity="0.5" fill="none"/><circle cx="200" cy="210" r="34" stroke="#F5C518" stroke-width="4"/>`;
  } else if (z.motif === 'grid') {
    motifSvg = `<circle cx="200" cy="290" r="110" stroke="#F5C518" stroke-width="6" stroke-dasharray="14 10"/><circle cx="200" cy="290" r="64" stroke="#8B111C" stroke-width="12"/>`;
  } else if (z.motif === 'cup') {
    motifSvg = `<rect x="135" y="210" width="130" height="170" rx="16" stroke="#F5C518" stroke-width="6"/><path d="M170 210 L170 155 L230 140" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    motifSvg = `<circle cx="200" cy="240" r="78" fill="#F5C518" opacity="0.9"/><path d="M30 370 L140 310 L240 350 L370 290" stroke="#FFFFFF" stroke-width="5"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600" fill="none">
    <rect width="400" height="600" fill="${z.bg}"/>
    <g opacity="0.14">
      <line x1="0" y1="150" x2="400" y2="150" stroke="#FFFFFF"/>
      <line x1="0" y1="300" x2="400" y2="300" stroke="#FFFFFF"/>
      <line x1="0" y1="450" x2="400" y2="450" stroke="#FFFFFF"/>
      <line x1="200" y1="0" x2="200" y2="600" stroke="#FFFFFF"/>
    </g>
    ${motifSvg}
    <text x="32" y="76" font-family="Arial Black, sans-serif" font-size="44" fill="${z.accent}" opacity="0.85">${z.label}</text>
  </svg>`;
  fs.writeFileSync(path.join(zonesDir, `${z.id}.svg`), svg);
});

console.log('Generated all station, prop, and zone SVG assets.');
