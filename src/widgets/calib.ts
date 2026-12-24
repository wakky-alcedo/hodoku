import { C, L, R, T, night, panel, white } from './panel.ts';
/** 画面とセンサのずれ直し。縮む枠が目を導き、輪が残り時間を示す */
panel('calib', () => ({
  ask: '画面の印を順に触って、センサのずれを直します。初めての人が迷わない工夫は？', alt: '画面の印のまわりで枠が縮み、輪が残り時間を示す', h: 330, play: '印を出す', until: 5,
  draw: (v) => {
    const shrink = Math.min(1, v.t / 1.6), hold = Math.max(0, Math.min(1, (v.t - 2) / 2.4)), s = 250 - 200 * shrink, hx = v.t < 2 ? 560 - (Math.min(v.t, 1.9) / 1.9) * 212 : 348, hy = v.t < 2 ? 300 - (Math.min(v.t, 1.9) / 1.9) * 122 : 178, done = v.t >= 4.4, a = hold * 2 * Math.PI;
    return [night(330) + (v.t > 0 ? R(340 - s, 165 - s * 0.6, s * 2, s * 1.2, 'var(--glow-ai)', 'opacity=".28" rx="12" stroke="var(--glow-ai)" stroke-width="3"') + L('M322 165H358M340 147V183', '#fff', 4) + C(340, 165, 26, 'none', 'stroke="var(--sub)" stroke-width="6"') + (hold > 0 && hold < 1 ? L(`M340 139A26 26 0 ${a > Math.PI ? 1 : 0} 1 ${(340 + 26 * Math.sin(a)).toFixed(1)} ${(165 - 26 * Math.cos(a)).toFixed(1)}`, 'var(--moon)', 6) : done ? C(340, 165, 26, 'none', 'stroke="var(--glow-moegi)" stroke-width="6"') : '') + `<path d="M${hx} ${hy}l10 -6l60 74l-16 14Z" fill="#fff"/>` : '') + (v.t > 2 && !done ? T(388, 160, `あと${((1 - hold) * 2.4).toFixed(1)}秒`, 'fill="var(--moon)"') : done ? T(388, 160, '次の印へ', 'fill="var(--glow-moegi)"') : ''),
      v.t === 0 ? 'ボタンを押すと、最初の印が出ます。' : v.t < 2 ? '大きな枠が印へ縮んでいき、どこを触ればよいかへ目を導きます。' : done ? '読みとりが終わりました。画面の場所とセンサの場所を、これで1か所結びつけました。' : '指が止まると、あとどれだけ触っていればよいかが出ます。早く離しすぎたり、長く押しすぎたりしません。'];
  },
}));
