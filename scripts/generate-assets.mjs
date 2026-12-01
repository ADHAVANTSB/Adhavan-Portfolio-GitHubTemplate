import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const dirs = ["public/images", "public/images/projects", "public/images/writing", "public/icons", "src/app"];
await Promise.all(dirs.map((dir) => mkdir(path.join(root, dir), { recursive: true })));

const palette = {
  canvas: "#0d1117",
  surface: "#161b22",
  line: "#30363d",
  ink: "#e6edf3",
  muted: "#8b949e",
  accent: "#7c8cff",
  mint: "#3fb950",
  amber: "#d29922",
  rose: "#f778ba",
  cyan: "#56d4dd",
};

const escape = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const shell = (body, width = 1200, height = 800) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${palette.line}" stroke-width="1" opacity=".35"/>
    </pattern>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1b2330"/><stop offset="1" stop-color="#0d1117"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#fade)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  ${body}
</svg>`;

function mark(x, y, size = 40, color = palette.ink) {
  return `<g transform="translate(${x} ${y})">
    <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${palette.accent}"/>
    <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, serif" font-size="${size * 0.62}" font-weight="700" fill="#fff">A</text>
  </g>`;
}

function projectCover({ title, kicker, accent, draw }) {
  return shell(`
    <rect x="48" y="48" width="1104" height="704" rx="20" fill="#0f151d" stroke="${palette.line}"/>
    ${mark(84, 84, 34)}
    <text x="132" y="108" font-family="ui-monospace, monospace" font-size="15" fill="${palette.muted}" letter-spacing="2">ATSB / CASE STUDY</text>
    <text x="84" y="238" font-family="ui-monospace, monospace" font-size="16" fill="${accent}" letter-spacing="2.5">${escape(kicker)}</text>
    <text x="84" y="318" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="700" fill="${palette.ink}">${escape(title)}</text>
    <line x1="84" y1="356" x2="1116" y2="356" stroke="${palette.line}"/>
    ${draw}
    <text x="84" y="708" font-family="ui-monospace, monospace" font-size="14" fill="${palette.muted}">Abstract cover — not a product screenshot</text>
    <text x="1116" y="708" text-anchor="end" font-family="ui-monospace, monospace" font-size="14" fill="${accent}">ADHAVAN T S B</text>
  `);
}

const covers = [
  {
    file: "dial-care",
    title: "Dial Care",
    kicker: "HEALTHCARE · BOOKING · APPOINTMENTS",
    accent: palette.mint,
    draw: `
      <g transform="translate(84 408)">
        <rect width="470" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <text x="24" y="38" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">APPOINTMENT / MARCH</text>
        <rect x="24" y="58" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="84" y="58" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="144" y="58" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="204" y="58" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="264" y="58" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="24" y="106" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="84" y="106" width="44" height="34" rx="6" fill="${palette.mint}" opacity=".9"/>
        <rect x="144" y="106" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="204" y="106" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="264" y="106" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="24" y="154" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="84" y="154" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="144" y="154" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="204" y="154" width="44" height="34" rx="6" fill="#1b2430"/>
        <rect x="264" y="154" width="44" height="34" rx="6" fill="#1b2430"/>
      </g>
      <g transform="translate(594 408)">
        <rect width="522" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <text x="24" y="38" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">API FLOW</text>
        <path d="M40 140 H140 M200 140 H300 M360 140 H460" stroke="${palette.mint}" stroke-width="2"/>
        <circle cx="170" cy="140" r="26" fill="${palette.mint}" opacity=".18" stroke="${palette.mint}"/>
        <circle cx="330" cy="140" r="26" fill="${palette.accent}" opacity=".18" stroke="${palette.accent}"/>
        <circle cx="490" cy="140" r="26" fill="${palette.amber}" opacity=".18" stroke="${palette.amber}"/>
        <text x="60" y="96" font-family="ui-monospace, monospace" font-size="12" fill="${palette.muted}">Angular</text>
        <text x="300" y="96" font-family="ui-monospace, monospace" font-size="12" fill="${palette.muted}">.NET API</text>
        <text x="452" y="96" font-family="ui-monospace, monospace" font-size="12" fill="${palette.muted}">SQL</text>
      </g>`,
  },
  {
    file: "aval",
    title: "Aval",
    kicker: "BILINGUAL AI · ENGLISH / தமிழ் · SPEECH",
    accent: palette.rose,
    draw: `
      <g transform="translate(84 408)">
        <rect width="1010" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <circle cx="150" cy="115" r="54" fill="none" stroke="${palette.rose}" stroke-width="2"/>
        <circle cx="150" cy="115" r="34" fill="none" stroke="${palette.rose}" stroke-width="1" opacity=".5"/>
        <rect x="250" y="86" width="8" height="58" rx="4" fill="${palette.rose}" opacity=".8"/>
        <rect x="277" y="66" width="8" height="98" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="304" y="96" width="8" height="38" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="331" y="54" width="8" height="122" rx="4" fill="${palette.rose}" opacity=".8"/>
        <rect x="358" y="82" width="8" height="66" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="385" y="100" width="8" height="30" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="412" y="62" width="8" height="106" rx="4" fill="${palette.rose}" opacity=".8"/>
        <rect x="439" y="90" width="8" height="50" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="466" y="72" width="8" height="86" rx="4" fill="${palette.rose}" opacity=".8"/>
        <rect x="493" y="102" width="8" height="26" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="520" y="58" width="8" height="114" rx="4" fill="${palette.accent}" opacity=".8"/>
        <rect x="547" y="88" width="8" height="54" rx="4" fill="${palette.rose}" opacity=".8"/>
        <text x="42" y="40" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">LISTEN</text>
        <text x="920" y="40" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">RESPOND</text>
      </g>`,
  },
  {
    file: "document-extraction",
    title: "Document Extraction",
    kicker: ".NET · AZURE FUNCTIONS · BLOB · SQL",
    accent: palette.cyan,
    draw: `
      <g transform="translate(84 408)">
        <rect width="480" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <rect x="34" y="30" width="150" height="170" rx="8" fill="#1b2430" stroke="${palette.line}"/>
        <rect x="52" y="54" width="112" height="6" rx="3" fill="${palette.cyan}" opacity=".9"/>
        <rect x="52" y="76" width="94" height="6" rx="3" fill="${palette.muted}" opacity=".35"/>
        <rect x="52" y="98" width="112" height="6" rx="3" fill="${palette.muted}" opacity=".35"/>
        <rect x="52" y="120" width="76" height="6" rx="3" fill="${palette.muted}" opacity=".35"/>
        <rect x="52" y="142" width="94" height="6" rx="3" fill="${palette.muted}" opacity=".35"/>
        <rect x="52" y="164" width="104" height="6" rx="3" fill="${palette.muted}" opacity=".35"/>
        <path d="M214 115 H300" stroke="${palette.cyan}" stroke-width="2" marker-end="url(#arrow)"/>
        <rect x="318" y="58" width="130" height="114" rx="8" fill="#111922" stroke="${palette.cyan}" stroke-dasharray="5 4"/>
        <text x="345" y="104" font-family="ui-monospace, monospace" font-size="13" fill="${palette.cyan}">{ }</text>
        <text x="332" y="132" font-family="ui-monospace, monospace" font-size="10" fill="${palette.muted}">STRUCTURED</text>
        <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${palette.cyan}"/></marker></defs>
      </g>
      <g transform="translate(604 408)">
        <rect width="512" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <g transform="translate(34 66)"><rect width="132" height="98" rx="10" fill="#1b2430" stroke="${palette.line}"/><text x="16" y="38" font-family="ui-monospace, monospace" font-size="12" fill="${palette.cyan}">BLOB</text><text x="16" y="72" font-family="ui-monospace, monospace" font-size="20" fill="${palette.ink}">01</text></g>
        <g transform="translate(192 66)"><rect width="132" height="98" rx="10" fill="#1b2430" stroke="${palette.line}"/><text x="16" y="38" font-family="ui-monospace, monospace" font-size="12" fill="${palette.cyan}">FUNCTION</text><text x="16" y="72" font-family="ui-monospace, monospace" font-size="20" fill="${palette.ink}">02</text></g>
        <g transform="translate(350 66)"><rect width="132" height="98" rx="10" fill="#1b2430" stroke="${palette.line}"/><text x="16" y="38" font-family="ui-monospace, monospace" font-size="12" fill="${palette.cyan}">SQL</text><text x="16" y="72" font-family="ui-monospace, monospace" font-size="20" fill="${palette.ink}">03</text></g>
      </g>`,
  },
  {
    file: "power-bi",
    title: "Reporting Dashboard",
    kicker: "POWER BI · SQL SERVER · MICROSOFT FABRIC",
    accent: palette.amber,
    draw: `
      <g transform="translate(84 408)">
        <rect width="1010" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <text x="28" y="40" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">MONTHLY VIEW / OPERATIONS</text>
        <rect x="42" y="138" width="58" height="68" rx="5" fill="${palette.accent}" opacity=".45"/>
        <rect x="150" y="96" width="58" height="110" rx="5" fill="${palette.accent}" opacity=".5"/>
        <rect x="258" y="114" width="58" height="92" rx="5" fill="${palette.accent}" opacity=".55"/>
        <rect x="366" y="52" width="58" height="154" rx="5" fill="${palette.accent}" opacity=".6"/>
        <rect x="474" y="80" width="58" height="126" rx="5" fill="${palette.accent}" opacity=".65"/>
        <rect x="582" y="28" width="58" height="178" rx="5" fill="${palette.accent}" opacity=".7"/>
        <rect x="690" y="58" width="58" height="148" rx="5" fill="${palette.accent}" opacity=".75"/>
        <rect x="798" y="10" width="58" height="196" rx="5" fill="${palette.amber}" opacity=".95"/>
        <line x1="28" y1="206" x2="980" y2="206" stroke="${palette.line}"/>
        <text x="780" y="54" font-family="ui-monospace, monospace" font-size="11" fill="${palette.amber}">ACTIVE PROJECT</text>
      </g>`,
  },
  {
    file: "e-commerce",
    title: "E-Commerce Website",
    kicker: "ANGULAR · TYPESCRIPT · CART · CHECKOUT",
    accent: palette.accent,
    draw: `
      <g transform="translate(84 408)">
        <g transform="translate(0 0)"><rect width="320" height="230" rx="14" fill="#111922" stroke="${palette.line}"/><rect x="18" y="18" width="284" height="118" rx="9" fill="#1b2430"/><rect x="18" y="152" width="180" height="10" rx="5" fill="${palette.ink}" opacity=".72"/><rect x="18" y="176" width="120" height="8" rx="4" fill="${palette.muted}" opacity=".45"/><circle cx="276" cy="190" r="18" fill="${palette.accent}" opacity=".35"/></g>
        <g transform="translate(340 0)"><rect width="320" height="230" rx="14" fill="#111922" stroke="${palette.line}"/><rect x="18" y="18" width="284" height="118" rx="9" fill="#1b2430"/><rect x="18" y="152" width="180" height="10" rx="5" fill="${palette.ink}" opacity=".72"/><rect x="18" y="176" width="120" height="8" rx="4" fill="${palette.muted}" opacity=".45"/><circle cx="276" cy="190" r="18" fill="${palette.accent}" opacity=".8"/></g>
        <g transform="translate(680 0)"><rect width="320" height="230" rx="14" fill="#111922" stroke="${palette.line}"/><rect x="18" y="18" width="284" height="118" rx="9" fill="#1b2430"/><rect x="18" y="152" width="180" height="10" rx="5" fill="${palette.ink}" opacity=".72"/><rect x="18" y="176" width="120" height="8" rx="4" fill="${palette.muted}" opacity=".45"/><circle cx="276" cy="190" r="18" fill="${palette.accent}" opacity=".35"/></g>
      </g>`,
  },
  {
    file: "chocolate-chatbot",
    title: "Chocolate Chatbot",
    kicker: "PYTHON · CONVERSATION · EARLY EXPERIMENT",
    accent: "#c98a5b",
    draw: `
      <g transform="translate(84 408)">
        <rect width="1010" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <rect x="42" y="44" width="430" height="64" rx="18" fill="#1b2430" stroke="${palette.line}"/>
        <text x="66" y="84" font-family="Arial, sans-serif" font-size="16" fill="${palette.ink}">What would you like today?</text>
        <rect x="520" y="128" width="430" height="64" rx="18" fill="${palette.accent}" opacity=".18" stroke="${palette.accent}"/>
        <text x="544" y="168" font-family="Arial, sans-serif" font-size="16" fill="${palette.ink}">Show me dark chocolate options.</text>
        <text x="42" y="196" font-family="ui-monospace, monospace" font-size="12" fill="${palette.muted}">PYTHON / CONVERSATION LOOP</text>
      </g>`,
  },
];

for (const cover of covers) {
  await writeFile(path.join(root, "public/images/projects", `${cover.file}.svg`), projectCover(cover));
}

const writings = [
  {
    file: "portfolio",
    title: "A portfolio without the JavaScript tax",
    kicker: "NEXT.JS · SERVER COMPONENTS · PERFORMANCE",
    draw: `
      <g transform="translate(84 408)">
        <rect width="1010" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <rect x="28" y="26" width="470" height="176" rx="10" fill="#0d1117" stroke="${palette.line}"/>
        <rect x="28" y="26" width="470" height="34" rx="10" fill="#1b2430"/>
        <circle cx="52" cy="43" r="5" fill="${palette.rose}"/><circle cx="70" cy="43" r="5" fill="${palette.amber}"/><circle cx="88" cy="43" r="5" fill="${palette.mint}"/>
        <rect x="532" y="26" width="450" height="80" rx="10" fill="#0d1117" stroke="${palette.line}"/>
        <rect x="532" y="122" width="216" height="80" rx="10" fill="#0d1117" stroke="${palette.line}"/>
        <rect x="766" y="122" width="216" height="80" rx="10" fill="#0d1117" stroke="${palette.line}"/>
        <text x="48" y="92" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">server component</text>
        <text x="48" y="120" font-family="ui-monospace, monospace" font-size="13" fill="${palette.mint}">→ static HTML</text>
        <text x="552" y="74" font-family="ui-monospace, monospace" font-size="13" fill="${palette.accent}">client islands</text>
      </g>`,
  },
  {
    file: "jwt",
    title: "JWT authentication, checked",
    kicker: ".NET · SECURITY · ASP.NET CORE",
    draw: `
      <g transform="translate(84 408)">
        <rect width="1010" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        ${["header", "payload", "signature"].map((label, i) => `<g transform="translate(${30 + i * 250} 52)"><rect width="220" height="54" rx="9" fill="#1b2430" stroke="${i === 2 ? palette.mint : palette.line}"/><text x="18" y="33" font-family="ui-monospace, monospace" font-size="14" fill="${i === 2 ? palette.mint : palette.muted}">${label}</text></g>`).join("")}
        <text x="30" y="154" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">validate issuer · audience · lifetime · signature</text>
        <rect x="30" y="176" width="948" height="8" rx="4" fill="#1b2430"/>
        <rect x="30" y="176" width="664" height="8" rx="4" fill="${palette.mint}"/>
      </g>`,
  },
  {
    file: "sql-plan",
    title: "Read the plan first",
    kicker: "SQL SERVER · EXECUTION PLANS · INDEXES",
    draw: `
      <g transform="translate(84 408)">
        <rect width="1010" height="230" rx="14" fill="#111922" stroke="${palette.line}"/>
        <rect x="30" y="40" width="220" height="54" rx="8" fill="#1b2430" stroke="${palette.amber}"/>
        <rect x="390" y="40" width="220" height="54" rx="8" fill="#1b2430" stroke="${palette.line}"/>
        <rect x="750" y="40" width="220" height="54" rx="8" fill="#1b2430" stroke="${palette.line}"/>
        <path d="M250 67 H390 M610 67 H750" stroke="${palette.muted}" stroke-width="2"/>
        <text x="54" y="74" font-family="ui-monospace, monospace" font-size="13" fill="${palette.amber}">INDEX SEEK</text>
        <text x="414" y="74" font-family="ui-monospace, monospace" font-size="13" fill="${palette.ink}">KEY LOOKUP</text>
        <text x="774" y="74" font-family="ui-monospace, monospace" font-size="13" fill="${palette.ink}">SORT</text>
        <text x="30" y="150" font-family="ui-monospace, monospace" font-size="13" fill="${palette.muted}">estimated rows 12 · actual rows 48,201</text>
        <rect x="30" y="176" width="948" height="10" rx="5" fill="#1b2430"/>
        <rect x="30" y="176" width="280" height="10" rx="5" fill="${palette.amber}"/>
      </g>`,
  },
];

for (const writing of writings) {
  await writeFile(path.join(root, "public/images/writing", `${writing.file}.svg`), projectCover(writing));
}

const avatar = `<svg xmlns="http://www.w3.org/2000/svg" width="680" height="680" viewBox="0 0 680 680">
  <rect width="680" height="680" fill="#0d1117"/>
  <circle cx="340" cy="340" r="292" fill="none" stroke="#30363d" stroke-width="2"/>
  <circle cx="340" cy="340" r="248" fill="#161b22" stroke="#7c8cff" stroke-width="3"/>
  <circle cx="508" cy="176" r="26" fill="#3fb950" stroke="#0d1117" stroke-width="8"/>
  <text x="340" y="408" text-anchor="middle" font-family="Georgia, serif" font-size="280" font-weight="700" fill="#e6edf3">A</text>
  <text x="340" y="556" text-anchor="middle" font-family="ui-monospace, monospace" font-size="28" letter-spacing="12" fill="#8b949e">ATSB</text>
