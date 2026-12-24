import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { apparentHz, colorAt, colorDwell, colorSegments } from '../src/lib/strobe.ts';
import { BASIS, coversAll, mistakes, type Patent } from '../src/lib/claim.ts';
import { assign, bestShift, locate, mapColor, nextBeat, onBeam, seenCell, within, wordGap } from '../src/lib/patent-demos.ts';
import { AREAS, GAP, group, LOOP, run } from '../src/lib/rail.ts';
import { getPatent, patents } from '../src/patents/index.ts';

const near = (a: number, b: number, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);

test('公報の例：100Hz・3色の光と100.3Hzの波で、色は約1.1秒ごとに変わる', () => near(colorDwell(100, 100.3, 3), 1.1, 0.02));
test('見かけの動きは、光った瞬間の高さを必ず通る', () => {
  for (const f of [40, 50, 67, 90, 99, 110, 120]) for (let k = 0; k < 30; k++) near(Math.cos((2 * Math.PI * 100 * k) / f), Math.cos((2 * Math.PI * apparentHz(f, 100) * k) / f), 1e-6);
  assert.equal(apparentHz(100, 100), 0); assert.equal(apparentHz(50, 100), 0); assert.equal(apparentHz(110, 100), -10);
});
test('色の並びは、波の頂点の時刻に光っている色を直接数えた結果と一致する', () => {
  for (const [wave, n] of [[100.3, 3], [99.7, 3], [100.5, 2], [100.75, 4]] as const) for (let k = 0; k < 400; k++) {
    const t = k / wave; // k 番目の頂点。光の1周期のどこにあるかを求める
    const phase = (((t * 100 + 0.5 / n) % 1) + 1) % 1;
    if (Math.abs(phase * n - Math.round(phase * n)) < 1e-6) continue; // 色の境目
    assert.equal(colorAt(t, 100, wave, n), Math.floor(phase * n));
  }
});
test('波のほうが速いと色は赤→青→緑（公報の記載どおり）、遅いと逆になる', () => {
  assert.deepEqual(colorSegments(3.4, 100, 100.3, 3).slice(0, 3).map((s) => s.color), [0, 2, 1]);
  assert.deepEqual(colorSegments(3.4, 100, 99.7, 3).slice(0, 3).map((s) => s.color), [0, 1, 2]);
  assert.deepEqual(colorSegments(4, 100, 100, 3), [{ from: 0, to: 4, color: 0 }]);
});
test('要素が1つでも欠ければ、文言どおりには当てはまらない', () => {
  const c = getPatent('7418884').claims[0];
  assert.equal(coversAll(c, {}), true); assert.equal(coversAll(c, { E: '' }), false);
  assert.deepEqual(mistakes(c, { D: '', E: '' }, new Set(['A', 'E'])), ['A', 'D']);
});
test('特許データの形がそろい、記事が使う特許はすべて登録されている', () => {
  for (const [n, p] of patents as Map<string, Patent>) {
    assert.match(n, /^\d{7}$/); assert.ok(p.url.includes(n)); assert.match(p.issued, /^\d{4}-\d\d-\d\d$/); assert.match(p.checked, /^\d{4}-\d\d-\d\d$/);
    const rank = Object.keys(BASIS), order = p.works.map((w) => rank.indexOf(w.basis));
    assert.deepEqual(order, [...order].sort((a, b) => a - b), `${n} の作品は根拠の強い順に並べる`);
    for (const w of p.works) { assert.match(w.url, /^https:\/\/www\.teamlab\.art\/jp\/(w|ew)\/[^/]+\/$/); assert.ok(w.proof.length > 10, n); if (w.video) assert.match(w.video.id, /^[\w-]{11}$/); }
    for (const c of p.claims) assert.equal(new Set(c.parts.map((x) => x.id)).size, c.parts.length);
  }
  for (const f of readdirSync('src/content/patents')) {
    const head = readFileSync(`src/content/patents/${f}`, 'utf8').split('---')[1];
    for (const n of head.match(/^patents: \[(.*)\]$/m)![1].match(/\d{7}/g)!) getPatent(n);
  }
});
test('図鑑の全件に説明と図があり、近い特許の番号も登録されている', () => {
  for (const [n, p] of patents) {
    const g = p.guide;
    assert.ok(existsSync(`src/widgets/${g.widget}.ts`), `${n} の図 ${g.widget}`);
    const svg = readFileSync(`src/patents/thumbs/${n}.svg`, 'utf8');
    assert.ok(svg.startsWith('<svg viewBox="0 0 160 100" aria-hidden="true">') && !/<script|<image|href/.test(svg), `${n} の絵`);
    assert.ok(g.title && g.scene && g.problem && g.idea && g.key && g.how.length >= 3, n);
    for (const s of g.see) { assert.notEqual(s.number, n); getPatent(s.number); }
    assert.ok(p.works.length || p.worksNote, `${n} は作品も手がかりも無い`);
  }
});
test('音は、動いた時刻より前にならず、必ず合図の時刻に鳴る', () => {
  for (let t = 0; t < 6; t += 0.13) { const s = nextBeat(t, 0.75); assert.ok(s >= t - 1e-6 && s - t < 0.75); near(s / 0.75, Math.round(s / 0.75), 1e-9); }
  near(nextBeat(1.5, 0.75), 1.5);
});
test('順番にずらすと3色が必ずそろい、まとめると1色になる', () => {
  for (let s = 0; s < 9; s++) { assert.equal(new Set([0, 1, 2].map((i) => assign(i, s, 3, false))).size, 3); assert.equal(new Set([0, 1, 2].map((i) => assign(i, s, 3, true))).size, 1); }
});
test('光の筋は前にあるものだけに当たり、色の地図は端でも範囲を出ない', () => {
  assert.equal(onBeam(0, 100, 10, 20), true); assert.equal(onBeam(0, 100, 30, 20), false); assert.equal(onBeam(0, -100, 0, 20), false);
  assert.deepEqual([mapColor('stripes', 0, 0), mapColor('stripes', 1, 0), mapColor('ring', 0.5, 0.5), mapColor('ring', 0, 0)], [0, 2, 0, 2]);
  assert.deepEqual(within([[0, 0], [3, 4], [9, 9]], 0, 5), [0, 1]);
});
test('公報の例：ABC と ACB の差は 0.5、ABC と ABD の差は 1', () => {
  near(wordGap('ABC', 'ACB'), 0.5); near(wordGap('ABC', 'ABD'), 1); near(wordGap('ABC', 'ABC'), 0);
  assert.ok(wordGap('ひわまり', 'ひまわり') < wordGap('ひわまり', 'ともだち'));
});
test('手本をずらすと、放送の遅れと同じ量で点が最も高くなる', () => {
  const model = [0.6, 1.1, 1.6, 1.85, 2.4], b = bestShift(model, model.map((m) => m + 0.4), [0, 0.1, 0.2, 0.3, 0.4, 0.5], 0.05);
  assert.deepEqual([b.shift, b.hit], [0.4, 5]);
});
test('面に触れた手は2台のカメラで同じマスに、浮いた手は違うマスに見える', () => {
  assert.equal(seenCell([0, 200], [100, 0], 20), seenCell([300, 200], [100, 0], 20));
  assert.notEqual(seenCell([0, 200], [100, 80], 20), seenCell([300, 200], [100, 80], 20));
});
test('3つの距離から、もとの場所が求まる', () => {
  const b = [[0, 0], [100, 0], [0, 100]] as const, [x, y] = locate(b, b.map(([a, c]) => Math.hypot(30 - a, 40 - c)));
  near(x, 30, 1e-6); near(y, 40, 1e-6);
});
test('走る装置：合図のあとは全台が停車エリアか列の後ろで止まり、休む場所を決めると群れになる', () => {
  for (let n = 3; n <= 9; n++) {
    const cars = run('goal', n, 60, 2);
    const inArea = (x: number) => AREAS.some(([a, b]) => x >= a - 1 && x <= b + 1), queued = (x: number) => cars.some((d) => d.x > x && d.x - x <= GAP);
    assert.ok(cars.every((c) => c.stop && (inArea(c.x) || queued(c.x))), `${n}台`); // エリアに入りきらない装置は、前の装置のすぐ後ろで止まる
  }
  const x = run('head', 7, 90).map((c) => c.x).sort((a, b) => a - b), gaps = x.map((a, i) => (x[(i + 1) % x.length] - a + LOOP) % LOOP).sort((a, b) => b - a);
  assert.ok(gaps[0] > LOOP - 7 * GAP * 1.6, `いちばん広いすき間 ${gaps[0]}`);
  assert.deepEqual([0, 1, 2, 3, 6].map((i) => group(i, 3)), [0, 0, 0, 1, 2]);
});
test('請求項の条件には記号と言いかえがそろい、同じ文章の使い回しがない', () => {
  const seen = new Map<string, string>();
  for (const [n, p] of patents) {
    for (const c of p.claims) for (const x of c.parts) assert.ok(x.text && x.plain && x.id, n);
    for (const s of [p.guide.title, p.guide.scene, p.guide.idea, p.guide.key]) { assert.ok(!seen.has(s), `${n} と ${seen.get(s)}`); seen.set(s, n); }
  }
});
