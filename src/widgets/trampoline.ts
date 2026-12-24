import { C, GLOWS, L, R, T, night, panel, seq, tap, white } from './panel.ts';
/** 弾む半球を踏むと、上をすべる光がさえぎられて分かる */
panel('trampoline', () => ({
  ask: '弾む床に、センサを埋めずに「踏んだ」を知るには？ 球を押してみて。', alt: '弾む半球が並ぶ床と、その上をすべる検査の光', h: 330, state: { on: -1, c0: 0, c1: 1, c2: 0, c3: 2, c4: 1 },
  tap: (i, v) => { v.on = v.on === i ? -1 : i; if (v.on === i) v[`c${i}`] = (v[`c${i}`] + 1) % 3; },
  draw: (v) => [night(330) + R(30, 40, 120, 26, '#fff', 'rx="5" opacity=".85"') + T(90, 30, '映写機', `${white} text-anchor="middle"`) + R(10, 176, 20, 24, 'var(--glow-akane)') + L(`M30 188H${v.on >= 0 ? 84 + v.on * 128 - 12 : 660}`, 'var(--glow-akane)', 2.5, 'stroke-dasharray="8 5"') + T(660, 176, '検査の光', 'fill="var(--glow-akane)" text-anchor="end"') + R(0, 292, 680, 38, 'var(--sub)')
    + seq(5).map((i) => { const x = 84 + i * 128, d = v.on === i, h = d ? 52 : 84; return `<g ${tap(i, `${i + 1}つ目の球を踏む`)}><rect x="${x - 60}" y="100" width="120" height="192" fill="transparent"/><path d="M${x - 56} 292Q${x - 56} ${292 - h * 1.3} ${x} ${292 - h * 1.3 + 8}T${x + 56} 292Z" fill="${GLOWS[v[`c${i}`]]}"/></g>` + (d ? L(`M${x} 170V${230}M${x} 230l-12 6M${x} 230l12 6`, '#fff', 9) + C(x, 142, 15, '#fff') : ''); }).join(''),
    v.on < 0 ? '球の少し上を、目に見えない光が水平に走っています。だれもさえぎっていません。' : '足が光をさえぎった場所から、どの球を踏んだかが分かり、その球に当てる映像の色を変えました。球の中に配線を入れずにすみます。'],
}));
