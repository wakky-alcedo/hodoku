import { L, R, T, night, panel, white } from './panel.ts';
/** 壁の鏡に人がぶつかったとき。クッションと、曲がりを抑える枠 */
panel('mirrorwall', () => ({
  ask: '暗い部屋の鏡の壁に、人がぶつかったら？', alt: '横から見た鏡と壁。ぶつかった力で鏡がどう動くか', h: 330, play: 'ぶつかる', until: 1.6,
  ctl: [{ k: 'pad', label: '裏にクッションを入れる', on: false }, { k: 'frame', label: '裏に四角い枠を付ける', on: false }],
  draw: (v) => {
    const f = v.t > 0 ? Math.sin(Math.min(1, v.t / 1.6) * Math.PI) : 0, push = v.pad ? f * 26 : 0, bend = f * (v.frame ? 5 : v.pad ? 30 : 16), x = 380 + push, wall = v.pad ? 440 : 392, broken = v.t >= 0.8 && !(v.pad && v.frame);
    return [night(330) + R(wall, 20, 680 - wall, 290, 'var(--sub)') + T(wall + 90, 50, '壁', '') + (v.pad ? R(x + 8, 34, wall - x - 8, 262, 'var(--glow-moegi)', 'opacity=".7"') : '') + (v.frame ? R(x + 8, 50, 16, 22, 'var(--moon)') + R(x + 8, 258, 16, 22, 'var(--moon)') : '') + L(`M${x} 34Q${x + bend * 2} 165 ${x} 296`, '#fff', 8) + (broken ? L(`M${x + bend} 165l-22 -26l8 -18M${x + bend} 165l-26 12l-2 24M${x + bend} 165l-12 40`, 'var(--glow-akane)', 3) : '')
      + `<circle cx="${v.t ? 340 + push * 1.5 + f * 8 : 190}" cy="150" r="26" fill="var(--glow-ai)"/>` + L(`M${(v.t ? 340 + push * 1.5 + f * 8 : 190) - 4} 178V250`, 'var(--glow-ai)', 18) + T(230, 44, '鏡', `${white} text-anchor="end"`) + L('M238 40H372', '#fff', 1),
      v.t === 0 ? '裏の作りを選んでから、ぶつけてみてください。' : v.pad && v.frame ? 'クッションが沈んで勢いを受け止め、枠が鏡の曲がりを抑えます。枠は、クッションにあけた穴に埋まる形です。' : v.pad ? '勢いはやわらぎますが、鏡そのものが大きく曲がり、割れやすくなります。' : '壁に押しつけられ、逃げ場がありません。鏡が割れたり、人がけがをしたりします。'];
  },
}));
