import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 虹は、太陽と反対の点を中心にした半径およそ42度の輪。下にも水滴があれば輪がつながる */
panel('rainbow', () => ({
  ask: '虹を、地面で切れない「輪」にするには？', alt: '観察台から見える虹。水滴がある範囲にだけ色が出る', h: 350,
  ctl: [{ k: 'sun', label: '太陽の高さ', min: 5, max: 75, step: 5, v: 20, show: (x) => `${x}度` }, { k: 'high', label: '奥の高い所から、左右2つで水をまく', on: true }, { k: 'low', label: '足もとの低い所からも水をまく', on: false }],
  draw: (v) => {
    const s = 2.2, hy = 110, cy = hy + v.sun * s, r = 42 * s, col = ['var(--glow-akane)', 'var(--moon)', 'var(--glow-moegi)', 'var(--glow-ai)'];
    const split = cy + r * 0.2, on = (y: number) => (y < split ? !!v.high : !!v.low);
    const arcs = seq(120).map((i) => { const a = (i / 120) * 2 * Math.PI, y = cy + r * Math.sin(a); return on(y) && y < 340 ? col.map((c, k) => C(340 + (r - k * 6) * Math.cos(a), cy + (r - k * 6) * Math.sin(a), 4, c)).join('') : ''; }).join('');
    const drops = seq(90).map((i) => { const x = 60 + ((i * 97) % 560), y = 20 + ((i * 61) % 310); return on(y) ? C(x, y, 1.6, '#fff', 'opacity=".55"') : ''; }).join('');
    const full = v.high && v.low && cy + r < 340;
    return [night(350) + R(0, hy, 680, 230, 'var(--moegi)', 'opacity=".22"') + L(`M0 ${hy}H680`, '#fff', 1, 'opacity=".5"') + T(14, hy - 10, '地平線', white) + drops + arcs + C(340, cy, 4, '#fff') + T(340, cy + 28, '頭の影', `${white} text-anchor="middle"`),
      full ? '輪がつながりました。虹は自分の頭の影をかこむ円なので、上にも下にも水滴があれば、切れずに見えます。' : v.high && v.low ? '輪の下のほうが見える範囲から外れています。台が高いほど下まで見えます。' : v.high ? (v.sun < 42 ? '見なれた弓形の虹です。足もとに水滴が無いので、下の半分が出ません。' : '太陽が高いので、虹の中心がぐっと下がりました。地面より下の部分を出すには、足もとの水滴が要ります。') : v.low ? '下の半分だけが見えています。上のほうの水滴が足りません。' : '水滴が無いところには、虹は出ません。'];
  },
}));
