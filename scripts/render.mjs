import fs from "fs";
import path from "path";

// Load data config
const configPath = path.join(process.cwd(), "data", "config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));

// Helper untuk escape karakter XML agar tidak error di SVG
function cleanXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// -------------------------------------------------------------
// 1. GENERATOR HERO BANNER (SVG Header Profil)
// -------------------------------------------------------------
function generateHeroSvg(themeName) {
  const colors = config.theme[themeName];
  const width = 800;
  const height = 230;

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    .title { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 26px; font-weight: bold; fill: ${colors.primary}; }
    .subtitle { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 14px; fill: ${colors.accent}; }
    .motto { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 12px; fill: ${colors.subtext}; font-style: italic; }
    .chip-bg { fill: ${colors.cardBg}; stroke: ${colors.border}; stroke-width: 1; }
    .chip-label { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 11px; fill: ${colors.subtext}; }
    .chip-val { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 12px; font-weight: 600; fill: ${colors.text}; }
  </style>

  <!-- Card Background -->
  <rect width="${width}" height="${height}" rx="12" fill="${colors.bg}" stroke="${colors.border}" stroke-width="1.5"/>
  
  <!-- Decorative Header Line -->
  <line x1="30" y1="30" x2="${width - 30}" y2="30" stroke="${colors.border}" stroke-dasharray="4 4" />

  <!-- Hero Titles -->
  <text x="35" y="70" class="title">${cleanXml(config.name)} ── ${cleanXml(config.username)}</text>
  <text x="35" y="98" class="subtitle">// ${cleanXml(config.subtitle)}</text>
  <text x="35" y="122" class="motto">${cleanXml(config.motto)}</text>

  <!-- Chips / Metrics Grid -->
  <g transform="translate(35, 145)">
    ${config.stats
      .map((stat, i) => {
        const xPos = i * 180;
        return `
      <g transform="translate(${xPos}, 0)">
        <rect width="170" height="52" rx="8" class="chip-bg"/>
        <text x="12" y="20" class="chip-label">${cleanXml(stat.label)}</text>
        <text x="12" y="38" class="chip-val">${cleanXml(stat.value)}</text>
      </g>`;
      })
      .join("")}
  </g>
</svg>`;
}

// -------------------------------------------------------------
// 2. GENERATOR PROJECT CARDS (SVG Bento Grid)
// -------------------------------------------------------------
function generateProjectsSvg(themeName) {
  const colors = config.theme[themeName];
  const width = 800;
  const height = 180;
  const cardWidth = 240;

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    .section-title { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 14px; font-weight: bold; fill: ${colors.primary}; }
    .card-bg { fill: ${colors.bg}; stroke: ${colors.border}; stroke-width: 1; }
    .proj-title { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 14px; font-weight: bold; fill: ${colors.primary}; }
    .proj-desc { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 11px; fill: ${colors.text}; }
    .proj-lang { font-family: 'JetBrains Mono', monospace, sans-serif; font-size: 10px; fill: ${colors.accent}; }
  </style>

  <!-- Section Title -->
  <text x="5" y="20" class="section-title">⛩️ // featured works</text>

  <!-- Render Cards -->
  <g transform="translate(0, 35)">
    ${config.projects
      .map((proj, i) => {
        const xPos = i * (cardWidth + 15);
        return `
      <g transform="translate(${xPos}, 0)">
        <rect width="${cardWidth}" height="135" rx="10" class="card-bg"/>
        <text x="16" y="32" class="proj-title">${cleanXml(proj.title)}</text>
        <text x="16" y="60" class="proj-desc">${cleanXml(proj.desc.substring(0, 35))}</text>
        <text x="16" y="78" class="proj-desc">${cleanXml(proj.desc.substring(35))}</text>
        <text x="16" y="112" class="proj-lang">▸ ${cleanXml(proj.lang)}</text>
      </g>`;
      })
      .join("")}
  </g>
</svg>`;
}

// -------------------------------------------------------------
// EKSEKUSI RENDER & WRITE KE FILE ASSETS
// -------------------------------------------------------------
const assetsDir = path.join(process.cwd(), "assets");
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Render versi Dark & Light
["dark", "light"].forEach((theme) => {
  fs.writeFileSync(
    path.join(assetsDir, `hero-${theme}.svg`),
    generateHeroSvg(theme),
  );
  fs.writeFileSync(
    path.join(assetsDir, `projects-${theme}.svg`),
    generateProjectsSvg(theme),
  );
  console.log(
    `✅ Success: Generated hero-${theme}.svg & projects-${theme}.svg`,
  );
});

console.log("✨ All profile SVGs rendered successfully!");
