import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 半分透ける鏡の裏に画面を置き、道具の動きに合わせて光を出す */
panel('magicmirror', () => ({
  ask: '鏡の中で、ブラシの跡がきらめいたら？ 鏡の上をなぞってみて。', alt: '顔が映る鏡と、ブラシの跡に出る光', h: 350, state: { n: 0, x: 440, y: 230, ...Object.fromEntries(seq(26).flatMap((i) => [[`x${i}`, 0], [`y${i}`, 0]])) },
  ctl: [{ k: 'on', label: '裏の画面を光らせる', on: true }],
  move: (x, y, v) => { if (Math.hypot(x - v.x, y - v.y) < 9 && v.n) return; v[`x${v.n % 26}`] = x; v[`y${v.n % 26}`] = y; v.n++; v.x = x; v.y = y; },
  draw: (v) => [night(350) + R(190, 14, 300, 322, '#fff', 'opacity=".14" rx="150" stroke="#fff" stroke-width="4"') + C(340, 160, 74, 'var(--sub)') + C(314, 150, 6, '#111') + C(366, 150, 6, '#111') + L('M318 192q22 16 44 0', '#111', 4) + `<path d="M240 330q100 -110 200 0Z" fill="var(--sub)"/>` + (v.on ? seq(Math.min(26, v.n)).map((i) => { const a = (v.n - 1 - i + 260) % 26, r = 16 * (1 - a / 30); return C(v[`x${i}`] + Math.sin(i * 5) * 8, v[`y${i}`] + Math.cos(i * 7) * 8, r * 0.55, ['var(--moon)', 'var(--glow-akane)', '#fff'][i % 3]); }).join('') : '') + `<path d="M${v.x} ${v.y}l70 60l10 -12l-66 -58Z" fill="var(--glow-ai)"/>` + C(v.x, v.y, 11, '#fff') + T(16, 32, 'なぞる：ブラシ', white),
    !v.on ? 'ただの鏡です。映るのは、そこにある物だけです。' : v.n < 3 ? '鏡は光の半分ほどを通します。裏の画面が光った所だけ、鏡の像に光が重なります。' : 'センサがブラシの場所と動きを読み、鏡の裏の画面の、ちょうど重なる場所に光を出しました。'],
}));
