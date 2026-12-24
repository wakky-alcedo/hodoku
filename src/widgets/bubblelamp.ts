import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** シャボン玉のような照明。data-mode：shake=中の光る紐を風で揺らす、twist=吊り線のねじれで回す */
panel('bubblelamp', ({ mode = 'shake' }) => mode === 'shake' ? {
  ask: '薄い膜の中で光る紐を揺らすと、輝きはどう変わる？', alt: '透明な膜の中に、光る紐とファンがある照明', h: 330, play: 'ファンを回す',
  ctl: [{ k: 'gum', label: '紐の一部をゴムに留める', on: true }],
  draw: (v) => {
    const s = (i: number) => (v.t ? Math.sin(v.t * (1.7 + i * 0.4) + i * 2) : 0), amp = v.gum ? 34 : 12;
    return [night(330) + C(340, 165, 135, '#fff', 'fill-opacity=".05" stroke="#fff" stroke-width="2" stroke-opacity=".6"') + seq(3).map((i) => `<ellipse cx="${300 + i * 34 + s(i) * amp * 0.7}" cy="${95 + i * 20 + s(i + 1) * 12}" rx="${30 - i * 6}" ry="9" fill="${['var(--glow-akane)', 'var(--glow-ai)', 'var(--glow-moegi)'][i]}" opacity=".5" transform="rotate(${-30 + s(i) * 16} 320 100)"/>`).join('')
      + R(330, 180, 20, 90, 'var(--sub)', 'rx="4"') + (v.gum ? L(`M270 230Q340 ${230 + s(1) * 14} 410 230`, 'var(--moon)', 3) : '') + seq(4).map((i) => { const x = 262 + i * 52; return L(`M340 200Q${x + s(i) * amp} ${120 + i * 6 + s(i + 2) * amp * 0.5} ${v.gum ? 280 + i * 40 : 334 + i * 4} ${v.gum ? 230 + s(1) * 8 : 262}`, '#fff', 4) + seq(5).map((k) => C(340 + (x + s(i) * amp - 340) * (k / 5) * 1.05, 200 - (74 - i * 4) * (k / 5) + (v.t ? s(i + k) * 4 : 0), 4.5, 'var(--moon)')).join(''); }).join('') + L('M322 286l36 0M340 270v16', 'var(--glow-ai)', 5) + T(372, 292, 'ファン', white) + (v.gum ? T(430, 236, 'ゴム', 'fill="var(--moon)"') : ''),
      !v.t ? '止まっていると、ガラスの照明と同じで、輝き方は変わりません。' : v.gum ? '紐は、片方が基板に、もう片方がゴムに留まっています。ゴムが伸び縮みする分だけ大きく揺れ、膜に映る光が動きつづけます。' : '固い所だけに留めると、揺れが小さくなります。'];
  },
} : {
  ask: '回しつづけるモーターを使わずに、行ったり来たり回すには？', alt: '1本の線で吊った丸い照明。線のねじれと、回る向き', h: 340, play: '中の回転子を回す', until: 9,
  draw: (v) => {
    const on = v.t > 0 && v.t < 3, a = v.t <= 3 ? 2.6 * Math.sin((v.t / 3) * Math.PI / 2) : 2.6 * Math.cos((v.t - 3) * 1.6) * Math.exp(-(v.t - 3) * 0.22), n = Math.abs(a), dir = v.t < 3 ? 1 : Math.sign(-Math.sin((v.t - 3) * 1.6)) || -1;
    return [night(340) + R(280, 10, 120, 10, 'var(--sub)') + seq(16).map((i) => { const y = 20 + i * 7, p = i / 15 * a * 3; return `<path d="M${(340 + 5 * Math.sin(p)).toFixed(1)} ${y}L${(340 + 5 * Math.sin(p + a * 0.2)).toFixed(1)} ${y + 7}M${(340 - 5 * Math.sin(p)).toFixed(1)} ${y}L${(340 - 5 * Math.sin(p + a * 0.2)).toFixed(1)} ${y + 7}" stroke="var(--moon)" stroke-width="2.5" stroke-linecap="round"/>`; }).join('') + C(340, 230, 96, '#fff', 'fill-opacity=".06" stroke="#fff" stroke-width="2" stroke-opacity=".7"')
      + seq(5).map((i) => { const q = a * 1.6 + i * 1.257, z = Math.cos(q); return `<ellipse cx="${(340 + 70 * Math.sin(q)).toFixed(1)}" cy="${200 + i * 14}" rx="${(8 + 16 * Math.abs(z)).toFixed(1)}" ry="10" fill="${['var(--glow-akane)', 'var(--glow-ai)', 'var(--glow-moegi)'][i % 3]}" opacity="${z > 0 ? 0.85 : 0.25}"/>`; }).join('') + C(340, 230, 16, on ? 'var(--glow-akane)' : 'var(--sub)') + T(460, 236, on ? '回転子：動く' : '回転子：止まる', white) + T(370, 76, `ねじれ ${n.toFixed(1)}`, 'fill="var(--moon)"')
      + (v.t > 0 && v.t < 9 ? L(dir > 0 ? 'M250 318Q340 344 430 318M430 318l-14 -4M430 318l-8 11' : 'M430 318Q340 344 250 318M250 318l14 -4M250 318l8 11', '#fff', 3) : ''),
      v.t === 0 ? 'ボタンを押すと、球の中の回転子だけが回りはじめます。' : on ? '中の回転子が回る反動で、球は反対に回り、吊り線がねじれていきます。' : v.t < 9 ? '回転子を止めました。線のねじれがほどける力で、球が逆に回ります。勢いで行きすぎ、また戻ります。' : '揺れがおさまりました。もう一度押せます。'];
  },
});
