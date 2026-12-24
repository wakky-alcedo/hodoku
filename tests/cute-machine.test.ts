import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// ページの中の、動きの計算だけを取り出して試す
const html = readFileSync(new URL('../src/standalone/cute-machine.html', import.meta.url), 'utf8');
const src = html.match(/<script id="core">([\s\S]*?)<\/script>/)![1];
const Core = new Function(`${src};return Core`)();
const DT = 0.002, LIM = [0.2, 1.45];

const run = (q: object, goal: (t: number) => number, T = 14) => {
  const s = Core.start(0.4), b = Core.memory(0.4), ball = { x: 0.6, y: 0.04, vx: 0 };
  const log: { t: number; x: number; v: number; th: number; yaw: number; mode: string }[] = [];
  s.eye = 0.22;
  for (let i = 0; i < T / DT; i++) {
    ball.vx = Math.max(-3, Math.min(3, (goal(i * DT) - ball.x) * 12));
    ball.x += ball.vx * DT;
    Core.step(b, s, ball, q, DT, LIM);
    log.push({ t: i * DT, x: s.x, v: s.v, th: s.th, yaw: s.yaw, mode: b.mode });
  }
  return log;
};
const balls = {
  far: (t: number) => (t < 1 ? 0.6 : 1.5),
  back: (t: number) => (t < 1 ? 0.6 : t < 6 ? 1.5 : 0.1),
  rush: (t: number) => (t < 1 ? 1.3 : t < 1.6 ? 0.45 : 1.3),
  walk: (t: number) => 0.8 + 0.65 * Math.sin(t * 1.3),
  flip: (t: number) => 0.8 + 0.65 * Math.sign(Math.sin(t * 3)),
};

test('性格とボールの動かし方を変えても転ばず、部屋から出ない（810通り）', () => {
  let n = 0;
  const G = [0, 0.5, 1];
  for (const on of [true, false]) for (const energy of G) for (const fear of G) for (const wobble of G) for (const wait of [0, 0.3, 0.8])
    for (const goal of Object.values(balls)) {
      const log = run({ on, energy, fear, wobble, wait }, goal);
      n++;
      for (const p of log) if (!(Math.abs(p.th) < 0.35 && p.x > 0.05 && p.x < 1.6)) throw new Error(JSON.stringify({ on, energy, fear, wobble, wait, p }));
    }
  expect(n).toBe(810);
}, 60000);

test('向きを変えるとき、体が走り出すより先に頭が向く', () => {
  const log = run({ on: true, energy: 0.85, fear: 0.1, wait: 0.2, wobble: 0.4 }, balls.back).filter((p) => p.t > 6);
  const head = log.find((p) => p.yaw < -0.8)!.t, go = log.find((p) => p.mode === '追う' && p.v < -0.2)!.t;
  expect(go - head).toBeGreaterThan(0.1);
});

test('急に近づけると驚く。ふるまいなしでは驚かない', () => {
  const q = { energy: 0.5, fear: 0.9, wait: 0.3, wobble: 0.3 };
  expect(run({ on: true, ...q }, balls.rush).some((p) => p.mode === '驚く')).toBe(true);
  expect(run({ on: false, ...q }, balls.rush).some((p) => p.mode === '驚く')).toBe(false);
});
