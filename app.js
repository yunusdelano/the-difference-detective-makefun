'use strict';
const Core = window.SpotCore;
const $ = id => document.getElementById(id);
const INK = '#232946';

/* ---------- object artwork (all procedural SVG, no external assets) ---------- */
function drawObject(el) {
  const c = el.color, v = el.variant;
  const face = `<circle cx="-11" cy="-4" r="4.5" fill="${INK}"/><circle cx="11" cy="-4" r="4.5" fill="${INK}"/><path d="M-9 8 Q0 16 9 8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="-22" cy="6" r="6" fill="#ffb3c6" opacity=".8"/><circle cx="22" cy="6" r="6" fill="#ffb3c6" opacity=".8"/>`;
  let body = '';
  switch (el.type) {
    case 'sun': body = Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<line x1="${Math.cos(a)*40}" y1="${Math.sin(a)*40}" x2="${Math.cos(a)*56}" y2="${Math.sin(a)*56}" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`}).join('') + `<circle r="38" fill="${c}" stroke="${INK}" stroke-width="4"/>${face}`; break;
    case 'cloud': body = `<path d="M-48 22 a24 24 0 0 1 6-47 a30 30 0 0 1 56-8 a22 22 0 0 1 34 20 a20 20 0 0 1-8 35 Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${face}`; break;
    case 'moon': body = `<path d="M30 -46 A52 52 0 1 0 30 46 A40 40 0 1 1 30 -46Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="-16" cy="-14" r="5" fill="${INK}"/><path d="M-24 10 Q-14 18 -4 10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'star': body = `<path d="M0 -54 L14 -18 L52 -16 L22 8 L32 46 L0 24 L-32 46 L-22 8 L-52 -16 L-14 -18Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${face}`; break;
    case 'planet': body = `<ellipse cx="0" cy="12" rx="58" ry="16" fill="none" stroke="${c}" stroke-width="9"/><circle r="38" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="-14" cy="-12" r="9" fill="#ffffff88"/><circle cx="16" cy="14" r="7" fill="#ffffff66"/>${face}`; break;
    case 'rocket': body = `<path d="M0 -58 C26 -30 30 8 18 34 L-18 34 C-30 8 -26 -30 0 -58Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cy="-12" r="13" fill="#bde8ff" stroke="${INK}" stroke-width="4"/><path d="M-18 22 L-42 50 L-14 44Z M18 22 L42 50 L14 44Z" fill="#ff8c42" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-10 38 Q0 62 10 38Z" fill="#ffd93d"/>`; break;
    case 'bird': body = `<ellipse rx="40" ry="30" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="30" cy="-20" r="19" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M47 -22 L68 -15 L47 -7Z" fill="#ffb340" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-34 -4 L-62 -20 L-52 8 L-64 22 L-32 16Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="-4" cy="4" rx="20" ry="13" fill="#ffffff77"/><circle cx="35" cy="-24" r="4.5" fill="${INK}"/>`; break;
    case 'butterfly': body = `<ellipse cx="-30" cy="-16" rx="28" ry="20" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(-28 -30 -16)"/><ellipse cx="30" cy="-16" rx="28" ry="20" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(28 30 -16)"/><ellipse cx="-26" cy="20" rx="22" ry="16" fill="${c}" opacity=".75" stroke="${INK}" stroke-width="4"/><ellipse cx="26" cy="20" rx="22" ry="16" fill="${c}" opacity=".75" stroke="${INK}" stroke-width="4"/><rect x="-7" y="-30" width="14" height="62" rx="7" fill="${INK}"/><path d="M-4 -30 Q-22 -52 -34 -50 M4 -30 Q22 -52 34 -50" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'bee': body = `<ellipse cx="-8" cy="-34" rx="24" ry="14" fill="#dff4ff" stroke="${INK}" stroke-width="3" transform="rotate(-24 -8 -34)"/><ellipse rx="42" ry="32" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-16 -29 V29 M8 -31 V31" stroke="${INK}" stroke-width="10"/><circle cx="26" cy="-8" r="4.5" fill="${INK}"/><path d="M18 8 Q28 15 36 7" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'kite': body = `<path d="M0 -56 L40 -6 L0 50 L-40 -6Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -56 V50 M-40 -6 H40" stroke="#ffffffaa" stroke-width="4"/><path d="M0 50 Q-18 68 4 80" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-8 64 l14 6 l-12 8Z" fill="#ff5d73"/>`; break;
    case 'balloon': body = `<ellipse cy="-14" rx="38" ry="44" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-38 -14 H38 M0 -58 V30" stroke="#ffffff88" stroke-width="5"/><path d="M-8 30 L-14 52 M8 30 L14 52" stroke="${INK}" stroke-width="3"/><rect x="-17" y="50" width="34" height="24" rx="5" fill="#b07a45" stroke="${INK}" stroke-width="4"/>`; break;
    case 'rainbow': body = `<path d="M-56 34 A56 56 0 0 1 56 34" fill="none" stroke="#ff5d73" stroke-width="13"/><path d="M-42 34 A42 42 0 0 1 42 34" fill="none" stroke="${c}" stroke-width="13"/><path d="M-28 34 A28 28 0 0 1 28 34" fill="none" stroke="#ffd93d" stroke-width="13"/><ellipse cx="-52" cy="36" rx="24" ry="15" fill="#fff" stroke="${INK}" stroke-width="3"/><ellipse cx="52" cy="36" rx="24" ry="15" fill="#fff" stroke="${INK}" stroke-width="3"/>`; break;
    case 'tree': body = `<rect x="-9" y="16" width="18" height="42" rx="6" fill="#8a5a33" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-24" r="38" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="-32" cy="2" r="27" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="32" cy="2" r="27" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="-16" cy="-18" r="6" fill="#ff5d73"/><circle cx="18" cy="-34" r="6" fill="#ff5d73"/><circle cx="8" cy="4" r="6" fill="#ff5d73"/>`; break;
    case 'bush': body = `<circle cx="-30" cy="12" r="26" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-8" r="34" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="32" cy="12" r="26" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="-14" cy="-12" r="6" fill="#fff"/><circle cx="18" cy="6" r="6" fill="#ffd93d"/><circle cx="-30" cy="18" r="5" fill="#ff8fab"/>`; break;
    case 'flower': body = `<path d="M0 58 V6" stroke="#2e9e5b" stroke-width="8" stroke-linecap="round"/><path d="M0 34 Q-30 22 -34 44 Q-12 50 0 34Z" fill="#6bcb77" stroke="${INK}" stroke-width="3"/>` + Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return `<circle cx="${Math.cos(a)*26}" cy="${-22+Math.sin(a)*26}" r="19" fill="${c}" stroke="${INK}" stroke-width="3.5"/>`}).join('') + `<circle cy="-22" r="17" fill="#ffd93d" stroke="${INK}" stroke-width="4"/><circle cx="-5" cy="-25" r="3" fill="${INK}"/><circle cx="6" cy="-25" r="3" fill="${INK}"/><path d="M-5 -16 Q0 -11 6 -16" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; break;
    case 'mushroom': body = `<path d="M-52 2 A52 44 0 0 1 52 2 Q26 14 0 6 Q-26 14 -52 2Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="-24" cy="-22" r="9" fill="#fff"/><circle cx="16" cy="-32" r="7" fill="#fff"/><circle cx="30" cy="-8" r="6" fill="#fff"/><path d="M-20 8 H20 L26 54 Q0 64 -26 54Z" fill="#fff1d6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${face.replaceAll('cy="-4"','cy="26"').replace('M-9 8','M-9 38').replace('Q0 16 9 8','Q0 46 9 38')}`; break;
    case 'house': body = `<rect x="-42" y="-6" width="84" height="62" rx="6" fill="#fff6e8" stroke="${INK}" stroke-width="4"/><path d="M-54 -4 L0 -52 L54 -4Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="24" y="-44" width="15" height="28" fill="#c9ced6" stroke="${INK}" stroke-width="3"/><rect x="-13" y="16" width="26" height="40" rx="11" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="7" cy="37" r="3.5" fill="#ffd93d"/><rect x="-36" y="8" width="19" height="19" rx="4" fill="#bde8ff" stroke="${INK}" stroke-width="3"/><rect x="19" y="8" width="19" height="19" rx="4" fill="#bde8ff" stroke="${INK}" stroke-width="3"/>`; break;
    case 'castle': body = `<rect x="-46" y="-18" width="92" height="74" fill="#e8e4f5" stroke="${INK}" stroke-width="4"/><rect x="-58" y="-46" width="30" height="102" fill="#d8d2ee" stroke="${INK}" stroke-width="4"/><rect x="28" y="-46" width="30" height="102" fill="#d8d2ee" stroke="${INK}" stroke-width="4"/><path d="M-62 -46 L-43 -74 L-24 -46Z M24 -46 L43 -74 L62 -46Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M43 -74 V-92 M43 -92 L64 -85 L43 -77" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-16 56 V22 A16 16 0 0 1 16 22 V56Z" fill="${c}" stroke="${INK}" stroke-width="4"/><rect x="-8" y="-34" width="16" height="22" rx="7" fill="#ffd93d" stroke="${INK}" stroke-width="3"/>`; break;
    case 'car': body = `<path d="M-56 22 L-48 -6 Q-46 -16 -32 -18 L-16 -40 Q-12 -47 0 -47 H24 Q34 -47 42 -36 L54 -18 Q64 -14 64 0 V22Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -40 L-24 -18 H8 V-40Z M16 -40 V-18 H44 L32 -40Z" fill="#bde8ff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="-32" cy="28" r="16" fill="${INK}"/><circle cx="38" cy="28" r="16" fill="${INK}"/><circle cx="-32" cy="28" r="7" fill="#fff"/><circle cx="38" cy="28" r="7" fill="#fff"/><circle cx="58" cy="4" r="6" fill="#ffd93d"/>`; break;
    case 'lamp': body = `<rect x="-5" y="-8" width="10" height="64" fill="${INK}"/><path d="M-30 58 H30" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cy="-34" r="27" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cy="-34" r="38" fill="${c}" opacity=".22"/><path d="M-14 -58 Q0 -72 14 -58" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${face.replaceAll('cy="-4"','cy="-38"').replace('M-9 8','M-9 -26').replace('Q0 16 9 8','Q0 -18 9 -26')}`; break;
    case 'boat': body = `<path d="M-58 18 H58 L40 52 H-34Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-4" y="-56" width="8" height="76" fill="#8a5a33"/><path d="M4 -54 L46 12 H4Z" fill="#ffffff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-4 -44 L-38 12 H-4Z" fill="${c}" opacity=".65" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -56 L26 -48 L0 -39" fill="#ff5d73" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="-24" cy="34" r="6" fill="#fff"/><circle cx="2" cy="34" r="6" fill="#fff"/><circle cx="28" cy="34" r="6" fill="#fff"/>`; break;
    case 'lighthouse': body = `<path d="M-24 58 L-14 -34 H16 L26 58Z" fill="#ffffff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-20 8 H22 L24 30 H-22Z M-16 -22 H18 L19 -4 H-17Z" fill="${c}"/><rect x="-18" y="-56" width="38" height="24" rx="5" fill="#ffd93d" stroke="${INK}" stroke-width="4"/><path d="M-24 -56 L1 -76 L26 -56Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M20 -46 L62 -60 L62 -30Z" fill="#ffd93d" opacity=".45"/>`; break;
    case 'fish': body = `<path d="M-52 0 Q-18 -40 28 -26 Q58 -12 58 0 Q58 12 28 26 Q-18 40 -52 0Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-48 0 L-72 -28 Q-64 0 -72 28Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-8 -30 Q4 0 -8 30" fill="none" stroke="#ffffff99" stroke-width="7"/><circle cx="34" cy="-8" r="5" fill="${INK}"/><path d="M40 8 Q48 13 54 7" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><circle cx="66" cy="-34" r="7" fill="#dff4ff" stroke="${INK}" stroke-width="2.5"/><circle cx="52" cy="-50" r="5" fill="#dff4ff" stroke="${INK}" stroke-width="2.5"/>`; break;
    case 'anchor': body = `<circle cy="-44" r="13" fill="none" stroke="${c}" stroke-width="9"/><path d="M0 -31 V48 M-34 -14 H34" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M-48 16 A52 52 0 0 0 48 16" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M-48 16 L-62 34 L-34 34Z M48 16 L62 34 L34 34Z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`; break;
    case 'shell': body = `<path d="M0 52 L-50 -6 A54 54 0 0 1 50 -6Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0 52 L-30 -34 M0 52 V-46 M0 52 L30 -34" stroke="#ffffff99" stroke-width="6"/><circle cy="18" r="13" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`; break;
    case 'rock': body = `<path d="M-54 42 L-38 -18 L-6 -44 L34 -30 L56 18 L44 42Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-38 -18 L-4 6 L34 -30 M-4 6 L6 42" fill="none" stroke="#ffffff77" stroke-width="5"/>${face}`; break;
    case 'cactus': body = `<rect x="-17" y="-56" width="34" height="112" rx="17" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-17 -18 H-40 V-42 M17 4 H42 V-26" fill="none" stroke="${c}" stroke-width="21" stroke-linecap="round"/><path d="M-17 -18 H-40 V-42 M17 4 H42 V-26" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".35"/><circle cy="-62" r="11" fill="#ff8fab" stroke="${INK}" stroke-width="3"/>${face}`; break;
    case 'tent': body = `<path d="M0 -58 L62 52 H-62Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -58 L24 52 H-24Z" fill="#fff6e8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -20 L13 52 H-13Z" fill="${INK}"/><path d="M0 -58 V-76 M0 -76 L24 -68 L0 -60" fill="#ff5d73" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`; break;
    case 'snowman': body = `<circle cy="30" r="36" fill="#ffffff" stroke="${INK}" stroke-width="4"/><circle cy="-26" r="27" fill="#ffffff" stroke="${INK}" stroke-width="4"/><circle cx="-9" cy="-32" r="4" fill="${INK}"/><circle cx="9" cy="-32" r="4" fill="${INK}"/><path d="M0 -24 L26 -18 L0 -13Z" fill="#ff8c42" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><rect x="-26" y="-62" width="52" height="11" rx="5" fill="${c}" stroke="${INK}" stroke-width="3"/><rect x="-17" y="-88" width="34" height="28" rx="4" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M-24 16 Q0 28 24 16 L20 34 Q0 44 -20 34Z" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cy="44" r="4.5" fill="${INK}"/>`; break;
    case 'pumpkin': body = `<ellipse rx="52" ry="42" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-26 -38 Q-38 0 -26 38 M26 -38 Q38 0 26 38" fill="none" stroke="#00000033" stroke-width="5"/><path d="M-4 -42 Q-2 -60 12 -64" fill="none" stroke="#2e9e5b" stroke-width="9" stroke-linecap="round"/><path d="M-28 -8 L-12 -16 L-10 2Z M28 -8 L12 -16 L10 2Z" fill="${INK}"/><path d="M-28 18 L-14 10 L-4 22 L8 10 L18 22 L30 14 L24 30 Q0 40 -24 30Z" fill="${INK}"/>`; break;
    case 'gift': body = `<rect x="-44" y="-16" width="88" height="68" rx="7" fill="${c}" stroke="${INK}" stroke-width="4"/><rect x="-52" y="-34" width="104" height="24" rx="7" fill="${c}" stroke="${INK}" stroke-width="4"/><rect x="-9" y="-34" width="18" height="86" fill="#ffd93d"/><ellipse cx="-20" cy="-48" rx="20" ry="13" fill="none" stroke="#ffd93d" stroke-width="8" transform="rotate(-24 -20 -48)"/><ellipse cx="20" cy="-48" rx="20" ry="13" fill="none" stroke="#ffd93d" stroke-width="8" transform="rotate(24 20 -48)"/>`; break;
    case 'crown': body = `<path d="M-56 38 L-48 -30 L-18 2 L0 -48 L20 2 L48 -30 L56 38Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-56" y="38" width="112" height="17" rx="7" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="-30" cy="22" r="8" fill="#ff5d73"/><circle cy="12" r="9" fill="#4d96ff"/><circle cx="30" cy="22" r="8" fill="#6bcb77"/><circle cx="-48" cy="-38" r="8" fill="#ffd93d"/><circle cy="-56" r="9" fill="#ffd93d"/><circle cx="48" cy="-38" r="8" fill="#ffd93d"/>`; break;
    case 'gem': body = `<path d="M-34 -40 H34 L58 -8 L0 56 L-58 -8Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-58 -8 H58 M-34 -40 L-16 -8 L0 56 M34 -40 L16 -8 L0 56 M-16 -8 H16" fill="none" stroke="#ffffff99" stroke-width="4"/><path d="M-38 -24 L-24 -34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`; break;
    case 'potion': body = `<circle cy="14" r="42" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-15 -22 V-48 H15 V-22" fill="#dff4ff" stroke="${INK}" stroke-width="4"/><rect x="-19" y="-62" width="38" height="16" rx="5" fill="#b07a45" stroke="${INK}" stroke-width="3.5"/><circle cx="-16" cy="24" r="8" fill="#ffffff88"/><circle cx="14" cy="36" r="6" fill="#ffffff88"/><circle cx="18" cy="2" r="5" fill="#ffffff88"/>${face}`; break;
    case 'umbrella': body = `<path d="M-62 2 A62 54 0 0 1 62 2 Q46 -12 31 2 Q16 -12 0 2 Q-16 -12 -31 2 Q-46 -12 -62 2Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -52 V44 Q0 62 -18 58" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 -52 L-31 0 M0 -52 L31 0" stroke="#ffffff88" stroke-width="5"/>`; break;
    default: body = `<circle r="42" fill="${c}" stroke="${INK}" stroke-width="4"/>${face}`;
  }
  // Variant = visible pattern change (spots / zigzag), distinct for every variant value.
  let pattern = '';
  if (v === 1) pattern = `<g fill="#ffffff" opacity=".85"><circle cx="-28" cy="46" r="5.5"/><circle cx="0" cy="52" r="5.5"/><circle cx="28" cy="46" r="5.5"/></g>`;
  if (v === 2) pattern = `<path d="M-40 50 L-27 38 L-13 50 L0 38 L13 50 L27 38 L40 50" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linejoin="round" opacity=".9"/>`;
  const hat = el.accessory ? `<g transform="translate(16 -50) rotate(14)"><path d="M0 -34 L22 12 H-22Z" fill="#ff5d73" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><circle cy="-38" r="9" fill="#ffd93d" stroke="${INK}" stroke-width="3"/><path d="M-13 -8 H13" stroke="#fff" stroke-width="6"/></g>` : '';
  return body + pattern + hat;
}

