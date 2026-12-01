import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("public/images");
await mkdir(dir, { recursive: true });

const base = (inner, w = 520, h = 360) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="#f6f8fa"/>
  <circle cx="${w - 44}" cy="42" r="82" fill="#e7eafc"/>
  <circle cx="38" cy="${h - 36}" r="62" fill="#e8f5ee"/>
  ${inner}
</svg>`;

const mark = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-26" width="52" height="52" rx="14" fill="#4f46e5"/>
    <path d="M-11 12 L0 -13 L11 12 M-6 5 H6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="21" cy="-21" r="6" fill="#2da44e"/>
  </g>`;

const files = {
  "boxoctocat.png": base(`
    <rect x="150" y="96" width="220" height="160" rx="18" fill="#fff" stroke="#d1d9e0" stroke-width="3"/>
    <path d="M150 142 H370" stroke="#d1d9e0" stroke-width="3"/>
    <circle cx="172" cy="119" r="5" fill="#fd8c73"/><circle cx="188" cy="119" r="5" fill="#eac54f"/>
    ${mark(260, 220, 1.25)}
  `),
  "deckfailcat.png": base(`
    <rect x="120" y="120" width="280" height="150" rx="14" fill="#fff" stroke="#d1d9e0" stroke-width="3"/>
    <path d="M150 224 l46 -44 38 22 60 -62 58 48" fill="none" stroke="#8b949e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 12"/>
    <circle cx="352" cy="188" r="22" fill="#ffebe9" stroke="#cf222e" stroke-width="3"/>
    <path d="M344 180 l16 16 M360 180 l-16 16" stroke="#cf222e" stroke-width="3" stroke-linecap="round"/>
    ${mark(146, 144, 0.7)}
  `),
  "privateinvestocat.jpg": base(`
    <rect x="112" y="92" width="210" height="180" rx="12" fill="#fff" stroke="#d1d9e0" stroke-width="3"/>
    <path d="M140 134 H286 M140 160 H250 M140 186 H272 M140 212 H220" stroke="#8b949e" stroke-width="8" stroke-linecap="round"/>
    <circle cx="330" cy="212" r="62" fill="#eef0ff" stroke="#4f46e5" stroke-width="8"/>
    <path d="M374 258 l54 54" stroke="#4f46e5" stroke-width="14" stroke-linecap="round"/>
    ${mark(168, 120, 0.55)}
  `),
  "laptopoctocat.png": base(`
    <rect x="152" y="88" width="230" height="146" rx="10" fill="#0d1117" stroke="#30363d" stroke-width="4"/>
    <path d="M176 126 l-18 20 18 20 M358 126 l18 20 -18 20 M256 138 l-22 42" fill="none" stroke="#7c8cff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M124 242 h286 l-24 34 H148 z" fill="#fff" stroke="#d1d9e0" stroke-width="3"/>
    <path d="M236 259 h68" stroke="#8b949e" stroke-width="5" stroke-linecap="round"/>
  `),
  "attach_files.png": base(`
    <rect x="132" y="82" width="190" height="212" rx="12" fill="#fff" stroke="#d1d9e0" stroke-width="3"/>
    <path d="M160 120 H286 M160 146 H254 M160 172 H276 M160 198 H230" stroke="#8b949e" stroke-width="8" stroke-linecap="round"/>
    <path d="M338 128 c30 0 30 34 0 34 l-52 0 c-40 0 -40 -48 0 -48 l28 0" fill="none" stroke="#4f46e5" stroke-width="9" stroke-linecap="round"/>
    <rect x="306" y="214" width="86" height="54" rx="8" fill="#eef0ff" stroke="#4f46e5" stroke-width="3"/>
    <path d="M330 241 h38 M349 222 v38" stroke="#4f46e5" stroke-width="5" stroke-linecap="round"/>
  `),
  "copilot.png": base(`
    <circle cx="260" cy="180" r="98" fill="#eef0ff"/>
    <circle cx="260" cy="180" r="72" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
    <circle cx="260" cy="180" r="46" fill="#4f46e5"/>
    <path d="M260 142 l10 28 28 10 -28 10 -10 28 -10 -28 -28 -10 28 -10 z" fill="#fff"/>
    <circle cx="344" cy="96" r="10" fill="#2da44e"/>
    <circle cx="176" cy="256" r="7" fill="#fd8c73"/>
  `),
  "sparklesmall.png": base(`
    <path d="M260 104 l14 42 42 14 -42 14 -14 42 -14 -42 -42 -14 42 -14 z" fill="#4f46e5"/>
    <path d="M336 232 l9 26 26 9 -26 9 -9 26 -9 -26 -26 -9 26 -9 z" fill="#2da44e"/>
    <path d="M178 210 l7 20 20 7 -20 7 -7 20 -7 -20 -20 -7 20 -7 z" fill="#fd8c73"/>
  `, 360, 360),
  "sparklelarge.png": base(`
    <path d="M260 90 l18 54 54 18 -54 18 -18 54 -18 -54 -54 -18 54 -18 z" fill="#4f46e5"/>
    <circle cx="330" cy="270" r="12" fill="#2da44e"/>
  `, 360, 360),
  "models.png": base(`
    <path d="M260 82 l110 60 -110 60 -110 -60 z" fill="#eef0ff" stroke="#4f46e5" stroke-width="3"/>
    <path d="M150 202 l110 60 110 -60" fill="none" stroke="#4f46e5" stroke-width="3"/>
    <path d="M150 250 l110 60 110 -60" fill="none" stroke="#8b949e" stroke-width="3"/>
    ${mark(260, 200, 0.8)}
  `),
  "donut.png": base(`
    <circle cx="260" cy="180" r="96" fill="none" stroke="#eef0ff" stroke-width="48"/>
    <path d="M260 84 a96 96 0 0 1 83 144" fill="none" stroke="#4f46e5" stroke-width="48"/>
    <path d="M343 228 a96 96 0 0 1 -83 48" fill="none" stroke="#2da44e" stroke-width="48"/>
    <circle cx="260" cy="180" r="34" fill="#f6f8fa"/>
  `, 520, 360),
  "arrow.png": base(`
    <path d="M126 250 C190 120 300 110 390 146" fill="none" stroke="#4f46e5" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 18"/>
    <path d="M356 118 l44 30 -38 34" fill="none" stroke="#4f46e5" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  `, 520, 360),
  "workflow.png": base(`
    <rect x="112" y="142" width="88" height="76" rx="10" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
    <rect x="256" y="94" width="88" height="76" rx="10" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
    <rect x="256" y="214" width="88" height="76" rx="10" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
    <rect x="366" y="154" width="72" height="76" rx="10" fill="#e8f5ee" stroke="#2da44e" stroke-width="3"/>
    <path d="M200 180 H256 M344 132 C370 132 356 180 366 180 M344 252 C370 252 356 192 366 192" fill="none" stroke="#8b949e" stroke-width="4"/>
    <circle cx="156" cy="180" r="10" fill="#fd8c73"/><circle cx="300" cy="132" r="8" fill="#4f46e5"/><circle cx="300" cy="252" r="8" fill="#4f46e5"/>
  `),
};

for (const [name, svg] of Object.entries(files)) {
  const pipeline = sharp(Buffer.from(svg));
  if (name.endsWith(".jpg")) {
    await pipeline.flatten({ background: "#f6f8fa" }).jpeg({ quality: 86 }).toFile(path.join(dir, name));
  } else {
    await pipeline.png().toFile(path.join(dir, name));
  }
  console.log("wrote", name);
}
