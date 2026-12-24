import { seenCell } from '../lib/patent-demos.ts';
import { C, L, R, T, night, panel, seq, white } from './panel.ts';
const CAMS: [number, number][] = [[60, 250], [620, 250]], CELL = 40;
/** 2台のカメラが「触れている」と見たマス目が同じなら、本当に触れている */
panel('gridtouch', () => ({
  ask: '曲がった壁に触れたか、浮いているだけか。2台のカメラでどう見分ける？', alt: '床の面をマス目に分け、2台のカメラから手先を見る', h: 350,
  ctl: [{ k: 'x', label: '手の場所', min: 140, max: 540, step: 20, v: 340, show: (x) => `${x - 340}` }, { k: 'y', label: '面からの高さ', min: 0, max: 100, step: 5, v: 60, show: (x) => (x ? `${x / 5}cm` : '触れた') }],
  draw: (v) => {
    const by = 296, cells = CAMS.map((c) => seenCell(c, [v.x, v.y], CELL)), same = cells[0] === cells[1], bow = (x: number) => 14 * Math.sin((x / 680) * Math.PI), y = (x: number, h: number) => by - bow(x) - h;
    return [night(350) + seq(17).map((i) => { const x = i * CELL, k = cells.indexOf(i), col = same && k >= 0 ? 'var(--moon)' : k === 0 ? 'var(--glow-akane)' : k === 1 ? 'var(--glow-ai)' : 'var(--sub)'; return `<path d="M${x} ${y(x, 0)}L${x + CELL - 2} ${y(x + CELL, 0)}V340H${x}Z" fill="${col}" opacity="${k >= 0 ? 1 : 0.5}"/>`; }).join('')
      + CAMS.map(([cx, cy], i) => { const f = cx + ((v.x - cx) * cy) / (cy - v.y); return L(`M${cx} ${by - cy}L${v.x} ${y(v.x, v.y)}L${f} ${y(f, 0)}`, i ? 'var(--glow-ai)' : 'var(--glow-akane)', 2.5, 'stroke-dasharray="7 5"') + R(cx - 22, by - cy - 22, 44, 26, i ? 'var(--glow-ai)' : 'var(--glow-akane)', 'rx="5"'); }).join('') + L(`M${v.x} ${y(v.x, v.y) - 4}V${y(v.x, v.y) - 74}`, '#fff', 20) + C(v.x, y(v.x, v.y) - 8, 10, '#fff') + T(94, 44, 'カメラ1', white) + T(586, 44, 'カメラ2', `${white} text-anchor="end"`),
      same ? `どちらのカメラからも、同じマスに触れて見えます。だから本当に触れたと決めます。${v.y ? '浮きがごくわずかなときも、触れたとみなされます。' : ''}` : `片方には${cells[0] + 1}番目、もう片方には${cells[1] + 1}番目のマスに重なって見えます。食い違うので、手は浮いていると分かります。`];
  },
}));