function sceneSVG(puzzle, elements, panel, interactive) {
  const t = puzzle.theme, gid = 'g-' + panel + '-' + puzzle.sceneIndex + '-' + puzzle.seed;
  const specks = puzzle.specks.map(s => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#ffffff" opacity="${s.o}"/>`).join('');
  const objs = elements.filter(e => !e.removed).map(e => `
    <g class="obj" ${interactive === false ? 'aria-hidden="true"' : `tabindex="0" role="button" data-id="${e.id}" aria-label="Check the ${e.type}"`}
       transform="translate(${e.x} ${e.y}) scale(${(e.flipped ? -e.scale : e.scale)} ${e.scale})">
      <circle class="focus-ring" r="64"/>
      ${e.y >= 170 ? '<ellipse cx="0" cy="60" rx="46" ry="9" fill="#232946" opacity=".13"/>' : ''}
      <g class="${e.y < 170 ? 'bob' : ''}" style="animation-delay:${(e.x % 17) / 6}s">${drawObject(e)}</g>
    </g>`).join('');
  // Decorative layer: derived only from the shared puzzle seed/specks, so it is
  // pixel-identical in both panels and can never masquerade as a difference.
  const phase = (puzzle.sceneIndex * 53) % 160;
  const distantClouds = puzzle.specks.slice(0, 4).map((sp, i) =>
    `<g fill="#ffffff" opacity=".20"><ellipse cx="${90 + ((sp.x + phase) % 620)}" cy="${52 + i * 34}" rx="${64 + sp.r * 9}" ry="17"/><ellipse cx="${130 + ((sp.x + phase) % 620)}" cy="${42 + i * 34}" rx="42" ry="14"/></g>`).join('');
  const tufts = puzzle.specks.slice(24, 46).map((sp, i) => {
    const gx = 24 + (sp.x % 752), gy = 468 + (sp.y % 118);
    return `<g stroke="${t.ground2}" stroke-width="3.5" stroke-linecap="round" opacity=".55" fill="none">
      <path d="M${gx} ${gy} q-3 -13 -9 -18 M${gx} ${gy} q0 -15 3 -21 M${gx} ${gy} q4 -12 11 -16"/></g>
      ${i % 3 === 0 ? `<circle cx="${gx + 14}" cy="${gy - 6}" r="4" fill="${i % 2 ? '#ff8fab' : '#ffd93d'}" opacity=".8"/>` : ''}`;
  }).join('');
  const pebbles = puzzle.specks.slice(10, 22).map(sp =>
    `<ellipse cx="${30 + (sp.x % 740)}" cy="${486 + (sp.y % 100)}" rx="${7 + sp.r * 2}" ry="4.5" fill="#ffffff" opacity=".28"/>`).join('');
  return `<svg viewBox="0 0 ${Core.W} ${Core.H}" role="group" aria-label="${puzzle.sceneName} ${panel} picture" data-panel="${panel}">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient></defs>
    <rect width="${Core.W}" height="${Core.H}" fill="url(#${gid})"/>
    ${specks}
    ${distantClouds}
    <ellipse cx="${90 + phase}" cy="470" rx="330" ry="130" fill="${t.hill}"/>
    <ellipse cx="${730 - phase}" cy="486" rx="320" ry="140" fill="${t.hill}" opacity=".75"/>
    ${[0,1,2,3].map(i => `<path d="M0 ${196 + i * 110} Q200 ${168 + i * 110} 400 ${192 + i * 110} T800 ${186 + i * 110} V600 H0Z" fill="${i % 2 ? t.ground : t.hill}" opacity="${0.34 + i * 0.16}"/>`).join('')}
    <path d="M0 452 Q200 414 400 448 T800 442 V600 H0Z" fill="${t.ground}"/>
    <path d="M0 520 Q220 488 430 516 T800 510 V600 H0Z" fill="${t.ground2}" opacity=".8"/>
    <path d="M${300 + phase} 600 Q${360 + phase} 512 ${330 + phase} 448 Q${315 + phase} 412 ${350 + phase} 384" fill="none" stroke="#ffffff" stroke-width="42" stroke-linecap="round" opacity=".16"/>
    ${pebbles}
    ${tufts}
    ${puzzle.specks.slice(0, 26).map(s => `<circle cx="${s.x}" cy="${330 + (s.y % 250)}" r="${s.r + 1.5}" fill="#ffffff" opacity="${s.o * 0.55}"/>`).join('')}
    ${objs}
    <g class="fx"></g><g class="markers"></g>
  </svg>`;
}

/* ---------- persistent progress ---------- */
const SAVE_KEY = 'difference-detective-v1';
const SAVE_DEFAULTS = () => ({ stars: {}, bestScore: 0, casebook: [], achievements: [], stats: { found: 0, bestCombo: 0, flawless: 0, scenes: 0, marathonBest: 0 } });
let save = SAVE_DEFAULTS();
try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw), base = SAVE_DEFAULTS();
    save = Object.assign(base, parsed);
    save.stats = Object.assign(SAVE_DEFAULTS().stats, parsed.stats || {});
    if (!Array.isArray(save.casebook)) save.casebook = [];
    if (!Array.isArray(save.achievements)) save.achievements = [];
    if (!save.stars || typeof save.stars !== 'object') save.stars = {};
  }
} catch (e) { /* private mode */ }
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ } }

