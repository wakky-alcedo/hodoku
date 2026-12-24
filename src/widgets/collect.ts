import { GLOWS, L, R, T, night, panel, white } from './panel.ts';
const NAMES = ['クジラ', 'シカ', 'トリ'], who = (p: number, t: number) => (p + Math.floor(t / 10)) % 3;
/** 写真の中身は調べず、「どこで・何時に撮ったか」と出る予定の表を照らし合わせる */
panel('collect', () => ({
  ask: '画面の動物を撮って集めます。写真を調べずに、何を撮ったか当てるには？', alt: '3つの場所の画面と、出る予定の表', h: 340,
  ctl: [{ k: 'p', opts: ['場所1で撮る', '場所2で撮る', '場所3で撮る'] }, { k: 't', label: '時刻', min: 0, max: 59, v: 14, show: (x) => `10時${String(x).padStart(2, '0')}分` }],
  draw: (v) => {
    const col = Math.floor(v.t / 10), a = who(v.p, v.t);
    return [night(340) + [0, 1, 2].map((i) => R(20 + i * 220, 20, 200, 86, GLOWS[who(i, v.t)], `rx="8" opacity="${i === v.p ? 0.95 : 0.3}"`) + T(120 + i * 220, 72, NAMES[who(i, v.t)], `fill="${i === v.p ? '#111' : '#fff'}" text-anchor="middle" font-weight="700"`)).join('') + R(20 + v.p * 220 - 4, 16, 208, 94, 'none', 'rx="10" stroke="#fff" stroke-width="4"') + T(20, 144, '端末が持っている予定の表', white)
      + [0, 1, 2].map((r) => T(20, 192 + r * 48, `場所${r + 1}`, white) + [0, 1, 2, 3, 4, 5].map((c) => R(110 + c * 92, 166 + r * 48, 86, 40, GLOWS[who(r, c * 10)], `rx="4" opacity="${r === v.p && c === col ? 1 : 0.28}"`)).join('')).join('') + R(108 + col * 92, 164 + v.p * 48, 90, 44, 'none', 'stroke="#fff" stroke-width="4" rx="5"') + L(`M${110 + ((v.t % 60) / 10) * 92} 158V304`, '#fff', 2, 'stroke-dasharray="4 5"'),
      `場所${v.p + 1}で10時${v.t}分に撮ったので、表を引いて「${NAMES[a]}をつかまえた」と決めます。写真を送ることも、中身を調べることも要らず、電波が届かなくても判定できます。`];
  },
}));
