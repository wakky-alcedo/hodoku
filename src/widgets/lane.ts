import { C, GLOWS, L, R, T, night, panel, seq, tap, white } from './panel.ts';
const POS = [[90, 80], [250, 70], [430, 90], [590, 80], [110, 240], [280, 250], [440, 230], [600, 250]], KIND = ['', '電車', '車'];
/** 同じ種類の積み木どうしを、映像の線路や道でつなぐ */
panel('lane', () => ({
  ask: '机の上に積み木を置くと、道ができます。どの積み木どうしがつながる？ 丸を押してみて。', alt: '8か所に積み木を置ける机', h: 330, play: '走らせる', state: { b0: 1, b1: 0, b2: 1, b3: 0, b4: 0, b5: 2, b6: 0, b7: 0 },
  tap: (i, v) => { v[`b${i}`] = (v[`b${i}`] + 1) % 3; },
  draw: (v) => {
    const of = (k: number) => seq(8).filter((i) => v[`b${i}`] === k), route = (k: number) => { const p = of(k).map((i) => POS[i]); if (p.length < 3) return p; const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length; const o = [...p].sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx)); return [...o, o[0]]; };
    const road = [1, 2].map((k) => { const r = route(k); if (r.length < 2) return ''; const d = 'M' + r.map((q) => q.join(' ')).join('L'), len = r.slice(1).map((q, i) => Math.hypot(q[0] - r[i][0], q[1] - r[i][1])), all = len.reduce((a, b) => a + b, 0); let s = (v.t * 130) % (r.length === 2 ? all * 2 : all); if (s > all) s = all * 2 - s; let i = 0; while (i < len.length - 1 && s > len[i]) s -= len[i++]; const f = s / len[i], x = r[i][0] + (r[i + 1][0] - r[i][0]) * f, y = r[i][1] + (r[i + 1][1] - r[i][1]) * f; return L(d, k === 1 ? '#fff' : 'var(--sub)', k === 1 ? 12 : 22) + L(d, 'var(--night)', k === 1 ? 7 : 2, k === 1 ? 'stroke-dasharray="4 9"' : 'stroke-dasharray="12 12"') + C(x, y, 12, GLOWS[k - 1]); }).join('');
    const n = [of(1).length, of(2).length], ok = n.filter((x) => x > 1).length;
    return [night(330) + road + POS.map(([x, y], i) => { const k = v[`b${i}`]; return `<g ${tap(i, `場所${i + 1}：${KIND[k] || '空き'}`)}><circle cx="${x}" cy="${y}" r="34" fill="${k ? 'var(--night)' : 'transparent'}" stroke="#fff" stroke-opacity="${k ? 1 : 0.4}" stroke-width="2"/>${k ? R(x - 20, y - 20, 40, 40, GLOWS[k - 1], 'rx="5"') + T(x, y + 56, KIND[k], `${white} text-anchor="middle"`) : ''}</g>`; }).join(''),
      ok ? `同じ種類の積み木（${[n[0] > 1 ? `電車${n[0]}個` : '', n[1] > 1 ? `車${n[1]}個` : ''].filter(Boolean).join('、')}）をつなぐ映像が出ました。置く場所を変えれば、道もその場で変わります。` : '同じ種類が2個以上ないと、道はできません。空いた丸を押して足してみてください。'];
  },
}));
