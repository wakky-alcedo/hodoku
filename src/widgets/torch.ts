import { GLOWS, L, R, T, night, panel, tap, white } from './panel.ts';
const P: [number, number][] = [[70, 170], [190, 90], [200, 250], [330, 60], [340, 170], [330, 290], [470, 100], [480, 230], [600, 160]], NEXT = [[1, 2], [3, 4], [4, 5], [6], [6, 7], [7], [8], [8], []];
/** 端末を近づけると、火の絵が次の人へ移る。だれからだれへ渡ったかが記録に残る */
panel('torch', () => ({
  ask: '世界中のだれもが参加できる聖火リレー。火の伝わり方をどう記録する？ 隣の人を押してみて。', alt: '9人のつながりと、火が渡った道', h: 340, state: { f0: 1, f1: 0, f2: 0, f3: 0, f4: 0, f5: 0, f6: 0, f7: 0, f8: 0, last: 0 },
  tap: (i, v) => { if (v[`f${i}`]) return; const from = P.findIndex((_, j) => v[`f${j}`] && NEXT[j].includes(i)); if (from >= 0) { v[`f${i}`] = 1; v[`r${i}`] = from; v.last = i; } else v.last = -i; },
  draw: (v) => {
    const lit = P.flatMap((_, i) => (v[`f${i}`] ? [i] : []));
    return [night(340) + NEXT.flatMap((n, i) => n.map((j) => L(`M${P[i]}L${P[j]}`, 'var(--sub)', 2, 'stroke-dasharray="4 7" opacity=".6"'))).join('') + lit.filter((i) => i).map((i) => L(`M${P[v[`r${i}`]]}L${P[i]}`, 'var(--moon)', 6)).join('') + P.map(([x, y], i) => `<g ${tap(i, `${i + 1}人目${v[`f${i}`] ? '（火がある）' : 'に渡す'}`)}>` + R(x - 20, y - 32, 40, 64, '#000', `rx="8" stroke="${v[`f${i}`] ? 'var(--moon)' : '#fff'}" stroke-width="3"`) + (v[`f${i}`] ? `<path d="M${x} ${y - 18}q20 22 6 36h-12q-14 -14 6 -36Z" fill="${GLOWS[0]}"/>` : '') + '</g>').join('') + T(16, 330, `火を持つ人 ${lit.length}人`, white),
      v.last < 0 ? 'まだ火を持つ人が隣にいません。点線でつながった、火の隣の人を押してください。' : lit.length === 1 ? '火を持つ人の端末に、隣の人の端末を近づけます。' : `近づけた2台の番号と火の番号が、サーバへ送られました。${v.last + 1}人目は${v[`r${v.last}`] + 1}人目からもらった、と記録が残るので、火が広がった道をあとからたどれます。`];
  },
}));