const ACHIEVEMENTS = [
  { id: 'first', icon: '🔎', name: 'First Clue', desc: 'Find your first difference', test: s => s.stats.found >= 1 },
  { id: 'combo5', icon: '🔥', name: 'Combo ×5', desc: 'Chain 5 correct finds', test: s => s.stats.bestCombo >= 5 },
  { id: 'flawless', icon: '✨', name: 'Flawless', desc: 'Clear a scene with no mistakes', test: s => s.stats.flawless >= 1 },
  { id: 'fifty', icon: '📓', name: 'Casebook Pro', desc: 'File 50 finds in the casebook', test: s => s.stats.found >= 50 },
  { id: 'ten-scenes', icon: '🗺️', name: 'World Traveller', desc: 'Complete 10 scenes', test: s => s.stats.scenes >= 10 },
  { id: 'all-stars', icon: '⭐', name: 'Star Collector', desc: 'Earn 30 stars across scenes', test: s => Object.values(s.stars).reduce((a, b) => a + b, 0) >= 30 },
  { id: 'marathon5', icon: '🏃', name: 'Marathoner', desc: 'Survive 5 Marathon scenes', test: s => s.stats.marathonBest >= 5 },
];

/* ---------- sound (synthesised, no assets) ---------- */
let audioCtx = null, soundOn = true;
function beep(freq, dur, type, delay) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t0 = audioCtx.currentTime + (delay || 0);
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.14, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g).connect(audioCtx.destination); o.start(t0); o.stop(t0 + dur);
  } catch (e) { /* no audio */ }
}
const sfx = {
  good: streak => { beep(660 + Math.min(streak, 8) * 60, .16, 'triangle'); beep(990 + Math.min(streak, 8) * 60, .2, 'sine', .07); },
  bad: () => beep(170, .22, 'sawtooth'),
  hint: () => { beep(880, .12, 'sine'); beep(1174, .16, 'sine', .1); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => beep(f, .24, 'triangle', i * .11)),
  lose: () => [392, 330, 262].forEach((f, i) => beep(f, .26, 'triangle', i * .13)),
};

