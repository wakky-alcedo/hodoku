import { L, R, T, night, panel, seq, tap, white } from './panel.ts';
/** 平らな画面に、触って分かる立体のボタンを貼る */
panel('phonekeys', () => ({
  ask: '画面を見ずに、5のボタンを押せる？ キーを押してみて。', alt: '携帯電話の下の画面に並ぶ12個のキー', h: 350, state: { last: -1 }, tap: (i, v) => { v.last = i; },
  ctl: [{ k: 'raised', label: '立体のボタンを貼る', on: false }, { k: 'hide', label: '目をそらす（表示を隠す）', on: true }],
  draw: (v) => {
    const N = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '＊', '0', '♯'];
    return [night(350) + R(60, 10, 240, 330, 'none', 'rx="20" stroke="#fff" stroke-width="4"') + R(78, 26, 204, 60, 'var(--sub)', 'rx="6"') + T(180, 64, v.last < 0 ? '' : N[v.last], `${white} text-anchor="middle" font-weight="700"`)
      + N.map((n, i) => { const x = 82 + (i % 3) * 68, y = 98 + Math.floor(i / 3) * 58; return `<g ${tap(i, `キー${n}`)}>` + R(x, y, 60, 50, v.raised ? 'var(--glow-ai)' : 'var(--night)', `rx="8" stroke="${v.hide && !v.raised ? 'none' : 'var(--glow-ai)'}" stroke-width="2"`) + (v.raised ? R(x + 4, y + 4, 52, 8, '#fff', 'rx="4" opacity=".6"') : '') + (v.hide ? '' : T(x + 30, y + 32, n, `fill="${v.raised ? '#111' : '#fff'}" text-anchor="middle"`)) + '</g>'; }).join('')
      + T(360, 60, '横から見ると', white) + R(360, 200, 280, 22, 'var(--sub)') + (v.raised ? seq(4).map((i) => R(372 + i * 68, 174, 48, 26, 'var(--glow-ai)', 'rx="8"')).join('') : '') + L(`M${v.raised ? 464 : 480} ${v.raised ? 172 : 198}V110`, 'var(--moon)', 26) + T(360, 262, v.raised ? '指で形が分かる' : 'どこも平ら', white),
      v.raised ? '目をそらしていても、出っぱりを指でたどれば場所が分かります。画面のボタンの並びに合わせて、1つずつ貼ってあります。' : v.hide ? '画面は平らなので、見ないで押す手がかりがありません。' : '見ながらなら押せます。目をそらすとどうなるでしょうか。'];
  },
}));
