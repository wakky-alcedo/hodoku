import { L, R, T, night, panel, seq, white } from './panel.ts';
/** 水位が変わると、沈む所と出る所の分け目が動く。映像もその分け目に合わせる */
panel('waterlevel', () => ({
  ask: '水が満ち引きする床に映像を映します。何に合わせて絵を変える？', alt: '上は横から見た水盤、下は真上から見た床の映像', h: 350,
  ctl: [{ k: 'lv', label: '水位', min: 0, max: 10, v: 4 }, { k: 'fit', label: '水位に合わせて映像を分ける', on: false }],
  draw: (v) => {
    const g = (x: number) => 118 - 34 * Math.sin((x / 680) * 7) - 26 * Math.sin((x / 680) * 3 + 1), w = 180 - v.lv * 13, xs = seq(69).map((i) => i * 10), wet = xs.filter((x) => g(x) > w).length / 69;
    const line = xs.map((x) => `L${x} ${g(x).toFixed(0)}`).join(''), cols = xs.slice(0, 68).map((x) => { const under = g(x + 5) > w; return R(x, 214, 10.5, 126, v.fit ? (under ? 'var(--glow-ai)' : 'var(--glow-moegi)') : 'var(--glow-moegi)', 'opacity=".85"') + (under ? R(x, 214, 10.5, 126, 'var(--night)', `opacity="${v.fit ? 0.1 : 0.45}"`) : ''); }).join('');
    return [night(350) + (v.lv ? R(0, w, 680, 180 - w, 'var(--glow-ai)', 'opacity=".55"') : '') + `<path d="M0 190${line}L680 190Z" fill="var(--sub)"/>` + T(14, 28, '横から', white) + cols + T(14, 206, '上から', white)
      + (v.fit ? xs.slice(0, 68).filter((x, i) => i % 3 === 0 && g(x + 5) > w).map((x) => L(`M${x} 262q5 -6 10 0t10 0M${x} 300q5 -6 10 0t10 0`, '#fff', 2)).join('') : ''),
      `床の${Math.round(wet * 100)}%が水の下です。` + (v.fit ? '水の下には波、出ている所には草の映像と、分け目を追って描きかえています。' : '映像は水位を知らないので、水に沈んだ所にも、陸と同じ草の絵が映ったままです。')];
  },
}));
