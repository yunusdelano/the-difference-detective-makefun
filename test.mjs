import assert from 'node:assert';
import { createRequire } from 'node:module';
const Core = createRequire(import.meta.url)('./game/game-core.js');

let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };

// Scale claims
ok(Core.SCENES.length === 20, 'exactly 20 scenes');
ok(Core.totalDifferences() === 220, 'exactly 220 differences, got ' + Core.totalDifferences());
ok(Object.keys(Core.MODES).length === 6, 'exactly 6 modes');
ok(new Set(Core.SCENES.map(s => s.name)).size === 20, 'scene names unique');

const KIND_FIELD = { remove: 'removed', recolor: 'color', resize: 'scale', accessory: 'accessory', flip: 'flipped', variant: 'variant' };
let totalDiffs = 0;
const kindCounts = {};

for (const scene of Core.SCENES) {
  for (const seed of ['test-a-' + scene.index, 'test-b-' + scene.index, 12345 + scene.index]) {
    const p = Core.generatePuzzle(scene.index, seed);
    ok(p.differences.length === scene.differences, `${scene.name}: diff count`);
    ok(p.original.length === 30 && p.changed.length === 30, `${scene.name}: 30 objects per panel`);
    ok(new Set(p.differences.map(d => d.id)).size === p.differences.length, `${scene.name}: diff ids unique`);
    // Determinism
    const p2 = Core.generatePuzzle(scene.index, seed);
    ok(JSON.stringify(p.differences) === JSON.stringify(p2.differences), `${scene.name}: deterministic for seed`);
    // Only the difference objects change; every difference really changes.
    const diffIds = new Set(p.differences.map(d => d.id));
    for (let i = 0; i < 30; i++) {
      const a = p.original[i], b = p.changed[i];
      // Centres inset far enough that the tallest/widest artwork (incl.
      // party hat and resize cap) never clips the 800x600 stage.
      ok(a.x >= 70 && a.x <= 730 && a.y >= 100 && a.y <= 505, `${scene.name}: object centre inset (${a.x},${a.y})`);
      ok(b.scale <= 1.07, `${scene.name}: changed scale capped (${b.scale})`);
      if (diffIds.has(a.id)) {
        const d = p.differences.find(v => v.id === a.id);
        const field = KIND_FIELD[d.kind];
        ok(a[field] !== b[field], `${scene.name}: ${d.kind} on ${a.type} actually changes ${field}`);
        if (d.kind === 'recolor') ok(a.color !== b.color, 'recolor differs');
        if (d.kind === 'resize') ok(Math.abs(a.scale - b.scale) >= 0.25, 'resize is obvious');
        kindCounts[d.kind] = (kindCounts[d.kind] || 0) + 1;
      } else {
        ok(JSON.stringify(a) === JSON.stringify(b), `${scene.name}: non-difference object identical`);
      }
    }
    // Clicking each difference centre is correct; re-click is "already"; far corner usually wrong.
    const found = [];
    for (const d of p.differences) {
      const res = Core.evaluateClick(p, found, d.x, d.y);
      ok(res.result === 'correct' && res.id === d.id, `${scene.name}: centre click finds ${d.id}`);
      found.push(d.id);
      ok(Core.evaluateClick(p, found, d.x, d.y).result === 'already', 're-click is already');
    }
    totalDiffs += p.differences.length;
  }
}
ok(totalDiffs === 220 * 3, 'diff total across 3 seeds per scene');
for (const kind of Object.keys(KIND_FIELD)) ok(kindCounts[kind] > 20, `mutation kind ${kind} used often (${kindCounts[kind]})`);

// Marathon-style override + daily queue
ok(Core.generatePuzzle(3, 'm', 14).differences.length === 14, 'diff override works');
const dq = Core.dailyQueue('2026-12-16');
ok(dq.length === 5 && new Set(dq).size === 5, 'daily queue = 5 unique scenes');
ok(JSON.stringify(dq) === JSON.stringify(Core.dailyQueue('2026-12-16')), 'daily queue deterministic');
ok(JSON.stringify(dq) !== JSON.stringify(Core.dailyQueue('2026-12-17')), 'daily queue changes by date');

// Scoring / stars / modes sanity
ok(Core.clickScore(0, 1) === 100 && Core.clickScore(5, 1) === 200 && Core.clickScore(9, 2) === 400, 'combo scoring caps and multiplies');
ok(Core.levelBonus(30, 0, 0) === 310, 'clean fast bonus');
ok(Core.starRating(0, 0, 60, 100) === 3 && Core.starRating(5, 2, 5, 100) === 1, 'star rating range');
for (const m of Object.values(Core.MODES)) ok(m.multiplier > 0 && m.hints > 0, `mode ${m.id} playable config`);
ok(Core.MODES.zen.timePerDiff === 0 && Core.MODES.blitz.multiplier === 2 && Core.MODES.detective.lives === 3, 'mode identities');

console.log(`ALL TESTS PASSED — ${checks} checks`);
console.log(`Scenes: ${Core.SCENES.length} · Differences: ${Core.totalDifferences()} · Modes: ${Object.keys(Core.MODES).length} (${Object.values(Core.MODES).map(m => m.name).join(', ')})`);
console.log('Mutation mix over 3 seeds/scene:', kindCounts);
