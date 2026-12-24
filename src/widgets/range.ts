import { C, GLOWS, L, R, T, night, panel, seq, white } from './panel.ts';
/** 端末が大画面のどこを写しているかを割り出し、その場所だけ映像を変える */
panel('range', () => ({
  ask: 'カメラを向けた所にだけ、何かを出現させるには？ 画面の上をなぞってみて。', alt: '大きな画面と、端末で写している範囲', h: 340, state: { x: 200, y: 130 },
  ctl: [{ k: 'on', opts: ['写すだけ', '写した所に動物を出す'] }],
  move: (x, y, v) => { v.x = Math.max(80, Math.min(400, x)); v.y = Math.max(80, Math.min(240, y)); },
  draw: (v) => {
    const stars = seq(40).map((i) => [30 + ((i * 197) % 430), 40 + ((i * i * 23) % 240), i] as const), inside = stars.filter(([x, y]) => Math.abs(x - v.x) < 58 && Math.abs(y - v.y) < 42), pic = (x: number, y: number, i: number, k: number) => C(x, y, 7 * k, GLOWS[i % 4]), deer = (x: number, y: number, k: number) => L(`M${x - 22 * k} ${y + 24 * k}V${y}H${x + 16 * k}V${y + 24 * k}M${x + 16 * k} ${y}L${x + 26 * k} ${y - 18 * k}l${-8 * k} ${-12 * k}M${x + 26 * k} ${y - 18 * k}l${9 * k} ${-12 * k}`, '#fff', 5 * k);
    return [night(340) + R(20, 30, 450, 260, 'var(--glow-ai)', 'opacity=".18"') + T(20, 318, '大きな画面', white) + stars.map(([x, y, i]) => pic(x, y, i, 1)).join('') + (v.on ? deer(v.x, v.y, 1) : '') + R(v.x - 58, v.y - 42, 116, 84, 'none', 'stroke="var(--moon)" stroke-width="4" rx="6"') + R(500, 70, 164, 190, '#000', 'rx="14" stroke="#fff" stroke-width="4"') + inside.map(([x, y, i]) => pic(582 + (x - v.x) * 1.25, 165 + (y - v.y) * 1.6, i, 1.3)).join('') + (v.on ? deer(582, 165, 1.3) : '') + T(582, 290, '端末', `${white} text-anchor="middle"`),
      v.on ? '写真の模様から、画面のどこを写しているかを割り出し、その範囲に動物を出しました。本物の画面にも同時に現れます。' : `写っている模様${inside.length}個の並びを手がかりに、大きな画面のどの範囲かが分かります。`];
  },
}));
