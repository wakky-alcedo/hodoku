import { GLOWS, L, R, T, night, panel, seq, tap, white } from './panel.ts';
/** 選んだものを1回分の番号にまとめ、コード1つで渡す */
panel('session', () => ({
  ask: '店の画面で気に入った写真を選びます。何度もコードを読まずに持ち帰るには？', alt: '選べる6枚の写真と、渡されるコード', h: 340, state: { s0: 1, s1: 0, s2: 1, s3: 0, s4: 0, s5: 0 },
  tap: (i, v) => { v[`s${i}`] = 1 - v[`s${i}`]; }, ctl: [{ k: 'how', opts: ['1枚に1つのコード', 'まとめて1つのコード'] }],
  draw: (v) => {
    const pick = seq(6).filter((i) => v[`s${i}`]), n = v.how ? Math.min(1, pick.length) : pick.length;
    const code = (x: number, y: number, k: number) => R(x, y, 7 * k, 7 * k, '#fff') + seq(25).map((i) => ((i * i * 7 + i * 3 + pick.length) % 5 < 3 || [0, 4, 20].includes(i) ? R(x + k + (i % 5) * k, y + k + Math.floor(i / 5) * k, k, k, '#111') : '')).join('');
    return [night(340) + seq(6).map((i) => { const x = 20 + (i % 3) * 116, y = 40 + Math.floor(i / 3) * 130; return `<g ${tap(i, `写真${i + 1}${v[`s${i}`] ? '（選択中）' : ''}`)}>` + R(x, y, 104, 110, GLOWS[i % 4], `rx="8" opacity="${v[`s${i}`] ? 1 : 0.35}"${v[`s${i}`] ? ' stroke="#fff" stroke-width="4"' : ''}`) + (v[`s${i}`] ? L(`M${x + 34} ${y + 56}l14 14l26 -30`, '#111', 6) : '') + '</g>'; }).join('') + L('M385 40V290', '#fff', 1, 'opacity=".25"') + (v.how && n ? code(464, 80, 18) + T(527, 240, `写真${pick.length}枚ぶん`, `${white} text-anchor="middle"`) : seq(v.how ? 0 : n).map((k) => code(410 + (k % 3) * 86, 60 + Math.floor(k / 3) * 106, 10)).join('')) + T(20, 318, '写真を押して選ぶ', white),
      !n ? '写真を選んでみてください。' : v.how ? `今回の${pick.length}枚をひとまとまりとして覚え、その一覧へのコードを1つだけ作りました。読みとりは1回ですみます。` : `${pick.length}枚なら、${pick.length}回読みとることになります。選ぶほど手間が増えます。`];
  },
}));
