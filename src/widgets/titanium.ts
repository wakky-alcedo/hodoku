import { L, R, T, night, panel, seq, white } from './panel.ts';
/** チタンに電気を流すと、膜の厚さで色が変わる。削る向きで光り方が変わる */
panel('titanium', () => {
  const steps: [number, string, string][] = [[5, '#b9b7b0', '銀に近い色'], [12, '#c39a4e', '金'], [22, '#7a4b8c', '紫'], [30, '#2f63c8', '青'], [50, '#7db4d8', '水色'], [70, '#d9c84a', '黄'], [90, '#c46a9a', '赤紫'], [111, '#4fa58a', '緑']];
  return {
    ask: '塗料を使わずに、金属に色を付けます。電圧を変えると？', alt: '電気を流して色が付いたチタンの板', h: 330,
    ctl: [{ k: 'v', label: '電圧', min: 5, max: 110, step: 5, v: 5, show: (x) => `${x}V` }, { k: 'cut', label: 'いろいろな向きに削っておく', on: true }, { k: 'eye', label: '見る向き', min: 0, max: 180, step: 10, v: 40, show: (x) => `${x}度` }],
    draw: (v) => {
      const s = steps.find(([a]) => v.v <= a)!;
      return [night(330) + R(130, 40, 420, 200, s[1], 'rx="8"') + seq(12).map((i) => { const cx = 165 + (i % 6) * 70, cy = 90 + Math.floor(i / 6) * 100, d = v.cut ? (i * 47) % 180 : 90, g = Math.abs(Math.cos(((d - v.eye) * Math.PI) / 180)) ** 4; return seq(5).map((k) => `<path d="M${cx - 30} ${cy - 22 + k * 11}H${cx + 30}" stroke="#fff" stroke-width="3" opacity="${(0.06 + g * 0.55).toFixed(2)}" transform="rotate(${d} ${cx} ${cy})"/>`).join(''); }).join('') + L('M150 292H290M390 292H530', 'var(--sub)', 3) + T(340, 298, `${v.v}V`, `${white} text-anchor="middle"`) + T(560, 298, '－', white) + T(118, 298, '＋', `${white} text-anchor="end"`),
        `この図では${s[2]}になります。表面にできる透明な膜が厚くなると、強め合う光の色が変わるためです。` + (v.cut ? '削った向きが場所ごとに違うので、見る向きを変えると、光る場所が移ります。' : '削る向きがそろっていると、全体が一度に光ったり暗くなったりします。') + '色と電圧の対応は目安で、公報の例は約30Vで青です。'];
    },
  };
});
