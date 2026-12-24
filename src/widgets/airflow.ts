import { C, L, R, T, night, panel, seq, white } from './panel.ts';
import { arrow } from './base.ts';
/** 送風機で囲んだ空間に渦を作る。data-mode：ball=浮かべた玉、foam=泡のかたまり、control=泡を見て風を変える、tumble=寝かせた軸で回す */
panel('airflow', ({ mode = 'ball' }) => {
  if (mode === 'tumble') return {
    ask: '渦の軸を寝かせると、煙や泡のかたまりはどう動く？', alt: '4本の柱と2本の梁で囲んだ空間。風の向きと、浮いているかたまりの動き', h: 330, play: '風を出す',
    ctl: [{ k: 'lie', opts: ['軸を立てる', '軸を寝かせる'], v: 1 }],
    draw: (v) => {
      const a = v.t * 1.4, blobs = seq(5).map((i) => { const b = a - i * 0.32; return v.lie ? [340 + 92 * Math.sin(b), 170 - 92 * Math.cos(b), 26 - i * 3] : [340 + 150 * Math.sin(b), 200 + 34 * Math.cos(b), 26 - i * 3]; });
      return [night(330) + [130, 550].map((x) => R(x - 9, 40, 18, 260, 'var(--glow-ai)', 'rx="6" opacity=".8"')).join('') + R(130, 34, 420, 16, 'var(--glow-ai)', `rx="6" opacity="${v.lie ? 0.9 : 0.25}"`)
        + (v.lie ? L('M340 58A112 112 0 1 1 228 170', '#fff', 2, 'stroke-dasharray="3 8" opacity=".6"') + arrow(228, 172, 228, 150, '#fff', 3) : L('M170 200a170 40 0 1 0 340 0a170 40 0 1 0 -340 0', '#fff', 2, 'stroke-dasharray="3 8" opacity=".6"'))
        + blobs.map(([x, y, r], i) => C(x, y, r, '#fff', `opacity="${0.9 - i * 0.16}"`)).join('') + T(20, 30, v.lie ? '横から見た図' : 'ななめから見た図', white),
        v.lie ? '渦の軸が水平なので、かたまりは上へ、下へと1回転します。梁からも風を出すことで、上を通る流れができます。' : 'これまでの縦の渦です。かたまりは、同じ高さで横に回ります。'];
    },
  };
  const control = mode === 'control', foam = mode !== 'ball';
  return {
    ask: control ? '泡のかたまりが痩せてきました。風をどう変えれば浮いていられる？' : `囲んだ送風機の風を強くすると、${foam ? '泡のかたまり' : '玉'}はどこで止まる？`,
    alt: '左は上から見た送風機の並び、右は横から見た高さ', h: 330,
    ctl: [{ k: 'wind', label: '風の強さ', min: 0, max: 10, v: 3 }, ...(control ? [{ k: 'size', label: '泡の量', min: 2, max: 10, v: 6 }, { k: 'auto', label: 'センサに任せる', on: false }] : [])],
    draw: (v) => {
      if (control && v.auto) v.wind = Math.round(2 + v.size * 0.6);
      const need = control ? 2 + v.size * 0.6 : 5.6, d = v.wind - need, y = Math.max(58, Math.min(272, 165 - d * 34)), fans = seq(8).map((i) => (i * Math.PI) / 4), size = control ? v.size : 6;
      const body = (x: number, yy: number, k = 1) => foam ? seq(7).map((i) => C(x + Math.cos(i * 2.4) * size * 3.4 * k, yy + Math.sin(i * 2.4) * size * 1.8 * k, (8 + size * 1.7) * k, '#fff', 'opacity=".85"')).join('') : C(x, yy, 26 * k, 'var(--glow-akane)');
      return [night(330) + T(20, 30, '上から', white) + T(370, 30, '横から', white) + L('M350 20V310', '#fff', 1, 'opacity=".25"')
        + fans.map((a) => { const x = 175 + 118 * Math.cos(a), yy = 180 + 118 * Math.sin(a), l = 14 + v.wind * 3; return C(x, yy, 12, 'var(--glow-ai)') + (v.wind ? arrow(x, yy, x - Math.sin(a) * l - Math.cos(a) * l * 0.4, yy + Math.cos(a) * l - Math.sin(a) * l * 0.4, '#fff', 3) : ''); }).join('') + body(175, 180, 0.8)
        + R(400, 296, 230, 8, 'var(--glow-ai)', 'rx="4"') + L('M372 165H640', 'var(--moon)', 1.5, 'stroke-dasharray="5 6"') + T(372, 155, '宙の中ほど', 'fill="var(--moon)"') + (v.wind ? seq(3).map((i) => arrow(440 + i * 75, 290, 440 + i * 75, 286 - v.wind * 9, '#fff', 3)).join('') : '') + body(515, y)
        + (control ? T(400, 60, `要る風 ${need.toFixed(1)}`, white) : ''),
        d < -1 ? '風が足りず、下に沈んでいます。' : d > 1 ? '風が強すぎて、上へ押し上げられています。' : control && v.auto ? '泡の量をセンサで見て、それに合う強さへ風を直しました。泡の量を変えても、中ほどにとどまります。' : '沈む分と持ち上げる風がつり合い、宙の中ほどにとどまっています。'];
    },
  };
});