/* ---------- game state ---------- */
const state = {
  mode: Core.MODES.classic, queue: [], pos: 0, runSeed: 1,
  score: 0, streak: 0, lives: Infinity,
  puzzle: null, found: [], mistakes: 0, hintsLeft: 3, hintsUsed: 0,
  timeLeft: 0, totalTime: 0, elapsed: 0, paused: false, over: false, timerId: null, lastTick: 0,
  marathonCount: 0,
};

function announce(msg) { $('liveRegion').textContent = msg; $('sceneTitle').textContent = msg; }
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

function startMode(modeId, startScene) {
  state.mode = Core.MODES[modeId];
  state.score = 0; state.streak = 0; state.marathonCount = 0;
  state.lives = state.mode.lives;
  state.runSeed = Date.now() % 100000000;
  if (modeId === 'daily') {
    const now = new Date();
    const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    state.queue = Core.dailyQueue(today); state.pos = 0; state.dailyDate = today;
  } else if (modeId === 'marathon') {
    state.queue = []; state.pos = 0;
  } else {
    state.queue = Core.SCENES.map(s => s.index);
    state.pos = startScene || 0;
  }
  renderModes();
  loadScene();
}

function currentSceneIndex() {
  if (state.mode.id === 'marathon') return state.marathonCount % Core.SCENES.length;
  return state.queue[state.pos];
}

