import { locate } from '../lib/patent-demos.ts';
import { C, GLOWS, L, R, T, night, panel, white } from './panel.ts';
const B: [number, number][] = [[60, 50], [620, 50], [340, 320]], TAG: [number, number] = [470, 190], ME: [number, number] = [180, 220];
/** 3つの基地局からの距離で、自分とタグの場所を求め、カメラの向きと比べる */
panel('tagcam', () => ({
  ask: '写真を調べずに、「その動物が写った」と知るには？', alt: '3つの基地局と、カメラを持つ人、タグを付けた動物', h: 350,
  ctl: [{ k: 'a', label: 'カメラの向き', min: -60, max: 60, step: 5, v: 40, show: (x) => `${x}度` }, { k: 'c', opts: ['人との距離', '動物との距離'] }],
  draw: (v) => {
    const d = (p: readonly number[], q: readonly number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]), me = locate(B, B.map((b) => d(b, ME))), tag = locate(B, B.map((b) => d(b, TAG))), th = Math.atan2(tag[1] - me[1], tag[0] - me[0]) * 180 / Math.PI, hit = Math.abs(v.a - th) < 18, ray = (e: number) => { const r = ((v.a + e) * Math.PI) / 180; return `${me[0] + 420 * Math.cos(r)} ${me[1] + 420 * Math.sin(r)}`; }, who = v.c ? tag : me;
    return [night(350) + `<path d="M${me}L${ray(-18)}L${ray(18)}Z" fill="${hit ? 'var(--glow-moegi)' : 'var(--moon)'}" opacity=".25"/>` + B.map((b, i) => C(b[0], b[1], d(b, who), 'none', `stroke="${GLOWS[i]}" stroke-width="1.5" stroke-dasharray="5 6" opacity=".8"`) + R(b[0] - 13, b[1] - 13, 26, 26, GLOWS[i], 'rx="5"')).join('') + C(me[0], me[1], 15, '#fff') + T(me[0], me[1] + 42, '人', `${white} text-anchor="middle"`) + L(`M${tag[0] - 22} ${tag[1] + 22}V${tag[1]}H${tag[0] + 14}V${tag[1] + 22}M${tag[0] + 14} ${tag[1]}l12 -18l12 4`, hit ? 'var(--glow-moegi)' : '#fff', 6) + T(tag[0], tag[1] + 50, 'タグ', `${white} text-anchor="middle"`),
      `3つの基地局までの距離が分かると、3つの円が1点で交わり、${v.c ? '動物' : '人'}の場所が決まります。` + (hit ? 'カメラの向きと動物のいる向きが合ったので、撮影に成功したと推定します。' : 'いまのカメラの向きには、動物がいません。')];
  },
}));
