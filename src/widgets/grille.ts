import { L, R, T, mid, night, panel, seq, white } from './panel.ts';
/** 四角い穴の板を2枚ずらす。正面から穴の奥が見えず、空気は回りこむ */
panel('grille', () => ({
  ask: '空気は通すのに、奥の暗い穴は見えない。板を2枚どう重ねる？', alt: '左は正面から見た板、右は横から見た空気の道', h: 340,
  ctl: [{ k: 's', label: '後ろの板をずらす', min: 0, max: 10, v: 0, show: (x) => `${x * 10}%` }],
  draw: (v) => {
    const c = 34, sh = (v.s / 10) * c, front = (i: number, j: number) => (i + j) % 2 === 0; let dark = 0, open = 0;
    const cells = seq(7).flatMap((i) => seq(7).map((j) => { const x = 40 + i * c, y = 60 + j * c; if (front(i, j)) return R(x, y, c, c, 'var(--glow-ai)', 'opacity=".9"'); open += c; dark += c - sh; return R(x, y, c - sh, c, '#000') + R(x + c - sh, y, sh, c, 'var(--ai)'); })).join('');
    const p = Math.round((dark / open) * 100);
    return [night(340) + T(40, 40, '正面から', white) + cells + T(400, 40, '横から', white) + seq(4).map((i) => R(470, 60 + i * 68, 12, 34, 'var(--glow-ai)') + R(530, 60 + i * 68 + sh, 12, 34, 'var(--ai)')).join('') + seq(3).map((i) => { const y = 111 + i * 68; return L(`M640 ${y + sh}H545Q506 ${y + sh} 500 ${y + sh / 2}T440 ${y}M452 ${y - 7}L440 ${y}L452 ${y + 7}`, '#fff', 2.5); }).join('') + T(476, 330, '手前', `${white} ${mid}`) + T(552, 330, '奥', `${white} ${mid}`),
      p === 0 ? '手前の穴の奥には、必ず後ろの板の面があります。暗い通風口は見えません。板のあいだにすき間があるので、空気は曲がって通れます。' : `手前の穴のうち、${p}%から奥の暗がりが見えています。`];
  },
}));
