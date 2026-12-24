import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 花畑の写真から、花の場所と草の場所を分け、別々の光を当てる */
panel('flowers', () => ({
  ask: '花にだけ、草にだけ、別の光を当てるには？', alt: '夜の花畑と、当てる光の形', h: 340,
  ctl: [{ k: 'step', opts: ['全体に当てる', '花の形で当てる', '草の形で当てる', '両方を重ねる'] }],
  draw: (v) => {
    const pts = seq(34).map((i) => [30 + ((i * 131) % 620), 110 + ((i * 67) % 190)]), f = v.step === 1 || v.step === 3, g = v.step === 2 || v.step === 3, petal = f ? 'var(--glow-akane)' : v.step === 0 ? 'var(--moon)' : 'var(--sub)', leaf = g ? 'var(--glow-moegi)' : v.step === 0 ? 'var(--moon)' : 'var(--sub)';
    return [night(340) + (v.step === 0 ? R(0, 60, 680, 280, 'var(--moon)', 'opacity=".28" rx="10"') : '') + pts.map(([x, y]) => L(`M${x} ${y}q${x % 2 ? 6 : -6} 24 0 46M${x} ${y + 26}l-13 -9M${x} ${y + 32}l13 -9`, leaf, 3, `opacity="${g || v.step === 0 ? 1 : 0.35}"`)).join('')
      + pts.map(([x, y]) => seq(5).map((i) => C(x + 8 * Math.cos(i * 1.257), y + 8 * Math.sin(i * 1.257), 6, petal, `opacity="${f || v.step === 0 ? 1 : 0.35}"`)).join('')).join('') + T(16, 34, ['同じ色の光', '花マスク', '草マスク', '花マスク＋草マスク'][v.step], white),
      ['花も葉も地面も同じ色に染まり、花畑がのっぺりします。', '写真で花と判定した場所だけを光らせる絵（花マスク）を作り、花にだけ色を当てます。', 'もう1枚、草の場所だけの絵（草マスク）も作ります。', '2枚を重ねると、花と草がそれぞれの色で光ります。花が咲いたり揺れたりしても、撮り直せば形を合わせられます。'][v.step]];
  },
}));