function loadScene() {
  const sceneIndex = currentSceneIndex();
  let seed, diffOverride;
  if (state.mode.id === 'daily') seed = 'daily-' + state.dailyDate + '-' + sceneIndex;
  else if (state.mode.id === 'marathon') { seed = 'marathon-' + state.runSeed + '-' + state.marathonCount; diffOverride = Math.min(14, 8 + Math.floor(state.marathonCount / 2)); }
  else seed = state.mode.id + '-' + state.runSeed + '-' + sceneIndex;

  state.puzzle = Core.generatePuzzle(sceneIndex, seed, diffOverride);
  state.found = []; state.mistakes = 0; state.hintsUsed = 0; state.streak = 0;
  state.hintsLeft = state.mode.hints;
  if (state.mode.id === 'detective') state.lives = state.mode.lives;
  state.totalTime = state.mode.timePerDiff ? Math.round(state.puzzle.differences.length * state.mode.timePerDiff) : 0;
  state.timeLeft = state.totalTime; state.elapsed = 0;
  state.paused = false; state.over = false;
  state.sceneStartScore = state.score;
  state.saveSnapshot = { stats: { ...save.stats }, casebook: save.casebook.slice() };
  $('pauseBtn').textContent = '⏸️';
  blinkStop();
  $('loupe').hidden = true; delete $('loupe').dataset.stage;
  $('overlay').hidden = true;
  $('wipeRange').value = 0;
  renderBoards(); renderHUD(); renderGallery();
  announce(state.puzzle.sceneName + ' — find ' + state.puzzle.differences.length + ' differences.');
  startTimer();
}

function restartScene() {
  // Roll back everything earned in this attempt so restart/retry cannot farm
  // score, casebook entries or stats by re-finding the same differences.
  if (state.saveSnapshot) { save.stats = { ...state.saveSnapshot.stats }; save.casebook = state.saveSnapshot.casebook.slice(); persist(); renderCasebook(); }
  state.score = state.sceneStartScore || 0;
  loadScene();
}

function renderBoards() {
  $('stageOriginal').innerHTML = sceneSVG(state.puzzle, state.puzzle.original, 'original');
  $('stageChanged').innerHTML = sceneSVG(state.puzzle, state.puzzle.changed, 'changed');
  const stage = $('stageChanged');
  stage.style.position = 'relative';
  const wipe = document.createElement('div');
  wipe.className = 'wipe-layer'; wipe.id = 'wipeLayer';
  wipe.innerHTML = sceneSVG(state.puzzle, state.puzzle.original, 'wipe', false);
  wipe.style.clipPath = 'inset(0 100% 0 0)';
  stage.appendChild(wipe);
  document.querySelectorAll('.stage svg').forEach(svg => {
    svg.addEventListener('pointerdown', onBoardPointer);
    svg.querySelectorAll('.obj').forEach(g => {
      g.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          const el = state.puzzle.original.find(e => e.id === g.dataset.id);
          if (el) handleGuess(el.x, el.y, svg);
        }
      });
    });
  });
  renderMarkers();
}

