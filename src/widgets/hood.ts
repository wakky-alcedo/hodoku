import { L, R, T, night, panel, white } from './panel.ts';
/** 天井の映写機を横から見上げたとき、レンズの光が目に入るか */
panel('hood', () => ({
  ask: '映像はそのまま。でも、横にいる人からまぶしいレンズを隠すには？', alt: '天井の映写機から下へ広がる光と、横に立つ人の視線', h: 340,
  ctl: [{ k: 'len', label: 'おおいの長さ', min: 0, max: 10, v: 0, show: (x) => (x ? `${x * 2}cm` : 'なし') }, { k: 'x', label: '人の場所', min: 60, max: 260, step: 10, v: 90, show: (x) => (x < 180 ? '横' : '下に近い') }],
  draw: (v) => {
    const lx = 340, ly = 74, h = v.len * 5, half = 34, eyeY = 250, s = (eyeY - ly) / (lx - v.x), hid = h > 0 && ly + half * s < ly + h, cut = half < h * 0.62 - 0 && h > 0 && h * 0.95 > half * 1.5;
    return [night(340) + R(0, 0, 680, 14, 'var(--sub)') + R(280, 20, 120, 40, '#fff', 'opacity=".85" rx="6"') + `<path d="M340 74L${340 - 190} 320H${340 + 190}Z" fill="var(--glow-ai)" opacity=".25"/>` + R(326, 58, 28, 16, 'var(--moon)', 'rx="4"') + (h ? L(`M${lx - half} 60V${ly + h}M${lx + half} 60V${ly + h}`, '#fff', 6) : '')
      + L(hid ? `M${v.x} ${eyeY}L${lx - half} ${ly + half * s}` : `M${v.x} ${eyeY}L${lx} ${ly}`, hid ? 'var(--glow-moegi)' : 'var(--glow-akane)', 3, 'stroke-dasharray="7 6"') + `<circle cx="${v.x}" cy="${eyeY}" r="13" fill="#fff"/>` + L(`M${v.x} 264V312`, '#fff', 7) + T(420, 48, '映写機', white) + (cut ? T(430, 120, '光が欠ける', 'fill="var(--glow-akane)"') : ''),
      cut ? 'おおいが長すぎて、広がる映像の光までさえぎっています。' : hid ? '目からレンズへの線を、おおいがさえぎりました。下へ向かう映像の光は、そのまま通ります。' : 'レンズがまともに見えています。映像より、映写機のほうが目立ってしまいます。'];
  },
}));
