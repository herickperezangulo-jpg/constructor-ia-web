// ============================================================
// Genera arte vectorial SVG de marca para Constructor IA.
// Uso:  node scripts/generate-svg-art.mjs
// Misma tonalidad en todas: navy/negro + cian #22d3ee +
// azul #3b82f6 + verde IA #34d399, wireframes, HUD y glow.
// Cuando existan los .png de Gemini, estos .svg quedan de reserva.
// ============================================================
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const CYAN = "#22d3ee", BLUE = "#3b82f6", GREEN = "#34d399", INK = "#e8f6ff";

// RNG con semilla para composiciones reproducibles
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function defs() {
  return `<defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="80%">
      <stop offset="0" stop-color="#0b1428"/><stop offset="0.55" stop-color="#070c1a"/><stop offset="1" stop-color="#04060d"/>
    </radialGradient>
    <radialGradient id="glowC" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${CYAN}" stop-opacity="0.35"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${BLUE}" stop-opacity="0.30"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowG" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${GREEN}" stop-opacity="0.28"/><stop offset="1" stop-color="${GREEN}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vig" cx="50%" cy="50%" r="72%">
      <stop offset="0.62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#02040a" stop-opacity="0.85"/>
    </radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${CYAN}" stop-opacity="0.55"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
    </linearGradient>
    <filter id="soft" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;
}

function stars(W, H, n, seed) {
  const r = rng(seed); let s = "";
  for (let i = 0; i < n; i++) {
    const x = (r() * W).toFixed(0), y = (r() * H * 0.72).toFixed(0);
    const rad = (0.6 + r() * 1.3).toFixed(1), o = (0.12 + r() * 0.5).toFixed(2);
    s += `<circle cx="${x}" cy="${y}" r="${rad}" fill="${r() > 0.85 ? CYAN : INK}" opacity="${o}"/>`;
  }
  return s;
}

function gridFloor(W, H, horizon) {
  let s = `<g stroke="${CYAN}" stroke-opacity="0.10" stroke-width="1.4">`;
  const cx = W / 2;
  for (let i = -10; i <= 10; i++)
    s += `<line x1="${cx}" y1="${horizon}" x2="${cx + i * W * 0.16}" y2="${H}"/>`;
  let y = horizon + 4, step = 7;
  while (y < H) { s += `<line x1="0" y1="${y.toFixed(0)}" x2="${W}" y2="${y.toFixed(0)}"/>`; y += step; step *= 1.45; }
  return s + `</g>`;
}

// Edificio wireframe con pisos y ventanas encendidas
function building(x, yb, w, h, { color = CYAN, op = 0.9, floors = 6, antenna = false, windows = 0.35, seed = 7 } = {}) {
  const r = rng(seed); const yt = yb - h;
  let s = `<g stroke="${color}" stroke-opacity="${op}" stroke-width="2" fill="none" filter="url(#soft)">`;
  s += `<rect x="${x}" y="${yt}" width="${w}" height="${h}"/>`;
  for (let i = 1; i < floors; i++) { const fy = yt + (h / floors) * i; s += `<line x1="${x}" y1="${fy.toFixed(0)}" x2="${x + w}" y2="${fy.toFixed(0)}" stroke-opacity="${op * 0.45}"/>`; }
  s += `<line x1="${x + w / 2}" y1="${yt}" x2="${x + w / 2}" y2="${yb}" stroke-opacity="${op * 0.35}"/>`;
  if (antenna) s += `<line x1="${x + w / 2}" y1="${yt}" x2="${x + w / 2}" y2="${yt - h * 0.16}"/><circle cx="${x + w / 2}" cy="${(yt - h * 0.16).toFixed(0)}" r="4" fill="${GREEN}" stroke="none"/>`;
  s += `</g><g fill="${color}">`;
  for (let f = 0; f < floors; f++) for (let c = 0; c < 4; c++) {
    if (r() < windows) {
      const wx = x + w * (0.14 + c * 0.24), wy = yb - h + (h / floors) * (f + 0.5);
      s += `<rect x="${wx.toFixed(0)}" y="${(wy - 2).toFixed(0)}" width="6" height="4" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`;
    }
  }
  return s + `</g>`;
}

function skyline(W, horizon, seed) {
  const r = rng(seed); let s = "";
  let x = -40;
  while (x < W) {
    const w = 60 + r() * 130, h = 60 + r() * 200;
    s += building(x, horizon, w, h, { color: BLUE, op: 0.18 + r() * 0.14, floors: 4 + ((r() * 4) | 0), windows: 0.16, seed: (seed + x) | 0 });
    x += w + 20 + r() * 60;
  }
  return s;
}

// Panel HUD con barras de datos
function hud(x, y, w, h, { color = CYAN, bars = 4, op = 0.85, seed = 3 } = {}) {
  const r = rng(seed);
  let s = `<g filter="url(#soft)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#0c1526" fill-opacity="0.55" stroke="${color}" stroke-opacity="${op * 0.7}" stroke-width="1.6"/>`;
  s += `<line x1="${x + 12}" y1="${y + 22}" x2="${x + w - 12}" y2="${y + 22}" stroke="${color}" stroke-opacity="0.35" stroke-width="1"/>`;
  s += `<circle cx="${x + 18}" cy="${y + 12}" r="3" fill="${GREEN}"/>`;
  for (let i = 0; i < bars; i++) {
    const bw = (w - 34) * (0.35 + r() * 0.6), by = y + 34 + i * ((h - 44) / bars);
    s += `<rect x="${x + 14}" y="${by.toFixed(0)}" width="${bw.toFixed(0)}" height="5" rx="2.5" fill="${i % 3 === 2 ? GREEN : color}" opacity="0.8"/>`;
  }
  return s + `</g>`;
}

function glow(x, y, r, id = "glowC") { return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; }

function frame(W, H, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${defs()}<rect width="${W}" height="${H}" fill="url(#bg)"/>${inner}<rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
}

// Brazo robótico estilizado
function roboArm(x, y, scale = 1, color = BLUE) {
  const s = scale;
  return `<g stroke="${color}" stroke-width="${5 * s}" stroke-linecap="round" fill="none" filter="url(#soft)" stroke-opacity="0.9">
    <path d="M${x} ${y} L${x - 90 * s} ${y - 70 * s} L${x - 150 * s} ${y - 40 * s} L${x - 195 * s} ${y - 95 * s}"/>
  </g>
  <g fill="#0c1526" stroke="${color}" stroke-width="${2.5 * s}">
    <circle cx="${x}" cy="${y}" r="${13 * s}"/><circle cx="${x - 90 * s}" cy="${y - 70 * s}" r="${10 * s}"/><circle cx="${x - 150 * s}" cy="${y - 40 * s}" r="${9 * s}"/>
  </g>
  <g stroke="${CYAN}" stroke-width="${3 * s}" stroke-linecap="round">
    <path d="M${x - 195 * s} ${y - 95 * s} l${-16 * s} ${-14 * s} M${x - 195 * s} ${y - 95 * s} l${6 * s} ${-20 * s}"/>
  </g>
  <circle cx="${x - 200 * s}" cy="${y - 108 * s}" r="${5 * s}" fill="${GREEN}" filter="url(#soft)"/>`;
}

const W16 = 1600, H16 = 900, W21 = 2100, H21 = 900;
const scenes = {};

// ---------- MARCA: HERO ----------
scenes["brand/hero-main.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 90, 11)}
  ${glow(1080, 430, 460, "glowB")} ${glow(1180, 300, 260, "glowC")}
  ${skyline(W16, 640, 21)}
  ${gridFloor(W16, H16, 640)}
  ${building(950, 640, 190, 420, { color: CYAN, op: 0.95, floors: 10, antenna: true, windows: 0.42, seed: 5 })}
  ${building(1180, 640, 140, 300, { color: BLUE, op: 0.7, floors: 8, windows: 0.3, seed: 9 })}
  ${building(830, 640, 100, 210, { color: BLUE, op: 0.55, floors: 6, windows: 0.25, seed: 13 })}
  <polygon points="950,640 1140,640 1250,760 840,760" fill="url(#beam)" opacity="0.25"/>
  ${roboArm(1455, 620, 1.15)}
  ${hud(560, 470, 200, 130, { seed: 4 })}
  ${hud(1300, 180, 170, 110, { color: BLUE, bars: 3, seed: 8 })}
  <g stroke="${CYAN}" stroke-opacity="0.5" stroke-width="1.4">
    <line x1="760" y1="520" x2="948" y2="470"/><circle cx="948" cy="470" r="4" fill="${CYAN}" stroke="none"/>
  </g>`);