function renderMarkers() {
  delete $('loupe').dataset.stage; // force loupe re-clone with fresh markers

  document.querySelectorAll('.stage svg .markers').forEach(layer => {
    layer.innerHTML = state.found.map((id, i) => {
      const d = state.puzzle.differences.find(x => x.id === id);
      return `<g class="marker" transform="translate(${d.x} ${d.y})">
        <circle class="ring" r="52"/><circle class="badge" cx="40" cy="-40" r="17"/><text x="40" y="-39">${i + 1}</text></g>`;
    }).join('');
  });
}

function fx(svg, html) {
  const layer = svg.querySelector('.fx');
  layer.insertAdjacentHTML('beforeend', html);
  const node = layer.lastElementChild;
  setTimeout(() => node && node.remove(), 1300);
}

function onBoardPointer(ev) {
  const svg = ev.currentTarget;
  const rect = svg.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width * Core.W;
  const y = (ev.clientY - rect.top) / rect.height * Core.H;
  handleGuess(x, y, svg);
}

function handleGuess(x, y, svg) {
  if (state.paused || state.over || !$('overlay').hidden) return;
  const res = Core.evaluateClick(state.puzzle, state.found, x, y);
  if (res.result === 'already') { announce('You already found that one.'); return; }
  if (res.result === 'correct') {
    state.found.push(res.id);
    const gained = Core.clickScore(state.streak, state.mode.multiplier);
    state.streak++;
    state.score += gained;
    save.stats.found++;
    save.stats.bestCombo = Math.max(save.stats.bestCombo, state.streak);
    const d = state.puzzle.differences.find(v => v.id === res.id);
    save.casebook.unshift({ scene: state.puzzle.sceneName, type: d.type, kind: res.kind, mode: state.mode.name, at: new Date().toISOString().slice(0, 10) });
    save.casebook = save.casebook.slice(0, 300);
    persist(); checkAchievements(); renderCasebook();
    sfx.good(state.streak);
    document.querySelectorAll('.stage svg').forEach(s =>
      fx(s, `<text class="float-score" x="${d.x}" y="${d.y - 58}" text-anchor="middle">+${gained}</text>`));
    renderMarkers(); renderHUD();
    announce('Found: the ' + d.type + ' ' + Core.KIND_LABEL[res.kind] + '. ' + state.found.length + ' of ' + state.puzzle.differences.length + '.');
    if (state.found.length === state.puzzle.differences.length) sceneComplete();
  } else {
    state.streak = 0; state.mistakes++;
    state.score = Math.max(0, state.score - state.mode.wrongPenalty);
    if (state.mode.lives !== Infinity) state.lives--;
    sfx.bad();
    fx(svg, `<g class="wrong-x" transform="translate(${x} ${y})"><line x1="-20" y1="-20" x2="20" y2="20"/><line x1="20" y1="-20" x2="-20" y2="20"/></g>`);
    if (state.mode.wrongPenalty) fx(svg, `<text class="float-score bad" x="${x}" y="${y - 40}" text-anchor="middle">-${state.mode.wrongPenalty}</text>`);
    renderHUD();
    announce('Not a difference.' + (state.mode.lives !== Infinity ? ' Lives left: ' + Math.max(0, state.lives) + '.' : ''));
    if (state.mode.lives !== Infinity && state.lives <= 0) sceneFailed('Out of lives!');
  }
}

function useHint() {
  if (state.paused || state.over || !$('overlay').hidden) return;
  const remaining = state.puzzle.differences.filter(d => !state.found.includes(d.id));
  if (!remaining.length) return;
  if (state.hintsLeft <= 0) { announce('No hints left in this scene.'); return; }
  if (state.hintsLeft !== Infinity) state.hintsLeft--;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - state.mode.hintCost);
  const d = remaining[Math.floor(Math.random() * remaining.length)];
  sfx.hint();
  document.querySelectorAll('.stage svg').forEach(s =>
    fx(s, `<circle class="hint-pulse" cx="${d.x}" cy="${d.y}" r="48"/>`));
  renderHUD();
  announce('Hint: look near the ' + d.type + (state.mode.hintCost ? ' (−' + state.mode.hintCost + ' points).' : '.'));
}

function sceneComplete() {
  state.over = true; stopTimer();
  const bonus = state.mode.id === 'zen' ? (state.mistakes === 0 ? 150 : 0) : Core.levelBonus(Math.ceil(state.timeLeft), state.mistakes, state.hintsUsed);
  state.score += bonus;
  const stars = Core.starRating(state.mistakes, state.hintsUsed, state.timeLeft, state.totalTime);
  const idx = state.puzzle.sceneIndex;
  save.stars[idx] = Math.max(save.stars[idx] || 0, stars);
  save.stats.scenes++;
  if (state.mistakes === 0) save.stats.flawless++;
  if (state.mode.id === 'marathon') save.stats.marathonBest = Math.max(save.stats.marathonBest, state.marathonCount + 1);
  save.bestScore = Math.max(save.bestScore, state.score);
  persist(); checkAchievements(); renderGallery(); renderHUD();
  sfx.win(); confetti();

  const isLast = state.mode.id !== 'marathon' && state.pos >= state.queue.length - 1;
  showOverlay({
    emoji: isLast ? '🏆' : '🎉',
    title: isLast ? 'Case closed, Detective!' : state.puzzle.sceneName + ' complete!',
    stars,
    text: isLast
      ? 'You cleared every scene in ' + state.mode.name + ' mode. Final score: ' + state.score.toLocaleString() + '.'
      : 'All ' + state.puzzle.differences.length + ' differences found. Scene bonus +' + bonus + '.',
    stats: ['Score ' + state.score.toLocaleString(), 'Mistakes ' + state.mistakes, 'Hints ' + state.hintsUsed, state.mode.id === 'zen' ? 'Time ' + fmtTime(state.elapsed) : 'Time left ' + fmtTime(state.timeLeft)],
    button: isLast ? 'Play again ↻' : 'Next scene →',
    action: () => {
      if (isLast) { startMode(state.mode.id); return; }
      if (state.mode.id === 'marathon') state.marathonCount++; else state.pos++;
      loadScene();
    },
  });
}