</svg>`;
await writeFile(path.join(root, "public/images/avatar.svg"), avatar);

const iconColors = {
  csharp: "#68217a", dotnet: "#512bd4", aspnet: "#0b5394", angular: "#c3002f",
  typescript: "#3178c6", sql: "#cc2927", efcore: "#6b3fa0", azure: "#0078d4",
  powerbi: "#f2c811", fabric: "#0f6cbd", python: "#3572a5", javascript: "#f1e05a",
  jwt: "#3fb950", postman: "#ff6c37", devops: "#0078d4", blob: "#2f81f7",
  functions: "#f1e05a", fastapi: "#05998b", microservices: "#7c8cff", ai: "#f778ba",
  speech: "#d29922", datafactory: "#56d4dd",
};
const iconLabels = {
  csharp: "C#", dotnet: ".N", aspnet: "AS", angular: "NG", typescript: "TS",
  sql: "SQL", efcore: "EF", azure: "AZ", powerbi: "BI", fabric: "FB", python: "PY",
  javascript: "JS", jwt: "JW", postman: "PM", devops: "DO", blob: "BL",
  functions: "FN", fastapi: "FA", microservices: "MS", ai: "AI", speech: "SP",
  datafactory: "DF",
};
for (const [name, color] of Object.entries(iconColors)) {
  const label = iconLabels[name];
  const light = name === "powerbi" || name === "javascript" || name === "functions";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
    <rect width="48" height="48" rx="10" fill="${color}"/>
    <text x="24" y="29" text-anchor="middle" font-family="ui-monospace, monospace" font-size="${label.length > 2 ? 13 : 16}" font-weight="700" fill="${light ? "#1f2328" : "#ffffff"}">${label}</text>
  </svg>`;
  await writeFile(path.join(root, "public/icons", `${name}.svg`), svg);
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0d1117"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <defs>
    <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#30363d" stroke-width="1" opacity=".35"/></pattern>
  </defs>
  <rect x="56" y="56" width="1088" height="518" rx="24" fill="#0f151d" stroke="#30363d"/>
  <g transform="translate(96 96)">
    <rect width="64" height="64" rx="14" fill="#7c8cff"/>
    <text x="32" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#fff">A</text>
  </g>
  <text x="184" y="142" font-family="ui-monospace, monospace" font-size="22" fill="#8b949e" letter-spacing="4">ADHAVAN T S B</text>
  <text x="96" y="272" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#e6edf3">Full stack developer.</text>
  <text x="96" y="344" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#7c8cff">Useful data. Calm interfaces.</text>
  <text x="96" y="404" font-family="ui-monospace, monospace" font-size="22" fill="#8b949e">.NET · Angular · Azure · SQL Server · Fabric</text>
  <line x1="96" y1="456" x2="1104" y2="456" stroke="#30363d"/>
  <text x="96" y="516" font-family="ui-monospace, monospace" font-size="20" fill="#3fb950">Chennai, India</text>
  <text x="1104" y="516" text-anchor="end" font-family="ui-monospace, monospace" font-size="20" fill="#8b949e">github.com/ADHAVANTSB</text>
</svg>`;
await writeFile(path.join(root, "public/images/og-source.svg"), og);
await sharp(Buffer.from(og)).jpeg({ quality: 90 }).toFile(path.join(root, "public/images/og-image.jpg"));

await writeFile(
  path.join(root, "src/app/icon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#7c8cff"/><text x="32" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-weight="700" fill="#fff">A</text><circle cx="51" cy="13" r="6" fill="#3fb950"/></svg>`
);

console.log("Generated cover art, avatar, technology icons and social image.");