// ---------- MÓDULOS ----------
scenes["modulos/protocolo-0.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 60, 31)}
  ${glow(800, 520, 420, "glowB")} ${glow(560, 430, 240, "glowC")}
  ${gridFloor(W16, H16, 660)}
  <g transform="translate(430,380)">
    <rect x="0" y="0" width="560" height="330" rx="10" fill="#0a1322" stroke="${CYAN}" stroke-opacity="0.7" stroke-width="2" filter="url(#soft)"/>
    <g stroke="${CYAN}" stroke-opacity="0.25" stroke-width="1">${Array.from({ length: 10 }, (_, i) => `<line x1="${56 * (i + 1)}" y1="0" x2="${56 * (i + 1)}" y2="330"/>`).join("")}${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${55 * (i + 1)}" x2="560" y2="${55 * (i + 1)}"/>`).join("")}</g>
    <g stroke="${INK}" stroke-width="2.5" fill="none" stroke-opacity="0.9">
      <rect x="120" y="90" width="200" height="160"/><line x1="120" y1="140" x2="320" y2="140"/><line x1="220" y1="90" x2="220" y2="250"/>
      <path d="M360 250 L360 130 L440 90 L440 250"/>
    </g>
    <circle cx="90" cy="270" r="34" fill="none" stroke="${GREEN}" stroke-width="2" stroke-opacity="0.8"/>
    <line x1="90" y1="270" x2="112" y2="244" stroke="${GREEN}" stroke-width="2.5"/>
  </g>
  ${hud(1080, 330, 220, 200, { bars: 5, seed: 6 })}
  <g stroke="${GREEN}" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#soft)">
    <path d="M1112 380 l8 9 l15 -17"/><path d="M1112 424 l8 9 l15 -17"/><path d="M1112 468 l8 9 l15 -17"/>
  </g>`);

scenes["modulos/ia-aec.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 70, 41)}
  ${glow(800, 420, 430, "glowC")} ${glow(1050, 560, 260, "glowB")}
  ${skyline(W16, 660, 43)} ${gridFloor(W16, H16, 660)}
  ${building(690, 660, 220, 450, { color: CYAN, op: 1, floors: 11, antenna: true, windows: 0.45, seed: 3 })}
  <g stroke="${INK}" stroke-opacity="0.85" stroke-width="3" fill="none">
    <path d="M560 260 h50 M560 260 v50 M1040 260 h-50 M1040 260 v50 M560 760 h50 M560 760 v-50 M1040 760 h-50 M1040 760 v-50"/>
  </g>
  <line x1="575" y1="500" x2="1025" y2="500" stroke="${GREEN}" stroke-opacity="0.8" stroke-width="2" filter="url(#soft)"/>
  ${hud(1120, 300, 200, 140, { seed: 12 })}
  ${hud(340, 480, 180, 120, { color: BLUE, bars: 3, seed: 17 })}`);

scenes["modulos/marketing-ventas.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 60, 51)}
  ${glow(560, 430, 330, "glowB")} ${glow(1120, 420, 330, "glowG")}
  ${gridFloor(W16, H16, 680)}
  <g stroke="${CYAN}" stroke-width="3" fill="none" stroke-opacity="0.9" filter="url(#soft)">
    <path d="M420 300 h300 l-60 110 h-180 z"/><path d="M500 440 h140 l-35 90 h-70 z"/><path d="M553 560 h34 v70 h-34 z"/>
  </g>
  <circle cx="570" cy="700" r="10" fill="${GREEN}" filter="url(#soft)"/>
  <g stroke="${BLUE}" stroke-opacity="0.6" stroke-width="2">${[0, 1, 2, 3, 4].map(i => `<rect x="${950 + i * 66}" y="${640 - i * 62}" width="36" height="${60 + i * 62}" fill="${BLUE}" fill-opacity="${0.12 + i * 0.05}"/>`).join("")}</g>
  <path d="M960 620 L1030 560 L1095 585 L1170 470 L1240 420 L1300 330" stroke="${GREEN}" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#soft)"/>
  <path d="M1300 330 l-26 2 m26 -2 l-8 24" stroke="${GREEN}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g fill="none" stroke="${CYAN}" stroke-width="2.5" filter="url(#soft)">
    <path d="M700 220 h150 v70 h-100 l-25 22 v-22 h-25 z"/>
  </g>
  <circle cx="735" cy="255" r="4" fill="${CYAN}"/><circle cx="775" cy="255" r="4" fill="${CYAN}"/><circle cx="815" cy="255" r="4" fill="${CYAN}"/>`);

scenes["modulos/gestion-sistemas.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 60, 61)}
  ${glow(800, 400, 400, "glowB")} ${glow(800, 380, 220, "glowC")}
  ${gridFloor(W16, H16, 680)}
  <g fill="none" stroke-linecap="round" filter="url(#soft)">
    <path d="M640 460 A160 160 0 1 1 960 460" stroke="#12203a" stroke-width="26"/>
    <path d="M640 460 A160 160 0 0 1 852 312" stroke="${CYAN}" stroke-width="26"/>
    <line x1="800" y1="460" x2="884" y2="352" stroke="${INK}" stroke-width="5"/>
    <circle cx="800" cy="460" r="10" fill="${INK}" stroke="none"/>
  </g>
  ${hud(360, 300, 200, 170, { bars: 5, seed: 23 })}
  ${hud(1060, 300, 200, 170, { color: BLUE, bars: 5, seed: 29 })}
  <g stroke="${GREEN}" stroke-opacity="0.75" stroke-width="2" fill="#0c1526" filter="url(#soft)">
    <line x1="800" y1="560" x2="640" y2="660"/><line x1="800" y1="560" x2="800" y2="660"/><line x1="800" y1="560" x2="960" y2="660"/>
    <circle cx="800" cy="560" r="14"/><circle cx="640" cy="660" r="11"/><circle cx="800" cy="660" r="11"/><circle cx="960" cy="660" r="11"/>
  </g>`);

scenes["modulos/agentes-ia.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 80, 71)}
  ${glow(800, 430, 380, "glowC")} ${glow(500, 300, 200, "glowB")} ${glow(1150, 560, 220, "glowG")}
  ${gridFloor(W16, H16, 700)}
  <g fill="none" stroke="${CYAN}" filter="url(#soft)">
    <circle cx="800" cy="430" r="150" stroke-width="2" stroke-opacity="0.7"/>
    <circle cx="800" cy="430" r="105" stroke-width="1.6" stroke-opacity="0.4" stroke-dasharray="6 10"/>
    <circle cx="800" cy="430" r="46" stroke-width="3"/>
  </g>
  <circle cx="800" cy="430" r="20" fill="${CYAN}" opacity="0.9" filter="url(#soft)"/>
  <g stroke="${BLUE}" stroke-opacity="0.55" stroke-width="1.8">
    <line x1="800" y1="430" x2="470" y2="300"/><line x1="800" y1="430" x2="1130" y2="280"/><line x1="800" y1="430" x2="1180" y2="560"/><line x1="800" y1="430" x2="450" y2="600"/><line x1="470" y1="300" x2="450" y2="600"/><line x1="1130" y1="280" x2="1180" y2="560"/>
  </g>
  <g fill="#0c1526" stroke="${BLUE}" stroke-width="2.4" filter="url(#soft)">
    <circle cx="470" cy="300" r="26"/><circle cx="1130" cy="280" r="26"/><circle cx="1180" cy="560" r="26"/><circle cx="450" cy="600" r="26"/>
  </g>
  <g fill="${GREEN}">
    <circle cx="470" cy="300" r="7"/><circle cx="1130" cy="280" r="7"/><circle cx="1180" cy="560" r="7"/><circle cx="450" cy="600" r="7"/>
  </g>
  <g fill="none" stroke="${GREEN}" stroke-width="2.4" stroke-opacity="0.85" filter="url(#soft)">
    <circle cx="800" cy="700" r="26"/><path d="M800 668 v-14 M800 732 v14 M768 700 h-14 M832 700 h14 M778 678 l-9 -9 M822 678 l9 -9 M778 722 l-9 9 M822 722 l9 9"/>
  </g>`);

scenes["modulos/expedientes.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 55, 81)}
  ${glow(760, 440, 380, "glowB")} ${glow(1050, 380, 220, "glowC")}
  ${gridFloor(W16, H16, 690)}
  <g filter="url(#soft)">
    <rect x="600" y="330" width="270" height="340" rx="8" fill="#0a1322" stroke="${BLUE}" stroke-opacity="0.5" stroke-width="2" transform="translate(-26,26)"/>
    <rect x="600" y="330" width="270" height="340" rx="8" fill="#0c1526" stroke="${CYAN}" stroke-opacity="0.9" stroke-width="2.4"/>
    <path d="M810 330 v60 h60" fill="none" stroke="${CYAN}" stroke-opacity="0.9" stroke-width="2.4"/>
    <g stroke="${INK}" stroke-opacity="0.5" stroke-width="2"><line x1="630" y1="430" x2="840" y2="430"/><line x1="630" y1="470" x2="840" y2="470"/><line x1="630" y1="510" x2="800" y2="510"/><line x1="630" y1="550" x2="840" y2="550"/></g>
  </g>
  <g fill="none" stroke="${GREEN}" stroke-width="2.6" filter="url(#soft)">
    <circle cx="900" cy="620" r="42"/><circle cx="900" cy="620" r="30" stroke-dasharray="4 6"/><path d="M886 620 l10 11 l19 -22"/>
  </g>
  ${hud(1060, 300, 210, 180, { bars: 5, seed: 37 })}
  <g fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-opacity="0.8" filter="url(#soft)">
    <path d="M350 430 h70 l22 24 h108 a10 10 0 0 1 10 10 v130 a10 10 0 0 1 -10 10 h-200 a10 10 0 0 1 -10 -10 v-154 a10 10 0 0 1 10 -10 z"/>
  </g>`);

scenes["modulos/roadmap-20k.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 80, 91)}
  ${glow(1310, 240, 300, "glowG")} ${glow(700, 520, 380, "glowB")}
  ${skyline(W16, 700, 93)} ${gridFloor(W16, H16, 700)}
  <path d="M260 740 L440 700 L560 620 L720 590 L860 500 L1030 460 L1180 350 L1320 250"
        fill="none" stroke="${CYAN}" stroke-width="4" stroke-opacity="0.85" stroke-linecap="round" filter="url(#soft)"/>
  ${[[260, 740], [440, 700], [560, 620], [720, 590], [860, 500], [1030, 460], [1180, 350]].map(([x, y], i) =>
    `<g filter="url(#soft)"><circle cx="${x}" cy="${y}" r="16" fill="#0c1526" stroke="${i < 2 ? GREEN : CYAN}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="${i < 2 ? GREEN : CYAN}"/></g>`).join("")}
  <g filter="url(#soft)"><circle cx="1320" cy="250" r="24" fill="none" stroke="${GREEN}" stroke-width="4"/><circle cx="1320" cy="250" r="10" fill="${GREEN}"/></g>
  <line x1="1320" y1="226" x2="1320" y2="120" stroke="url(#beam)" stroke-width="46"/>`);

// ---------- /AI ----------
scenes["ai/arquitectura.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 60, 101)}
  ${glow(1050, 430, 380, "glowC")} ${glow(520, 470, 260, "glowB")}
  ${gridFloor(W16, H16, 680)}
  <line x1="800" y1="180" x2="800" y2="760" stroke="${INK}" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="8 10"/>
  <g stroke="${BLUE}" stroke-opacity="0.6" stroke-width="2" fill="none" stroke-dasharray="7 8">
    <rect x="470" y="380" width="240" height="300"/><line x1="470" y1="470" x2="710" y2="470"/><line x1="470" y1="560" x2="710" y2="560"/><line x1="590" y1="380" x2="590" y2="680"/><path d="M470 380 L590 300 L710 380"/>
  </g>
  ${building(900, 680, 240, 330, { color: CYAN, op: 1, floors: 8, antenna: true, windows: 0.5, seed: 19 })}
  <polygon points="900,680 1140,680 1210,760 830,760" fill="url(#beam)" opacity="0.3"/>
  <g stroke="${GREEN}" stroke-width="2.4" fill="none" filter="url(#soft)"><path d="M770 430 h60 m-12 -12 l12 12 l-12 12"/></g>`);

scenes["ai/ingenieria.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 60, 111)}
  ${glow(800, 460, 420, "glowB")} ${glow(800, 430, 220, "glowC")}
  ${gridFloor(W16, H16, 700)}
  <g stroke="${CYAN}" stroke-width="3" fill="none" stroke-opacity="0.9" filter="url(#soft)">
    <line x1="350" y1="620" x2="1250" y2="620"/>
    <line x1="600" y1="620" x2="600" y2="330"/><line x1="1000" y1="620" x2="1000" y2="330"/>
  </g>
  <g stroke="${BLUE}" stroke-width="1.8" stroke-opacity="0.75">
    ${[430, 490, 550].map(x => `<line x1="600" y1="340" x2="${x}" y2="620"/>`).join("")}
    ${[650, 710, 770].map(x => `<line x1="600" y1="340" x2="${x}" y2="620"/>`).join("")}
    ${[830, 890, 950].map(x => `<line x1="1000" y1="340" x2="${x}" y2="620"/>`).join("")}
    ${[1050, 1110, 1170].map(x => `<line x1="1000" y1="340" x2="${x}" y2="620"/>`).join("")}
  </g>
  <g stroke="${GREEN}" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#soft)">
    <path d="M700 660 v50 m0 -50 l-10 14 m10 -14 l10 14"/><path d="M900 660 v50 m0 -50 l-10 14 m10 -14 l10 14"/>
  </g>
  ${hud(1120, 260, 200, 140, { seed: 43 })}
  <circle cx="600" cy="330" r="7" fill="${GREEN}" filter="url(#soft)"/><circle cx="1000" cy="330" r="7" fill="${GREEN}" filter="url(#soft)"/>`);

scenes["ai/construccion.svg"] = frame(W16, H16, `
  ${stars(W16, H16, 60, 121)}
  ${glow(700, 400, 380, "glowB")} ${glow(1060, 480, 260, "glowC")}
  ${skyline(W16, 700, 123)} ${gridFloor(W16, H16, 700)}
  <g stroke="${CYAN}" stroke-width="3" fill="none" stroke-opacity="0.95" filter="url(#soft)">
    <line x1="620" y1="700" x2="620" y2="240"/>
    <line x1="500" y1="270" x2="980" y2="240"/>
    <line x1="620" y1="240" x2="560" y2="180"/><line x1="560" y1="180" x2="500" y2="270"/>
    <line x1="905" y1="244" x2="905" y2="420"/>
  </g>
  <rect x="875" y="420" width="60" height="18" fill="none" stroke="${GREEN}" stroke-width="2.6" filter="url(#soft)"/>
  ${building(1010, 700, 190, 260, { color: BLUE, op: 0.8, floors: 6, windows: 0.2, seed: 33 })}
  <g stroke="${BLUE}" stroke-opacity="0.6" stroke-width="2" fill="none"><rect x="1010" y="440" width="190" height="70" stroke-dasharray="7 8"/></g>
  <g filter="url(#soft)">
    <rect x="420" y="780" width="760" height="14" rx="7" fill="#12203a"/>
    <rect x="420" y="780" width="470" height="14" rx="7" fill="${GREEN}" opacity="0.85"/>
    <circle cx="890" cy="787" r="10" fill="${INK}"/>
  </g>`);

// ---------- SECCIONES 21:9 (fondos, extra oscuros) ----------
scenes["sections/agentes.svg"] = frame(W21, H21, `
  ${stars(W21, H21, 120, 131)}
  ${glow(1500, 380, 420, "glowC")} ${glow(600, 500, 360, "glowB")}
  <g stroke="${BLUE}" stroke-opacity="0.30" stroke-width="1.5">
    <line x1="420" y1="520" x2="820" y2="330"/><line x1="820" y1="330" x2="1250" y2="470"/><line x1="1250" y1="470" x2="1620" y2="300"/><line x1="1620" y1="300" x2="1930" y2="480"/><line x1="820" y1="330" x2="1130" y2="200"/><line x1="1250" y1="470" x2="1500" y2="650"/><line x1="420" y1="520" x2="700" y2="690"/>
  </g>
  ${[[420, 520, CYAN], [820, 330, BLUE], [1250, 470, CYAN], [1620, 300, GREEN], [1930, 480, BLUE], [1130, 200, CYAN], [1500, 650, BLUE], [700, 690, GREEN]].map(([x, y, c]) =>
    `<g filter="url(#soft)"><circle cx="${x}" cy="${y}" r="14" fill="#0c1526" stroke="${c}" stroke-width="2" stroke-opacity="0.7"/><circle cx="${x}" cy="${y}" r="5" fill="${c}" opacity="0.8"/></g>`).join("")}
  <circle cx="1250" cy="470" r="60" fill="none" stroke="${CYAN}" stroke-opacity="0.3" stroke-width="1.5" stroke-dasharray="5 9"/>`);

scenes["sections/comunidad.svg"] = frame(W21, H21, `
  ${stars(W21, H21, 110, 141)}
  ${glow(1050, 420, 480, "glowB")} ${glow(1050, 700, 320, "glowC")}
  ${skyline(W21, 720, 143)}
  <g stroke="${CYAN}" stroke-opacity="0.30" stroke-width="1.5">
    <path d="M450 640 C700 480 1400 480 1650 640"/><path d="M650 660 C900 540 1200 540 1450 660"/><line x1="450" y1="640" x2="1050" y2="380"/><line x1="1650" y1="640" x2="1050" y2="380"/>
  </g>
  <g filter="url(#soft)"><circle cx="1050" cy="380" r="16" fill="#0c1526" stroke="${GREEN}" stroke-width="2.5"/><circle cx="1050" cy="380" r="6" fill="${GREEN}"/></g>
  ${[[450, 640], [750, 665], [1050, 675], [1350, 665], [1650, 640]].map(([x, y], i) => `
    <g stroke="${i % 2 ? BLUE : CYAN}" stroke-width="2.4" fill="none" stroke-opacity="0.8" filter="url(#soft)">
      <circle cx="${x}" cy="${y - 34}" r="14"/><path d="M${x - 24} ${y + 8} a24 24 0 0 1 48 0"/>
    </g>`).join("")}`);

scenes["sections/eventos.svg"] = frame(W21, H21, `
  ${stars(W21, H21, 100, 151)}
  ${glow(1050, 430, 460, "glowC")} ${glow(1050, 650, 300, "glowB")}
  <polygon points="850,280 1250,280 1330,620 770,620" fill="url(#beam)" opacity="0.30"/>
  <rect x="850" y="200" width="400" height="220" rx="10" fill="#0c1526" fill-opacity="0.6" stroke="${CYAN}" stroke-opacity="0.8" stroke-width="2.4" filter="url(#soft)"/>
  <g stroke="${CYAN}" stroke-opacity="0.45" stroke-width="2"><line x1="880" y1="260" x2="1220" y2="260"/><line x1="880" y1="310" x2="1160" y2="310"/><line x1="880" y1="360" x2="1200" y2="360"/></g>
  <circle cx="880" cy="228" r="5" fill="${GREEN}"/>
  ${[0, 1, 2].map(row => [0, 1, 2, 3, 4, 5, 6, 7].map(c => {
    const x = 700 + c * 100 + row * 22, y = 660 + row * 46;
    return `<g stroke="${BLUE}" stroke-opacity="${0.5 - row * 0.12}" stroke-width="2" fill="none"><circle cx="${x}" cy="${y}" r="9"/><path d="M${x - 15} ${y + 26} a15 15 0 0 1 30 0"/></g>`;
  }).join("")).join("")}
  <g fill="none" stroke="${GREEN}" stroke-width="2.4" stroke-opacity="0.85" filter="url(#soft)">
    <rect x="1460" y="260" width="150" height="130" rx="10"/><line x1="1460" y1="300" x2="1610" y2="300"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${1487 + c * 33}" cy="${325 + r * 28}" r="3.5" fill="${GREEN}" stroke="none" opacity="0.8"/>`).join("")).join("")}
  </g>
  <g fill="none" stroke="${CYAN}" stroke-width="2.4" filter="url(#soft)"><circle cx="540" cy="320" r="46"/><line x1="540" y1="320" x2="540" y2="290"/><line x1="540" y1="320" x2="562" y2="332"/></g>`);

// ---------- Escribir archivos ----------
const outRoot = path.resolve("public");
let ok = 0;
for (const [file, svg] of Object.entries(scenes)) {
  const dest = path.join(outRoot, file);
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, svg);
  ok++;
  console.log(`OK  ${file}  (${Math.round(svg.length / 1024)} KB)`);
}
console.log(`\n${ok} imágenes SVG generadas en /public.`);
