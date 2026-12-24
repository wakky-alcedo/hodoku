import { bestShift, hits } from '../lib/patent-demos.ts';
import { C, L, R, T, night, panel, seq, white } from './panel.ts';
const MODEL = [0.6, 1.1, 1.6, 1.85, 2.4, 2.9, 3.15, 3.7];
/** テレビに合わせて手元の端末で参加する。data-mode：tap=押した時刻を手本と比べる、shake=ずれをずらして合わせる */
panel('rhythm', ({ mode = 'tap' }) => mode === 'tap' ? {
  ask: 'テレビの合図に合わせて押します。棒が印に重なったら「押す」！', alt: '手本の印と、流れる棒、押した跡', h: 320, play: '始める', until: 4.4, state: { n: 0 },
  tap: (_i, v) => { if (v.t > 0 && v.t < 4.4 && v.n < 20) v[`p${v.n++}`] = v.t; },
  draw: (v) => {
    if (v.t === 0 || (v.t < 0.1 && v.n)) v.n = 0;
    const x = (t: number) => 40 + t * 136, taps = seq(v.n).map((i) => v[`p${i}`]), ok = MODEL.map((m) => taps.some((t) => Math.abs(t - m) <= 0.15)), h = ok.filter(Boolean).length;
    return [night(320) + L('M40 70H640M40 140H640', 'var(--sub)', 3) + T(40, 34, 'テレビの手本', white) + T(40, 184, '押した時刻', white) + MODEL.map((m, i) => C(x(m), 70, 14, ok[i] ? 'var(--glow-moegi)' : 'var(--moon)')).join('') + taps.map((t) => L(`M${x(t)} 126V154`, '#fff', 5)).join('') + L(`M${x(v.t)} 44V160`, 'var(--glow-akane)', 4) + `<g data-i="0" role="button" tabindex="0" aria-label="押す" style="cursor:pointer">` + R(240, 206, 200, 90, 'var(--glow-ai)', 'rx="45"') + T(340, 258, '押す', 'fill="#111" text-anchor="middle" font-weight="700"') + '</g>',
      v.t === 0 ? '「始める」を押すと、棒が動きだします。' : v.t < 4.4 ? '手本の時刻から前後0.15秒なら合格です。' : `8拍のうち${h}拍が合いました。${Math.round((h / 8) * 100)}点です。手本の時刻と押した時刻を比べるだけなので、計算は軽くすみます。`];
  },
} : {
  ask: 'テレビの映像は、家によって遅れて届きます。正しく踊った人を、正しく採点するには？', alt: '手本の拍と、端末を振った拍', h: 330,
  ctl: [{ k: 'lag', label: 'この家の遅れ', min: 0, max: 10, v: 6, show: (x) => `${(x / 10).toFixed(1)}秒` }, { k: 'fix', label: '手本をずらして、いちばん合う所を探す', on: false }],
  draw: (v) => {
    const wob = [0.03, -0.04, 0.02, 0.05, -0.03, 0.04, -0.05, 0.02], taps = MODEL.map((m, i) => m + v.lag / 10 + wob[i]), shifts = seq(31).map((i) => i / 20 - 0.25), b = bestShift(MODEL, taps, shifts, 0.08), s = v.fix ? b.shift : 0, h = hits(MODEL, taps, s, 0.08), x = (t: number) => 30 + t * 130;
    return [night(330) + T(30, 34, '手本の拍', 'fill="var(--moon)"') + T(200, 34, '振った拍', white) + L('M30 90H650', 'var(--sub)', 3) + MODEL.map((m) => C(x(m + s), 90, 15, 'none', 'stroke="var(--moon)" stroke-width="4"')).join('') + taps.map((t) => C(x(t), 90, 7, '#fff')).join('') + T(30, 160, 'ずらした量ごとの点', white) + shifts.map((d, i) => { const n = hits(MODEL, taps, d, 0.08); return R(40 + i * 19, 300 - n * 14, 14, n * 14 + 2, Math.abs(d - s) < 0.02 ? 'var(--glow-akane)' : 'var(--glow-ai)'); }).join(''),
      v.fix ? `手本を${s.toFixed(2)}秒ずらすと、8拍のうち${h}拍が合います。いちばん高い点を採用するので、遅れた家でも、動きの正しさだけで採点できます。` : h < 6 ? `手本の時刻のまま比べると、合うのは${h}拍だけです。動きは正しいのに、遅れのせいで点が低くなります。` : '遅れが小さいので、そのまま比べても合います。'];
  },
});
