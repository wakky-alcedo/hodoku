import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** スプリンクラーの周りの、物を置けない円柱を避けて照明を吊る */
panel('sprinkler', () => ({
  ask: 'スプリンクラーの真下にも照明を並べたい。どう吊る？', alt: '横から見た天井。スプリンクラーの周りの空けておく範囲と、吊った照明', h: 340,
  ctl: [{ k: 'how', opts: ['天井から直接', '真下を空ける', '柱と受けで避ける'] }],
  draw: (v) => {
    const xs = seq(11).map((i) => 60 + i * 56), inz = (x: number) => Math.abs(x - 340) < 86;
    return [night(340) + R(0, 0, 680, 22, 'var(--sub)') + R(254, 22, 172, 96, 'var(--glow-akane)', 'opacity=".28" stroke="var(--glow-akane)" stroke-width="2" stroke-dasharray="6 5"') + R(334, 22, 12, 14, '#fff') + L('M328 38H352', '#fff', 4) + T(340, 66, '空けておく範囲', `${white} text-anchor="middle"`)
      + (v.how === 2 ? L('M240 22V130M440 22V130', 'var(--moon)', 6) + R(234, 126, 212, 8, 'var(--moon)') : '') + xs.map((x) => { if (inz(x) && v.how === 1) return ''; const top = inz(x) && v.how === 2 ? 134 : 22, bad = inz(x) && v.how === 0; return L(`M${x} ${top}V320`, bad ? 'var(--glow-akane)' : '#fff', 1.5, 'opacity=".7"') + seq(9).map((i) => i * 32 + 50).filter((y) => y > top + 6).map((y) => C(x, y, 5, bad ? 'var(--glow-akane)' : 'var(--glow-ai)')).join(''); }).join('') + (v.how === 2 ? T(456, 118, '吊柱', 'fill="var(--moon)"') : ''),
      ['赤い線は、水がまかれるのを邪魔するので置けません。', '決まりは守れますが、光の列に大きなすき間ができます。公報によると、以前はここを人の通り道にしていました。', '柱は範囲の外に立て、受けは範囲より下に置きます。円柱の範囲に入らないまま、真下にも光を並べられます。'][v.how] + 'たとえば公報は、水平に30cm、下に45cmという範囲を挙げています。'];
  },
}));
