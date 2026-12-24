import { C, L, R, T, night, panel, white } from './panel.ts';
/** 空中に結ぶ像と、穴のあいた壁。壁があると、どこに目の焦点を合わせるかが分かる */
panel('aerial', () => ({
  ask: '何もない空中に映った像は、焦点を合わせにくいもの。目印を置くなら、どこ？', alt: '左は横から見た装置、右は見ている人の目に映るもの', h: 350,
  ctl: [{ k: 'wall', label: '穴のあいた壁を置く', on: false }, { k: 'd', label: '像から壁まで', min: 0, max: 900, step: 50, v: 600, show: (x) => `${x}mm` }],
  draw: (v) => {
    const good = v.wall && v.d <= 300, blur = !v.wall ? 7 : v.d / 100, x = 250 - v.d / 9;
    return [night(350) + T(16, 30, '横から', white) + R(20, 60, 12, 90, 'var(--glow-akane)', 'rx="3"') + T(40, 80, '表示装置', white) + R(60, 158, 120, 12, 'var(--glow-ai)', 'transform="rotate(-35 120 164)"') + T(40, 262, '結像させる板', white) + L('M34 105L120 164L250 128M34 135L120 170L250 150', 'var(--glow-akane)', 1.5, 'opacity=".7"') + R(247, 118, 6, 46, 'var(--moon)') + T(256, 106, '像', 'fill="var(--moon)"')
      + (v.wall ? R(x - 4, 40, 8, 74, '#fff') + R(x - 4, 170, 8, 130, '#fff') : '') + C(340, 140, 11, '#fff') + T(340, 176, '人', `${white} text-anchor="middle"`) + L('M390 20V330', '#fff', 1, 'opacity=".25"')
      + T(410, 30, '目に映るもの', white) + (v.wall ? R(410, 60, 250, 230, 'var(--glow-ai)', 'opacity=".55" rx="8"') + R(470, 110, 130, 130, 'var(--night)', 'rx="8"') : '') + `<g style="filter:blur(${blur.toFixed(1)}px)">` + C(535, 175, 42, 'var(--moon)') + C(535, 175, 20, 'var(--glow-akane)') + '</g>',
      good ? '像のすぐ近くに穴のふちがあるので、目は自然とそこに焦点を合わせ、像もはっきり見えます。壁には別の映像を映せます。公報の条件は、像から前後300mm以内です。' : v.wall ? '壁には焦点が合いますが、像は離れているのでぼやけます。壁を像に近づけてみてください。' : 'どの距離に像があるのか目で決めにくく、焦点が合いません。'];
  },
}));
