import { C, L, R, T, night, panel, seq, tap, white } from './panel.ts';
const NAMES = ['地図', '写真', '予定'];
/** 滝を流れる情報のカード。触ると、触った人の端末に中身が届く */
panel('fluidinfo', () => ({
  ask: '滝に、情報のカードが流れています。欲しいカードを触ると？', alt: '水の線が流れる滝と、流れ落ちるカード', h: 350, play: '水を流す', state: { got: -1 },
  tap: (i, v) => { v.got = i; },
  draw: (v) => {
    const w = (x: number, y: number) => x + 26 * Math.exp(-(((y - 190) / 55) ** 2)) * Math.sign(x - 250), rows = seq(15);
    const cards = NAMES.map((n, i) => { const y = ((v.t * 46 + i * 118 + 60) % 380) - 20, x = w(150 + i * 96, y) + Math.sin(v.t * 1.2 + i * 2) * 8; return `<g ${tap(i, `${n}のカードに触る`)}>` + R(x - 36, y - 24, 72, 48, v.got === i ? 'var(--moon)' : '#fff', 'rx="6"') + T(x, y + 7, n, 'fill="#111" text-anchor="middle"') + '</g>'; }).join('');
    return [night(350) + rows.map((i) => { const x = 60 + i * 27; return L('M' + seq(15).map((k) => `${(w(x, k * 25) + Math.sin(k * 0.8 + v.t * 3 + i) * 3).toFixed(1)} ${k * 25}`).join('L'), 'var(--glow-ai)', 2.5, `opacity="${0.35 + (i % 3) * 0.2}" stroke-dasharray="40 10" stroke-dashoffset="${(-v.t * 90).toFixed(0)}"`); }).join('') + `<ellipse cx="250" cy="196" rx="24" ry="20" fill="var(--sub)"/>` + cards + R(520, 90, 130, 200, '#000', 'rx="16" stroke="#fff" stroke-width="4"') + T(585, 74, '触った人の端末', `${white} text-anchor="middle"`) + (v.got >= 0 ? R(538, 130, 94, 64, 'var(--moon)', 'rx="8"') + T(585, 168, NAMES[v.got], 'fill="#111" text-anchor="middle"') + T(585, 230, '届いた', `${white} text-anchor="middle"`) : C(585, 180, 4, '#fff')),
      v.got < 0 ? '水の流れを計算し、カードもその水に流されるように動かします。水を流して、カードを触ってみてください。' : `「${NAMES[v.got]}」のカードと、それを触った人の両方を見つけ、その人の端末にだけ中身を送りました。`];
  },
}));
