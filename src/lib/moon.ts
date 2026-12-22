/** 月の満ち欠けの幾何。theta は太陽の方向から測った月の角度（ラジアン、反時計回り）。0=新月, π=満月 */

/** 地球から見て光っている割合（面積比） */
export const litFraction = (theta: number): number => (1 - Math.cos(theta)) / 2;

/** 0..2π に収める */
export const wrap = (a: number): number => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

/** 地球（北半球）から見た月の、光っている部分の SVG パス。中心は原点 */
export function litPath(theta: number, r: number): string {
  const t = wrap(theta);
  const waxing = t <= Math.PI; // 満ちていく間は右側が光る
  const c = Math.cos(t);
  const rx = Math.max(Math.abs(c) * r, 0.001);
  const limb = waxing ? 1 : 0;
  const gibbous = c < 0;
  const inner = waxing === gibbous ? 1 : 0;
  return `M0 ${-r}A${r} ${r} 0 0 ${limb} 0 ${r}A${rx} ${r} 0 0 ${inner} 0 ${-r}Z`;
}

export function phaseName(theta: number): string {
  const d = (wrap(theta) * 180) / Math.PI;
  if (d < 8 || d > 352) return '新月';
  if (d < 80) return '三日月のころ';
  if (d <= 100) return '上弦の月';
  if (d < 172) return '満月の手前';
  if (d <= 188) return '満月';
  if (d < 260) return '満月のあと';
  if (d <= 280) return '下弦の月';
  return '明け方の細い月';
}