function sceneFailed(reason) {
  state.over = true; stopTimer(); sfx.lose();
  save.bestScore = Math.max(save.bestScore, state.score); persist();
  const marathonOver = state.mode.id === 'marathon';
  showOverlay({
    emoji: '🕵️', title: reason, stars: 0,
    text: marathonOver
      ? 'Marathon over after ' + state.marathonCount + ' scene' + (state.marathonCount === 1 ? '' : 's') + '. Final score: ' + state.score.toLocaleString() + '.'
      : 'The ' + state.puzzle.sceneName + ' case beat you this time. Same scene, fresh eyes?',
    stats: ['Score ' + state.score.toLocaleString(), 'Found ' + state.found.length + '/' + state.puzzle.differences.length, 'Mistakes ' + state.mistakes],
    button: marathonOver ? 'New marathon ↻' : 'Retry scene ↻',
    action: () => { if (marathonOver) startMode('marathon'); else restartScene(); },
  });
  renderHUD();
}

let overlayAction = null;
function showOverlay(o) {
  $('overlayEmoji').textContent = o.emoji;
  $('overlayTitle').textContent = o.title;
  $('overlayStars').innerHTML = [1, 2, 3].map(i => `<span class="${i <= o.stars ? 'on' : 'off'}">★</span>`).join('');
  $('overlayText').textContent = o.text;
  $('overlayStats').innerHTML = o.stats.map(s => `<span>${s}</span>`).join('');
  $('overlayBtn').textContent = o.button;
  overlayAction = o.action;
  $('overlay').hidden = false;
  $('overlayBtn').focus();
}
$('overlayBtn').addEventListener('click', () => { $('overlay').hidden = true; if (overlayAction) overlayAction(); });

function confetti() {
  const boards = $('boards'), colors = Core.PALETTE;
  for (let i = 0; i < 70; i++) {
    const el = document.createElement('span');
    el.className = 'confetti';
    el.style.left = Math.random() * 100 + '%';
    el.style.top = '-20px';
    el.style.background = colors[i % colors.length];
    el.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
    el.style.animationDelay = (Math.random() * .5) + 's';
    boards.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }
}

/* ---------- timer / pause ---------- */
function startTimer() {
  stopTimer(); state.lastTick = performance.now();
  state.timerId = setInterval(() => {
    const now = performance.now(), dt = Math.min((now - state.lastTick) / 1000, 0.5);
    state.lastTick = now;
    if (state.paused || state.over) return;
    if (state.mode.id === 'zen') { state.elapsed += dt; }
    else {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; renderHUD(); sceneFailed("Time's up!"); return; }
    }
    renderTimer();
  }, 200);
}
function stopTimer() { if (state.timerId) clearInterval(state.timerId); state.timerId = null; }
function togglePause(force) {
  if (state.over) return;
  state.paused = force !== undefined ? force : !state.paused;
  $('pauseBtn').textContent = state.paused ? '▶️' : '⏸️';
  if (state.paused) {
    showOverlay({ emoji: '⏸️', title: 'Paused', stars: 0, text: 'The case waits for no one — except now. Take a breath.',
      stats: ['Score ' + state.score.toLocaleString(), 'Found ' + state.found.length + '/' + state.puzzle.differences.length],
      button: 'Resume ▶', action: () => togglePause(false) });
  } else { $('overlay').hidden = true; }
}

