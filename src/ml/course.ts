/** コース全体の道すじ。一覧と各回の冒頭に出す */
export const parts = [
  { name: '骨組み', note: '学ぶとは何をすることか（第1回）', from: 1, to: 1 },
  { name: '部品', note: '関数を、小さな部品から組む（第2・3回）', from: 2, to: 3 },
  { name: '学ばせる', note: 'つまみを自動で合わせる（第4・5回）', from: 4, to: 5 },
  { name: '使う', note: '手元の課題にあてはめる（第6・7回）', from: 6, to: 7 },
];
export const routeSteps = parts.map(({ name, note }) => ({ name, note }));
export const partOf = (n: number): number => parts.findIndex((p) => n >= p.from && n <= p.to) + 1;
