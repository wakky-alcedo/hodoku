import { C, L, R, T, night, panel, white } from './panel.ts';
/** 背の高い筒が、先まで立つか。口を横切る帯が、上へ抜ける風を受ける */
panel('windsock', () => ({
  ask: '筒を長くすると、先が折れてしまいます。口に帯を1本渡すと？', alt: '下から風を送られて立つ、細長い筒の膜', h: 340,
  ctl: [{ k: 'len', label: '筒の長さ', min: 3, max: 10, v: 8, show: (x) => `${x}m` }, { k: 'band', label: '口に帯を渡す', on: false }],
  draw: (v) => {
    const h = v.len * 27, ok = v.band || v.len <= 5, top = 300 - h, k = 300 - 5 * 27 - 10;
    const tube = ok ? `M300 300V${top}H360V300Z` : `M300 300V${k}Q300 ${k - 34} 340 ${k - 34}Q420 ${k - 30} ${400 + (v.len - 5) * 8} ${k + (v.len - 5) * 20}L${360 + (v.len - 5) * 6} ${k + 8 + (v.len - 5) * 20}Q385 ${k + 8} 360 ${k + 14}V300Z`;
    return [night(340) + R(280, 300, 100, 26, 'var(--glow-ai)', 'rx="6"') + `<path d="${tube}" fill="var(--glow-akane)" opacity=".85" stroke="#fff" stroke-width="2"/>`
      + (ok ? L(`M330 280V${top + 34}M322 ${top + 44}L330 ${top + 32}L338 ${top + 44}`, '#fff', 3) + (v.band ? R(300, top - 3, 60, 8, 'var(--moon)') : '') + L(`M310 ${top - 8}q-6 -14 -16 -18M350 ${top - 8}q6 -14 16 -18`, '#fff', 2, 'opacity=".7"') : '')
      + (v.band ? C(520, 120, 74, 'none', 'stroke="#fff" stroke-width="3"') + R(446, 110, 148, 20, 'var(--moon)') + T(520, 226, '上から見た口', `${white} text-anchor="middle"`) : '') + T(392, 318, '送風機', white),
      ok ? (v.band ? '口から抜けようとする風が帯に当たり、先を上へ引っぱります。長くしても先まで立ちます。帯の両脇から空気は抜けます。' : 'この長さなら、中の空気の圧力だけで立っています。長くするとどうなるでしょうか。') : '先まで空気の力が届かず、途中で折れました。帯を渡してみてください。'];
  },
}));
