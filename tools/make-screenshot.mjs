// Renders README screenshots from the real scene generator + artwork (no browser needed).
// Usage: node tools/make-screenshot.mjs > screenshots/composite.svg
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const Core = createRequire(import.meta.url)('../game/game-core.js');
globalThis.SpotCore = Core;
const app = readFileSync(new URL('../game/app.js', import.meta.url), 'utf8');
const art = app.slice(app.indexOf('const INK'), app.indexOf('/* ---------- persistent'));
const { sceneSVG } = new Function('Core', art + '; return { sceneSVG };')(Core);

function panel(puzzle, elements, name, x, y, w, foundCount) {
  let svg = sceneSVG(puzzle, elements, name)
    .replace(/<circle class="focus-ring"[^/]*\/>/g, '')
    .replace(/<g class="fx"><\/g><g class="markers"><\/g>/, '');
  const markers = puzzle.differences.slice(0, foundCount).map((d, i) =>
    `<g transform="translate(${d.x} ${d.y})"><circle r="52" fill="rgba(53,199,89,.14)" stroke="#35c759" stroke-width="6" stroke-dasharray="10 7"/><circle cx="40" cy="-40" r="17" fill="#35c759" stroke="#fff" stroke-width="3"/><text x="40" y="-32" fill="#fff" font-size="24" font-weight="900" text-anchor="middle" font-family="sans-serif">${i + 1}</text></g>`).join('');
  svg = svg.replace('</svg>', markers + '</svg>');
  const h = w * 0.75;
  return `<defs><clipPath id="clip-${name}-${x}-${y}"><rect x="${x + 14}" y="${y + 54}" width="${w - 28}" height="${h - 40}" rx="16"/></clipPath></defs>
  <g transform="translate(${x} ${y})"><rect width="${w}" height="${h + 54}" rx="24" fill="#ffffff"/>
    <rect x="16" y="13" width="128" height="30" rx="15" fill="${name === 'original' ? '#4d96ff' : '#ff5d73'}"/>
    <text x="80" y="34" fill="#fff" font-size="16" font-weight="900" text-anchor="middle" font-family="sans-serif">${name.toUpperCase()}</text>
    <g clip-path="url(#clip-${name}-${x}-${y})" transform="translate(${-x} ${-y})"><g transform="translate(${x + 14} ${y + 54}) scale(${ (w - 28) / 800 })">${svg.replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>')}</g></g></g>`;
}

if (process.argv[2] === 'montage') {
  const picks = [2, 8, 14, 19];
  const cells = picks.map((idx, i) => {
    const p = Core.generatePuzzle(idx, 'montage-' + idx);
    const x = 40 + (i % 2) * 780, y = 120 + Math.floor(i / 2) * 620;
    return panel(p, p.changed, 'changed', x, y, 740, 0) +
      `<text x="${x + 370}" y="${y - 18}" font-size="30" font-weight="900" fill="#232946" text-anchor="middle" font-family="sans-serif">${idx + 1}. ${p.sceneName} · ${p.differences.length} differences</text>`;
  }).join('');
  console.log(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1400" viewBox="0 0 1600 1400"><rect width="1600" height="1400" fill="#eef4ff"/><text x="800" y="66" font-size="44" font-weight="900" fill="#232946" text-anchor="middle" font-family="sans-serif">20 procedurally generated scenes</text>${cells}</svg>`);
  process.exit(0);
}

const p1 = Core.generatePuzzle(0, 'classic-screenshot-0');
const modes = Object.values(Core.MODES).map((m, i) =>
  `<g transform="translate(${40 + i * 254} 168)"><rect width="238" height="64" rx="16" fill="${i === 0 ? '#fff5f7' : '#ffffff'}" stroke="${i === 0 ? '#ff5d73' : '#e3e7f5'}" stroke-width="3"/>
   <text x="18" y="30" font-size="19" font-weight="900" fill="#232946" font-family="sans-serif">${m.name}</text>
   <text x="18" y="52" font-size="13" fill="#5b6285" font-family="sans-serif">${m.blurb}</text></g>`).join('');
const out = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1120" viewBox="0 0 1600 1120">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf0ff"/><stop offset=".5" stop-color="#e3f2ff"/><stop offset="1" stop-color="#eafff1"/></linearGradient></defs>
<rect width="1600" height="1120" fill="url(#bg)"/>
<text x="40" y="82" font-size="62" font-weight="900" fill="#232946" font-family="sans-serif">The Difference Detective</text>
<text x="42" y="128" font-size="25" fill="#5b6285" font-family="sans-serif">20 tiny worlds · 220 sneaky differences · 6 ways to play</text>
${modes}
<g font-family="sans-serif">
<rect x="40" y="252" width="1520" height="74" rx="18" fill="#ffffff"/>
<text x="64" y="282" font-size="14" font-weight="900" fill="#5b6285">CLASSIC · SCENE 1 OF 20</text>
<text x="64" y="314" font-size="27" font-weight="900" fill="#232946">1 · Sunny Garden</text>
<text x="560" y="282" font-size="14" font-weight="900" fill="#5b6285">FOUND</text>
<text x="560" y="314" font-size="27" font-weight="900" fill="#232946">3 / ${p1.differences.length}</text>
<text x="760" y="282" font-size="14" font-weight="900" fill="#5b6285">SCORE</text>
<text x="760" y="314" font-size="27" font-weight="900" fill="#232946">360</text>
<text x="900" y="314" font-size="19" font-weight="900" fill="#f08c00">Combo ×3</text>
<text x="1180" y="282" font-size="14" font-weight="900" fill="#5b6285">TIME</text>
<text x="1180" y="314" font-size="27" font-weight="900" fill="#232946">1:47</text>
<rect x="1340" y="266" width="196" height="48" rx="14" fill="#ffb340"/>
<text x="1438" y="298" font-size="20" font-weight="900" fill="#5c3a00" text-anchor="middle">Hint 3</text>
</g>
${panel(p1, p1.original, 'original', 40, 348, 744, 3)}
${panel(p1, p1.changed, 'changed', 816, 348, 744, 3)}
<text x="800" y="1032" font-size="22" font-weight="700" fill="#5b6285" text-anchor="middle" font-family="sans-serif">Magnifier · blink-compare · reveal wipe · casebook · achievements · stars saved on device</text>
</svg>`;
console.log(out);
