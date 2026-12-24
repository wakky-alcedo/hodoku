import { C, GLOWS, L, R, T, night, panel, white } from './panel.ts';
/** 入場のとき、時刻ごとに決まる効果が顔写真にかかる。作りおきの偽物は効果が合わない */
panel('effect-ticket', () => ({
  ask: '係の人が、見ただけで偽のチケットに気づくには？', alt: '本物と偽物のチケットを並べた画面', h: 340,
  ctl: [{ k: 't', label: '入場の時刻', min: 0, max: 3, v: 0, show: (x) => `18:0${x * 2}` }],
  draw: (v) => {
    const face = (x: number, e: number) => R(x, 50, 200, 230, GLOWS[e], 'rx="12"') + C(x + 100, 130, 42, '#fff') + `<path d="M${x + 40} 236q60 -90 120 0Z" fill="#fff"/>` + (e % 2 ? L(`M${x + 20} 80H${x + 180}M${x + 20} 160H${x + 180}M${x + 20} 220H${x + 180}`, GLOWS[e], 7) : [40, 100, 160].map((d) => C(x + d, 74, 8, '#fff') + C(x + d, 254, 8, '#fff')).join('')), ok = v.t === 0;
    return [night(340) + T(140, 34, '本物', `${white} text-anchor="middle"`) + face(40, v.t) + T(380, 34, '18:00に作った偽物', `${white} text-anchor="middle"`) + face(280, 0) + T(590, 110, 'この時刻の', `${white} text-anchor="middle"`) + T(590, 140, '見た目', `${white} text-anchor="middle"`) + R(550, 160, 80, 60, GLOWS[v.t], 'rx="8"') + T(140, 314, '通す', 'fill="var(--glow-moegi)" text-anchor="middle"') + T(380, 314, ok ? '区別できない' : '止める', `fill="${ok ? 'var(--moon)' : 'var(--glow-akane)'}" text-anchor="middle"`),
      ok ? '同じ時刻なら、見た目は同じです。時刻を進めてみてください。' : '発行を頼んだ時刻で、サーバが顔写真にかける効果が変わります。前もって作った画像は、いまの見た目と合いません。高い読みとり機がなくても、目で分かります。'];
  },
}));
