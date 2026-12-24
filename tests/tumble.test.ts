import { test } from 'vitest';
import assert from 'node:assert/strict';
import { MAX_TILT, changes, fromFloor, massHeight, record, step, turning, type State } from '../src/lib/tumble.ts';
import { hops, type Point } from '../src/lib/relay.ts';

test('起こす力は、重心の高さの傾き（微分）に逆向きで比例する', () => {
  for (const h of [0.3, 0.8, 1, 1.3]) for (const a of [0.2, 0.7, 1.1]) {
    const slope = (massHeight(a + 1e-5, h) - massHeight(a - 1e-5, h)) / 2e-5;
    assert.ok(Math.abs(turning(a, h) + 20 * slope) < 1e-6);
  }
});
test('重心が丸みの中心より下なら起き、上なら倒れ、同じならその場に止まる', () => {
  const end = (h: number) => { let s: State = { tilt: 0.9, speed: 0 }; for (let k = 0; k < 10000; k++) s = step(s, h, 0.002); return s.tilt; };
  assert.ok(Math.abs(end(0.4)) < 0.01); assert.ok(Math.abs(end(1.2) - MAX_TILT) < 1e-9); assert.equal(end(1), 0.9);
});
const strong = record(6), normal = record(3), wind = record(0, 1.5);
const solved = (th: number, ig: number) => changes(strong, th, ig).length === 1 && changes(normal, th, ig).length === 1 && changes(wind, th, ig).length === 0;
test('強く押すと床に1回だけぶつかり、ふつうの押し方と風ではぶつからない', () => {
  const hits = changes(strong, 2, 0); assert.equal(hits.length, 2); assert.ok(fromFloor(hits[1].tilt) < 30 && fromFloor(hits[0].tilt) > 60);
  for (const r of [normal, wind]) assert.ok(Math.max(...r.map((s) => Math.abs(s.tilt))) < MAX_TILT);
});
test('強さだけでは3つの場面を満たせず、公報の例の「床から30度まで」を足すと満たせる', () => {
  let some = 0;
  for (let th = 0.2; th <= 10.01; th += 0.05) { assert.equal(solved(th, 0), false, String(th)); if (solved(th, 30)) some++; }
  assert.ok(some > 20);
});
test('伝言の回数', () => {
  const line: Point[] = [[0, 0], [1, 0], [2, 0], [5, 0]];
  assert.deepEqual(hops(line, 1, 0), [0, 1, 2, Infinity]); assert.deepEqual(hops(line, 3, 0), [0, 1, 1, 2]);
});
