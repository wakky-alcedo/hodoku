import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 画面の中のカメラを前へ動かしながら、人のいる所に筆の跡を置く。跡は遠ざかる */
panel('skywrite', () => ({
  ask: '床の映像の上を歩くと、歩いた跡が立体の線になります。何が動いている？', alt: '歩いた跡が、奥へ遠ざかっていく床の映像', h: 350, play: '歩く',
  ctl: [{ k: 'cam', label: '画面の中のカメラも動かす', on: false }],
  draw: (v) => {
    const pos = (t: number) => [340 + 150 * Math.sin(t * 1.3), 210 + 70 * Math.sin(t * 2.1)], n = Math.min(70, Math.floor(v.t * 14)), pts = seq(n).map((i) => { const age = i / 14, [x, y] = pos(v.t - age), k = v.cam ? 1 / (1 + age * 0.55) : 1; return [340 + (x - 340) * k, 110 + (y - 110) * k, 13 * k]; });
    const [px, py] = pos(v.t);
    return [night(350) + seq(6).map((i) => { const z = v.cam ? ((i / 6 + 1 - ((v.t * 0.25) % (1 / 6))) % 1) : i / 6, k = 1 / (1 + z * 5); return R(340 - 330 * k, 110 - 100 * k, 660 * k, 340 * k, 'none', `stroke="var(--glow-ai)" opacity="${(0.15 + k * 0.4).toFixed(2)}"`); }).join('') + [...pts].reverse().map(([x, y, r], i) => C(x, y, r * (0.6 + 0.4 * Math.sin(i * 0.5) ** 2), 'var(--moon)', 'opacity=".9"')).join('') + C(px, py, 15, 'var(--glow-akane)') + L(`M${px - 24} ${py}a24 24 0 1 0 48 0a24 24 0 1 0 -48 0`, '#fff', 2) + T(16, 34, '赤：いまいる人', white),
      v.t === 0 ? '条件を選んでから、歩いてみてください。' : v.cam ? '跡は置いた場所に残り、カメラだけが前へ進みます。そのため線が奥へ遠ざかり、空間に書いたように見えます。' : '跡は残りますが、大きさが変わらないので、床に描いた平らな絵のままです。'];
  },
}));