/* ---------- HUD / panels ---------- */
function renderTimer() {
  if (state.mode.id === 'zen') { $('timer').textContent = fmtTime(state.elapsed); $('timeBar').style.width = '100%'; $('timerCard').classList.remove('danger'); return; }
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timeBar').style.width = (state.totalTime ? state.timeLeft / state.totalTime * 100 : 0) + '%';
  $('timerCard').classList.toggle('danger', state.timeLeft <= 15);
}
function renderHUD() {
  const total = state.puzzle.differences.length;
  const sceneNo = state.mode.id === 'marathon' ? state.marathonCount + 1 : state.pos + 1;
  const sceneTotal = state.mode.id === 'marathon' ? '∞' : state.queue.length;
  $('modeLabel').textContent = state.mode.name + ' · Scene ' + sceneNo + ' of ' + sceneTotal;
  $('levelName').textContent = (state.puzzle.sceneIndex + 1) + ' · ' + state.puzzle.sceneName;
  $('foundCount').textContent = state.found.length + ' / ' + total;
  $('foundBar').style.width = (state.found.length / total * 100) + '%';
  $('score').textContent = state.score.toLocaleString();
  $('combo').textContent = state.streak >= 2 ? '🔥 Combo ×' + state.streak + ' (+' + Math.min(state.streak, 5) * Core.SCORING.comboStep + '/find)' : '';
  $('lives').textContent = (state.mode.lives === Infinity ? '∞' : '❤️'.repeat(Math.max(0, state.lives)) || '0') + ' · ' + state.mistakes;
  $('bestScore').textContent = save.bestScore ? 'Best ' + save.bestScore.toLocaleString() : '';
  $('hintCount').textContent = state.hintsLeft === Infinity ? '∞' : state.hintsLeft;
  $('hintBtn').disabled = state.hintsLeft <= 0;
  const dots = $('progressDots');
  if (state.mode.id === 'marathon') dots.innerHTML = '<i class="now"></i>';
  else dots.innerHTML = state.queue.map((_, i) => `<i class="${i < state.pos ? 'done' : i === state.pos ? 'now' : ''}"></i>`).join('');
  renderTimer();
}
function renderModes() {
  $('modeBar').innerHTML = Object.values(Core.MODES).map(m =>
    `<button type="button" class="mode-card ${m.id === state.mode.id ? 'active' : ''}" data-mode="${m.id}" aria-pressed="${m.id === state.mode.id}">
       <span class="m-icon">${m.icon}</span><strong>${m.name}</strong><small>${m.blurb}</small></button>`).join('');
  $('modeBar').querySelectorAll('[data-mode]').forEach(b =>
    b.addEventListener('click', () => startMode(b.dataset.mode)));
}
function renderGallery() {
  const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  $('gallerySummary').textContent = '· ' + Core.SCENES.length + ' scenes · ' + Core.totalDifferences() + ' differences · ★ ' + totalStars + '/60';
  $('gallery').innerHTML = Core.SCENES.map(s => {
    const st = save.stars[s.index] || 0;
    return `<button type="button" class="scene-btn ${state.puzzle && s.index === state.puzzle.sceneIndex ? 'now' : ''}" data-scene="${s.index}" title="Play ${s.name} (${s.differences} differences)">
      <span class="n">${s.index + 1}</span><span class="s">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span><span class="t">${s.name}</span></button>`;
  }).join('');
  $('gallery').querySelectorAll('[data-scene]').forEach(b =>
    b.addEventListener('click', () => startMode('classic', Number(b.dataset.scene))));
}
function renderCasebook() {
  $('casebookSummary').textContent = '· ' + save.stats.found + ' finds filed';
  $('casebook').innerHTML = save.casebook.length
    ? save.casebook.slice(0, 30).map(e => `<li><b>${e.type}</b> ${Core.KIND_LABEL[e.kind]}<br><small>${e.scene} · ${e.mode}</small></li>`).join('')
    : '<li class="empty">No clues filed yet. Your first find will appear here.</li>';
}
function renderAchievements() {
  $('achievements').innerHTML = ACHIEVEMENTS.map(a => {
    const got = save.achievements.includes(a.id);
    return `<li class="${got ? 'got' : ''}"><span class="a-icon">${a.icon}</span><span><strong>${a.name}</strong><small>${a.desc}${got ? ' · unlocked ✓' : ''}</small></span></li>`;
  }).join('');
}
function checkAchievements() {
  let changed = false;
  for (const a of ACHIEVEMENTS) {
    if (!save.achievements.includes(a.id) && a.test(save)) {
      save.achievements.push(a.id); changed = true;
      announce('Achievement unlocked: ' + a.name + '!');
      beep(1046, .2, 'triangle'); beep(1318, .26, 'triangle', .12);
    }
  }
  if (changed) { persist(); renderAchievements(); }
}

/* ---------- compare tools: magnifier, blink, wipe ---------- */
let loupeOn = false;
$('loupeBtn').addEventListener('click', () => setLoupe(!loupeOn));
function setLoupe(on) {
  loupeOn = on;
  $('loupeBtn').setAttribute('aria-pressed', String(on));
  if (!on) $('loupe').hidden = true;
}
$('boards').addEventListener('pointermove', ev => {
  if (!loupeOn || state.paused) return;
  const stage = ev.target.closest('.stage');
  const loupe = $('loupe');
  if (!stage) { loupe.hidden = true; return; }
  const boardsRect = $('boards').getBoundingClientRect();
  const rect = stage.getBoundingClientRect();
  const zoom = 2.3, size = 210;
  if (loupe.dataset.stage !== stage.id) {
    loupe.dataset.stage = stage.id;
    loupe.innerHTML = `<div class="loupe-inner" style="width:${rect.width * zoom}px">${stage.querySelector('svg').outerHTML}</div>`;
    loupe.querySelectorAll('[tabindex]').forEach(n => n.removeAttribute('tabindex'));
    loupe.querySelector('svg').setAttribute('aria-hidden', 'true');
  }
  const inner = loupe.querySelector('.loupe-inner');
  inner.style.width = rect.width * zoom + 'px';
  inner.style.transform = `translate(${size / 2 - (ev.clientX - rect.left) * zoom}px, ${size / 2 - (ev.clientY - rect.top) * zoom}px)`;
  loupe.style.left = (ev.clientX - boardsRect.left - size / 2) + 'px';
  loupe.style.top = (ev.clientY - boardsRect.top - size / 2) + 'px';
  loupe.hidden = false;
});
$('boards').addEventListener('pointerleave', () => { $('loupe').hidden = true; delete $('loupe').dataset.stage; });

let blinkTimer = null;
function blinkStart() {
  if (state.paused || state.over) return;
  const wipe = $('wipeLayer'); if (!wipe) return;
  let showOriginal = true;
  const apply = () => { wipe.style.clipPath = showOriginal ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)'; showOriginal = !showOriginal; };
  apply();
  blinkTimer = setInterval(apply, 380);
}
function blinkStop() {
  clearInterval(blinkTimer); blinkTimer = null;
  const wipe = $('wipeLayer');
  if (wipe) wipe.style.clipPath = `inset(0 ${100 - Number($('wipeRange').value)}% 0 0)`;
}
$('blinkBtn').addEventListener('pointerdown', blinkStart);
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('blinkBtn').addEventListener(ev, blinkStop));
window.addEventListener('pointerup', blinkStop);
window.addEventListener('blur', blinkStop);
$('wipeRange').addEventListener('input', e => {
  const wipe = $('wipeLayer');
  if (wipe && !blinkTimer) wipe.style.clipPath = `inset(0 ${100 - Number(e.target.value)}% 0 0)`;
});

/* ---------- controls ---------- */
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', restartScene);
$('pauseBtn').addEventListener('click', () => togglePause());
$('soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  $('soundBtn').textContent = soundOn ? '🔊' : '🔇';
  $('soundBtn').setAttribute('aria-pressed', String(soundOn));
  if (soundOn) beep(880, .12, 'sine');
});
document.addEventListener('keydown', ev => {
  if (ev.target && ev.target.matches && ev.target.matches('input, textarea')) return;
  const k = ev.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r') restartScene();
  else if (k === 'escape' && state.paused) togglePause(false);
  else if (k === 'p') togglePause();
  else if (k === 'm') setLoupe(!loupeOn);
});

renderCasebook();
renderAchievements();
startMode('classic');
