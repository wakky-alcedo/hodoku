/** くり返す動きを、くり返す光で照らしたときの見え方。周波数の単位は Hz、時間は秒 */

/** 光った瞬間だけを見たときの、見かけの振動数。光の整数倍だけ余分に進んだ分は見分けられない */
export const apparentHz = (light: number, wave: number): number => wave - light * Math.round(wave / light);

/** 1点を見続けたとき、波の色が次の色に変わるまでの時間。ずれが無ければ変わらない（Infinity） */
export const colorDwell = (light: number, wave: number, colors: number): number => 1 / (colors * Math.abs(light - wave));

/** 時刻 t に、1点を通る波の頂点が何番目の色で照らされるか。t = 0 では 0 番の色のまんなか */
export function colorAt(t: number, light: number, wave: number, colors: number): number {
  const turn = (light - wave) * t + 0.5 / colors;
  return Math.floor((turn - Math.floor(turn)) * colors) % colors;
}

export interface Segment { from: number; to: number; color: number }
/** 0〜span 秒の間に見える色の並び */
export function colorSegments(span: number, light: number, wave: number, colors: number): Segment[] {
  const dwell = colorDwell(light, wave, colors);
  const out: Segment[] = [];
  for (let from = 0, to = dwell / 2; from < span; from = to, to += dwell) {
    const end = Math.min(to, span);
    out.push({ from, to: end, color: colorAt((from + end) / 2, light, wave, colors) });
  }
  return out;
}
