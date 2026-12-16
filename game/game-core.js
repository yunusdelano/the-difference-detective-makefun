/* The Difference Detective — pure game logic (browser + Node, no dependencies).
   20 procedurally generated scenes, 220 differences, 6 modes. */
(function (global) {
  'use strict';

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashSeed(str) {
    let h = 2166136261;
    const s = String(str);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  const PALETTE = ['#ff5d73', '#ffb340', '#ffd93d', '#6bcb77', '#4d96ff', '#9b5de5', '#f15bb5', '#00c2a8', '#ff8c42', '#5e60ce', '#ef476f', '#06d6a0'];
  const TYPE_COLORS = {
    sun: ['#ffd93d', '#ffb340', '#ff8c42'], cloud: ['#ffffff', '#ffe3f2', '#d6f0ff', '#fff3c9'],
    moon: ['#ffd93d', '#ffe9a8', '#f4f1de'], star: ['#ffd93d', '#ffb340', '#ff8fab'],
    tree: ['#3fae5a', '#6bcb77', '#2e9e5b', '#e8935c', '#d96f4e'], bush: ['#3fae5a', '#6bcb77', '#2e9e5b'],
    rock: ['#9aa5b1', '#7d8590', '#b8c0cc', '#8d99ae'], cactus: ['#2e9e5b', '#3fae5a', '#57cc99'],
    snowman: ['#ff5d73', '#4d96ff', '#9b5de5', '#00c2a8'], pumpkin: ['#ff8c42', '#f4842c', '#ffb340'],
    crown: ['#ffd93d', '#ffb340', '#f4c542'], anchor: ['#5e60ce', '#7d8590', '#ffb340'],
    lighthouse: ['#ff5d73', '#4d96ff', '#00c2a8', '#9b5de5'], lamp: ['#ffd93d', '#ffb340', '#ffe9a8'],
    shell: ['#ffb3c6', '#ffd6a5', '#cdb4ff', '#a8dadc'],
  };
  const FLIPPABLE = new Set(['bird', 'boat', 'rocket', 'fish', 'car', 'bee', 'lighthouse', 'house', 'castle', 'kite', 'tent', 'umbrella']);
  const VARIANTABLE = new Set(['flower', 'tree', 'mushroom', 'planet', 'house', 'boat', 'car', 'rocket', 'lighthouse', 'castle', 'snowman', 'pumpkin', 'gift', 'balloon', 'gem', 'cactus', 'tent', 'umbrella', 'potion', 'crown']);

  // name, sky gradient, ground, hill, sky objects, ground objects
  const T = (name, sky, ground, ground2, hill, skyTypes, groundTypes) => ({ name, sky, ground, ground2, hill, skyTypes, groundTypes });
  const THEMES = [
    T('Sunny Garden', ['#aee7ff', '#e8fbff'], '#8fe388', '#5ecb6e', '#b8f2a8', ['sun', 'cloud', 'bird', 'butterfly', 'bee', 'kite'], ['tree', 'house', 'flower', 'mushroom', 'bush', 'rock', 'flower', 'tree']),
    T('Little Harbor', ['#ffd9a0', '#fff3d6'], '#3aa7c9', '#2b84ad', '#ffe3ae', ['sun', 'cloud', 'bird', 'cloud', 'bird', 'kite'], ['boat', 'lighthouse', 'fish', 'anchor', 'rock', 'shell', 'boat', 'fish']),
    T('Cosmic Picnic', ['#1b1040', '#3b1d6e'], '#4a2a85', '#351d63', '#5d3a9e', ['planet', 'star', 'moon', 'rocket', 'star', 'planet'], ['planet', 'rocket', 'rock', 'star', 'mushroom', 'gem', 'rocket', 'planet']),
    T('Candy Town', ['#ffc7e3', '#fff0f7'], '#ffd6a5', '#ffb877', '#ffe9c9', ['sun', 'cloud', 'bird', 'butterfly', 'balloon', 'cloud'], ['house', 'car', 'lamp', 'tree', 'gift', 'flower', 'car', 'house']),
    T('Twilight Forest', ['#7b5ea7', '#f2a65a'], '#2e6e4e', '#1f5238', '#3f8a63', ['moon', 'cloud', 'bird', 'star', 'butterfly', 'moon'], ['tree', 'mushroom', 'house', 'bush', 'flower', 'tree', 'rock', 'mushroom']),
    T('Desert Oasis', ['#ffe29a', '#fff7dd'], '#f4c97b', '#e0a856', '#ffe3ae', ['sun', 'cloud', 'bird', 'sun', 'cloud', 'kite'], ['cactus', 'tent', 'rock', 'tree', 'cactus', 'bush', 'tent', 'rock']),
    T('Snowy Village', ['#bfe3ff', '#ffffff'], '#ffffff', '#dbeafe', '#eef6ff', ['moon', 'cloud', 'star', 'cloud', 'bird', 'star'], ['snowman', 'house', 'tree', 'lamp', 'snowman', 'gift', 'tree', 'house']),
    T('Pirate Cove', ['#8fd8ef', '#e0fbff'], '#2f9e8f', '#1f7a6e', '#f7e3a1', ['sun', 'cloud', 'bird', 'cloud', 'bird', 'sun'], ['boat', 'anchor', 'shell', 'gem', 'rock', 'fish', 'boat', 'shell']),
    T('Royal Castle', ['#cdb4ff', '#f3eaff'], '#9be15d', '#6fbf45', '#c8f2a8', ['sun', 'cloud', 'bird', 'balloon', 'cloud', 'star'], ['castle', 'crown', 'gem', 'tree', 'flower', 'castle', 'lamp', 'bush']),
    T('Wizard Workshop', ['#2b1b4d', '#5b2a86'], '#4a2a6e', '#33194f', '#6b3f9e', ['moon', 'star', 'planet', 'star', 'cloud', 'moon'], ['potion', 'gem', 'mushroom', 'star', 'crown', 'potion', 'rock', 'gem']),
    T('Farm Morning', ['#b8ecff', '#f4ffe8'], '#a8e063', '#78c850', '#d2f7a8', ['sun', 'cloud', 'bird', 'bee', 'cloud', 'butterfly'], ['house', 'tree', 'flower', 'bush', 'car', 'mushroom', 'tree', 'flower']),
    T('Beach Party', ['#9be7ff', '#fff8dc'], '#ffe6a7', '#ffd166', '#7fd8e0', ['sun', 'cloud', 'bird', 'kite', 'balloon', 'cloud'], ['umbrella', 'boat', 'shell', 'fish', 'rock', 'umbrella', 'shell', 'boat']),
    T('Autumn Park', ['#ffd3a3', '#fff1dd'], '#e8935c', '#c96f3b', '#f7bd7f', ['sun', 'cloud', 'bird', 'cloud', 'kite', 'bird'], ['tree', 'pumpkin', 'mushroom', 'lamp', 'rock', 'bush', 'pumpkin', 'tree']),
    T('Candy Kingdom', ['#ffd6f2', '#fff5fb'], '#ffb3d9', '#ff85c2', '#ffe3f2', ['balloon', 'cloud', 'star', 'butterfly', 'cloud', 'balloon'], ['gift', 'house', 'flower', 'mushroom', 'crown', 'gift', 'tree', 'flower']),
    T('Deep Sea', ['#0b3b66', '#14608f'], '#0e4d73', '#083352', '#1b7fa6', ['fish', 'star', 'fish', 'shell', 'fish', 'star'], ['fish', 'shell', 'gem', 'rock', 'anchor', 'fish', 'shell', 'gem']),
    T('Mountain Camp', ['#a8d8ff', '#eaf7ff'], '#7fb069', '#588157', '#cfe8c0', ['moon', 'star', 'cloud', 'bird', 'star', 'cloud'], ['tent', 'tree', 'rock', 'house', 'mushroom', 'tent', 'tree', 'lamp']),
    T('Balloon Festival', ['#ffd9ec', '#e3f2ff'], '#a8e6a1', '#77cc77', '#d8f7c8', ['balloon', 'kite', 'cloud', 'bird', 'sun', 'balloon'], ['tree', 'house', 'flower', 'balloon', 'bush', 'car', 'flower', 'tree']),
    T('Haunted Hollow', ['#241533', '#4a2a5e'], '#2e4a3a', '#1c3327', '#3d6350', ['moon', 'star', 'cloud', 'bird', 'star', 'moon'], ['pumpkin', 'tree', 'house', 'mushroom', 'rock', 'pumpkin', 'tree', 'lamp']),
    T('Rainbow Valley', ['#c7f0ff', '#fffbe8'], '#9be15d', '#6fbf45', '#d8f7b0', ['rainbow', 'cloud', 'butterfly', 'sun', 'bee', 'cloud'], ['flower', 'tree', 'mushroom', 'bush', 'flower', 'house', 'rock', 'tree']),
    T('Golden Finale', ['#3a2a6e', '#b5651d'], '#6e4a2a', '#4d3018', '#9e6b3f', ['star', 'moon', 'balloon', 'star', 'planet', 'cloud'], ['crown', 'gem', 'castle', 'gift', 'star', 'crown', 'gem', 'castle']),
  ];

  const DIFF_PATTERN = [8, 9, 10, 11, 12, 13, 14, 11, 10, 12];
  const SCENES = THEMES.map((theme, i) => ({
    index: i, name: theme.name, theme,
    differences: DIFF_PATTERN[i % DIFF_PATTERN.length],
  }));

  const MODES = {
    classic:   { id: 'classic',   name: 'Classic',   icon: '🗺️', blurb: 'All 20 scenes, one campaign.', multiplier: 1,   hints: 3,        lives: Infinity, timePerDiff: 16, wrongPenalty: 25, hintCost: 50 },
    detective: { id: 'detective', name: 'Detective', icon: '🕵️', blurb: '3 lives, 1 hint, 1.5× score.', multiplier: 1.5, hints: 1,        lives: 3,        timePerDiff: 13, wrongPenalty: 50, hintCost: 75 },
    zen:       { id: 'zen',       name: 'Zen',       icon: '🧘', blurb: 'No clock, no penalties.',       multiplier: 1,   hints: Infinity, lives: Infinity, timePerDiff: 0,  wrongPenalty: 0,  hintCost: 0 },
    blitz:     { id: 'blitz',     name: 'Blitz',     icon: '⚡', blurb: 'Half the time, double score.',  multiplier: 2,   hints: 1,        lives: Infinity, timePerDiff: 8,  wrongPenalty: 25, hintCost: 50 },
    daily:     { id: 'daily',     name: 'Daily',     icon: '📅', blurb: "Today's 5 seeded scenes.",      multiplier: 1.25, hints: 2,       lives: Infinity, timePerDiff: 15, wrongPenalty: 25, hintCost: 50 },
    marathon:  { id: 'marathon',  name: 'Marathon',  icon: '🏃', blurb: 'Endless scenes, 5 lives total.', multiplier: 1.25, hints: 2,      lives: 5,        timePerDiff: 14, wrongPenalty: 25, hintCost: 50 },
  };

  const W = 800, H = 600, COLS = 6, ROWS = 5;

  function generatePuzzle(sceneIndex, seedInput, diffOverride) {
    const scene = SCENES[((sceneIndex % SCENES.length) + SCENES.length) % SCENES.length];
    const theme = scene.theme;
    const diffCount = diffOverride || scene.differences;
    const seed = typeof seedInput === 'number' ? seedInput >>> 0 : hashSeed(seedInput == null ? 'scene-' + sceneIndex : seedInput);
    const rng = mulberry32(seed);

    const specks = [];
    for (let i = 0; i < 46; i++) specks.push({ x: Math.round(rng() * W), y: Math.round(rng() * 400), r: 2 + rng() * 4, o: 0.25 + rng() * 0.5 });

    const elements = [];
    let id = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const pool = r === 0 ? theme.skyTypes : theme.groundTypes;
        const type0 = pool[Math.floor(rng() * pool.length)];
        const colorPool = TYPE_COLORS[type0] || PALETTE;
        elements.push({
          id: 'el' + (id++),
          type: type0,
          // Inset grid: tallest artwork (castle flag, snowman hat, party hat)
          // reaches ~92 units above centre and ~80 below at scale 1, so centres
          // stay well inside the 800x600 stage and nothing clips at the edges.
          x: Math.round(88 + c * 124.8 + (rng() - 0.5) * 20),
          y: Math.round(112 + r * 94 + (rng() - 0.5) * 16),
          scale: Math.round((0.62 + rng() * 0.26) * 100) / 100,
          color: colorPool[Math.floor(rng() * colorPool.length)],
          // Weighted so most objects are plain; patterns stay a visible treat.
          variant: rng() < 0.55 ? 0 : (rng() < 0.55 ? 1 : 2),
          flipped: rng() < 0.3,
          accessory: rng() < 0.2,
        });
      }
    }

    const order = elements.map((e, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    // Prefer targets that are not orthogonally adjacent; relax only if needed.
    const targets = [];
    for (const idx of order) {
      if (targets.length >= diffCount) break;
      const col = idx % COLS, row = Math.floor(idx / COLS);
      if (targets.some(t => Math.abs((t % COLS) - col) + Math.abs(Math.floor(t / COLS) - row) < 2)) continue;
      targets.push(idx);
    }
    for (const idx of order) { if (targets.length >= diffCount) break; if (!targets.includes(idx)) targets.push(idx); }

    const kinds = ['remove', 'recolor', 'resize', 'accessory', 'flip', 'variant', 'flip', 'recolor'];
    const differences = [];
    const changed = elements.map(e => ({ ...e }));
    targets.forEach((idx, n) => {
      const orig = elements[idx];
      let kind = 'recolor';
      const startAt = (n + Math.floor(rng() * 3)) % kinds.length;
      for (let k = 0; k < kinds.length; k++) {
        const cand = kinds[(startAt + k) % kinds.length];
        if (cand === 'flip' && !FLIPPABLE.has(orig.type)) continue;
        if (cand === 'variant' && !VARIANTABLE.has(orig.type)) continue;
        kind = cand; break;
      }
      const mut = changed[idx];
      if (kind === 'remove') mut.removed = true;
      else if (kind === 'recolor') {
        const cpool = TYPE_COLORS[orig.type] || PALETTE;
        let next = cpool[Math.floor(rng() * cpool.length)], guard = 0;
        while (next === orig.color && guard++ < 24) next = cpool[Math.floor(rng() * cpool.length)];
        mut.color = next;
      } else if (kind === 'resize') {
        // Grow small objects (capped so artwork never clips the stage),
        // shrink large ones. Either way the size change stays obvious.
        mut.scale = orig.scale < 0.8
          ? Math.min(1.06, Math.round(orig.scale * 1.45 * 100) / 100)
          : Math.round(orig.scale * 0.55 * 100) / 100;
      }
      else if (kind === 'accessory') mut.accessory = !orig.accessory;
      else if (kind === 'flip') mut.flipped = !orig.flipped;
      else if (kind === 'variant') mut.variant = (orig.variant + 1 + Math.floor(rng() * 2)) % 3;
      differences.push({ id: orig.id, kind, x: orig.x, y: orig.y, type: orig.type });
    });

    return { sceneIndex: scene.index, sceneName: scene.name, theme, seed, width: W, height: H, specks, original: elements, changed, differences };
  }

  function hitRadius(el) { return Math.max(42, 52 * (el ? el.scale : 1)); }

  function evaluateClick(puzzle, foundIds, x, y) {
    let best = null, bestDist = Infinity;
    for (const d of puzzle.differences) {
      const dist = Math.hypot(d.x - x, d.y - y);
      if (dist < bestDist) { bestDist = dist; best = d; }
    }
    if (!best) return { result: 'wrong' };
    const el = puzzle.original.find(e => e.id === best.id);
    if (bestDist <= hitRadius(el)) {
      if (foundIds.includes(best.id)) return { result: 'already', id: best.id };
      return { result: 'correct', id: best.id, kind: best.kind };
    }
    return { result: 'wrong' };
  }

  const SCORING = { correct: 100, comboStep: 20, timeBonusPerSecond: 2 };
  function clickScore(streak, multiplier) {
    return Math.round((SCORING.correct + Math.min(streak, 5) * SCORING.comboStep) * (multiplier || 1));
  }
  function levelBonus(secondsLeft, mistakes, hintsUsed) {
    return Math.max(0, secondsLeft) * SCORING.timeBonusPerSecond + (mistakes === 0 ? 150 : 0) + (hintsUsed === 0 ? 100 : 0);
  }
  function starRating(mistakes, hintsUsed, secondsLeft, totalTime) {
    let stars = 1;
    if (mistakes <= 2) stars++;
    if (mistakes === 0 && hintsUsed === 0 && (!totalTime || secondsLeft >= totalTime * 0.2)) stars++;
    return stars;
  }
  function dailyQueue(dateStr) {
    const rng = mulberry32(hashSeed('daily-' + dateStr));
    const idx = SCENES.map(s => s.index);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx.slice(0, 5);
  }
  const KIND_LABEL = { remove: 'vanished', recolor: 'changed colour', resize: 'changed size', accessory: 'gained or lost its party hat', flip: 'flipped direction', variant: 'changed its pattern' };

  const api = { mulberry32, hashSeed, PALETTE, THEMES, SCENES, MODES, generatePuzzle, evaluateClick, hitRadius, SCORING, clickScore, levelBonus, starRating, dailyQueue, KIND_LABEL, W, H,
    totalDifferences: () => SCENES.reduce((a, s) => a + s.differences, 0) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.SpotCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
