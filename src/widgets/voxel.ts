import { C, L, T, night, panel, seq, white } from './panel.ts';
/** 光の点でできた立体。表と裏の色から、あいだの点の色を決める */
panel('voxel', () => ({
  ask: '光の点を並べて立体を作ります。表面の色しか分からないとき、中の点は何色にする？', alt: '上から見た光の点の集まり。手前と奥、あいだの点の色', h: 340,
  ctl: [{ k: 's', opts: ['表と裏だけ', 'あいだを混ぜる'] }, { k: 'f', label: '表の色', min: 0, max: 360, step: 10, v: 0, show: () => '' }, { k: 'b', label: '裏の色', min: 0, max: 360, step: 10, v: 220, show: () => '' }],
  draw: (v) => {
    const mix = (t: number) => { const rgb = (h: number) => [0, 8, 4].map((n) => { const k = (n + h / 30) % 12; return 0.6 - 0.4 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }); const a = rgb(v.f), b = rgb(v.b); return `rgb(${a.map((x, i) => Math.round((x + (b[i] - x) * t) * 255)).join(' ')})`; };
    const pts = seq(13).flatMap((i) => seq(9).map((j) => [i, j])).filter(([i, j]) => ((i - 6) / 6.4) ** 2 + ((j - 4) / 4.4) ** 2 <= 1).map(([i, j]) => { const col = seq(9).filter((k) => ((i - 6) / 6.4) ** 2 + ((k - 4) / 4.4) ** 2 <= 1), lo = Math.min(...col), hi = Math.max(...col), t = hi === lo ? 0 : (hi - j) / (hi - lo), edge = j === lo || j === hi; return C(136 + i * 34, 48 + j * 29, 10, v.s || edge ? mix(t) : 'var(--sub)', v.s || edge ? '' : 'opacity=".25"'); }).join('');
    return [night(340) + pts + T(20, 300, '表（手前）', white) + T(20, 50, '裏（奥）', white) + L('M580 280V70M572 84L580 68L588 84', '#fff', 2.5) + T(596, 180, '奥へ', white),
      v.s ? '表から裏へ進むほど、裏の色に近づくように混ぜます。あいだの点も光るので、どこから見ても中身のある立体になります。' : '3次元の絵のデータが持っているのは、ふつう表面の色だけです。中の点は、色が決まらないので消えています。'];
  },
}));
