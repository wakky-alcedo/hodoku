import { test } from 'vitest';
import assert from 'node:assert/strict';
import { apply, arrivals, bestIterations, diffuse, hitAmplitude, interfere0, oracle, probs, sample, uniform, zero, type Gate } from '../src/lib/quantum.ts';
import { litFraction, litPath } from '../src/lib/moon.ts';
import { cdf } from '../src/lib/stats.ts';

const near = (a: number, b: number, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const run = (n: number, gs: Gate[]) => gs.reduce(apply, zero(n));

test('H を2回かけると元に戻り、間に Z をはさむと反転する', () => {
  const H: Gate = { kind: 'H', q: 0 };
  near(probs(run(1, [H]))[0], 0.5);
  near(run(1, [H, H])[0], 1);
  near(run(1, [H, { kind: 'Z', q: 0 }, H])[1], 1);
  near(interfere0(0), 1); near(interfere0(Math.PI), 0); near(interfere0(Math.PI / 2), 0.5);
});
test('H と CNOT でベル状態ができる', () => {
  const p = probs(run(2, [{ kind: 'H', q: 0 }, { kind: 'CX', c: 0, t: 1 }]));
  [0.5, 0, 0, 0.5].forEach((v, i) => near(p[i], v));
});
test('ゲートは全確率を保つ', () => {
  const p = probs(run(2, [{ kind: 'H', q: 0 }, { kind: 'X', q: 1 }, { kind: 'CX', c: 1, t: 0 }, { kind: 'H', q: 1 }, { kind: 'Z', q: 0 }]));
  near(p.reduce((a, b) => a + b), 1);
});
test('グローバーは解析解 sin²((2k+1)θ) に一致し、やりすぎると下がる', () => {
  for (const N of [8, 16]) {
    let s = uniform(N); const th = Math.asin(1 / Math.sqrt(N));
    for (let k = 1; k <= 6; k++) { s = diffuse(oracle(s, 5)); near(s[5] ** 2, Math.sin((2 * k + 1) * th) ** 2); }
  }
  assert.equal(bestIterations(8), 2); assert.equal(bestIterations(16), 3);
});
test('本文の手本：箱4個は1周で必ず当たり、16個は1周で約47%', () => {
  diffuse(oracle(uniform(4), 2)).forEach((v, i) => near(v, i === 2 ? 1 : 0));
  const s = diffuse(oracle(uniform(16), 2));
  near(s[2], 0.6875); near(s[2] ** 2, 0.4727, 1e-4);
});
test('箱ごとに届く分を足すと、混ぜた結果になる', () => {
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
  const s = [0.1, -0.4, 0.7, 0.2, 0.3], d = diffuse(s);
  s.forEach((_, i) => near(sum(arrivals(s, i)), d[i]));
  const m = oracle(uniform(4), 2);
  [-0.25, 0.25, -0.25, 0.25].forEach((v, i) => near(arrivals(m, 0)[i], v));
  [0.25, 0.25, 0.25, 0.25].forEach((v, i) => near(arrivals(m, 2)[i], v));
  near(sum(arrivals(uniform(4), 0)), 0.5); // 印をつけなければ変わらない
});
test('本文の数字：箱が100倍になると周回は約10倍、1万個では1周で振幅が約0.02増える', () => {
  assert.deepEqual([100, 1e4, 1e6].map(bestIterations), [7, 78, 785]);
  let s = uniform(100); for (let k = 0; k <= 12; k++) { near(s[0], hitAmplitude(100, k)); s = diffuse(oracle(s, 0)); }
  [[0, 0.01], [1, 0.03], [2, 0.05], [10, 0.21], [78, 1]].forEach(([k, a]) => near(hitAmplitude(1e4, k), a, 0.005));
  near(hitAmplitude(1e4, 10) ** 2, 0.043, 5e-4); near(hitAmplitude(16, 3) ** 2, 0.961, 5e-4); near(hitAmplitude(16, 4) ** 2, 0.58, 5e-3);
});
test('測定は確率の区間どおりに選ぶ', () => {
  assert.equal(sample([0.25, 0.75], 0.2), 0); assert.equal(sample([0.25, 0.75], 0.25), 1); assert.equal(sample([0.5, 0.5], 0.9999999), 1);
});

/** litPath が囲む面積を数値的に求め、解析式と比べる（弧の向きの取り違えを検出する） */
function areaRatio(theta: number): number {
  const m = litPath(theta, 1).match(/A1 1 0 0 (\d) 0 1A([\d.e-]+) 1 0 0 (\d)/)!;
  const limb = m[1] === '1' ? 1 : -1, rx = +m[2], inner = m[3] === '1' ? -1 : 1;
  return Math.abs(limb * (Math.PI / 2) - inner * rx * (Math.PI / 2)) / Math.PI;
}
test('月の形の面積比が (1−cosθ)/2 に一致する', () => {
  for (const d of [20, 60, 120, 170, 200, 250, 300, 340]) near(areaRatio((d * Math.PI) / 180), litFraction((d * Math.PI) / 180), 1e-3);
});
test('満ちるときは右、欠けるときは左が光る', () => {
  assert.match(litPath(Math.PI / 4, 1), /A1 1 0 0 1 0 1/); assert.match(litPath((7 * Math.PI) / 4, 1), /A1 1 0 0 0 0 1/);
});
test('正規分布の累積', () => { near(cdf(0), 0.5, 1e-6); near(cdf(1), 0.841345, 1e-5); near(cdf(-0.38), 0.351973, 1e-5); });
