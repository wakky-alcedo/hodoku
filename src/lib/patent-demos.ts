/** 特許の図鑑で使う図の計算。DOM に依存しない */

/** 動いた時刻から見て、次に音を出してよい時刻。拍ちょうどなら待たない */
export const nextBeat = (t: number, beat: number): number => Math.ceil(t / beat - 1e-9) * beat;

export type MapShape = 'stripes' | 'layers' | 'ring';
/** 空間の色の地図。x と y は 0〜1、返すのは色の番号 0〜2 */
export function mapColor(shape: MapShape, x: number, y: number): number {
  const v = shape === 'stripes' ? x : shape === 'layers' ? y : Math.hypot(x - 0.5, y - 0.5) * 1.8;
  return Math.min(2, Math.max(0, Math.floor(v * 3)));
}

/** 光の筋から物体の中心までの距離が half 以内か。光は原点から angle（ラジアン）の向きへ出る。後ろ側は当たらない */
export function onBeam(angle: number, x: number, y: number, half: number): boolean {
  const along = x * Math.cos(angle) + y * Math.sin(angle), off = Math.abs(x * Math.sin(angle) - y * Math.cos(angle));
  return along > 0 && off <= half;
}

/** 分けた色を、素子へ順番に割り当てる。together なら全部の素子が同じ色になる */
export const assign = (element: number, step: number, n: number, together: boolean): number => ((together ? step : element + step) % n + n) % n;

/** 押された照明から distance 以内にある照明の番号 */
export const within = (points: readonly (readonly [number, number])[], from: number, distance: number): number[] =>
  points.flatMap(([x, y], i) => (Math.hypot(x - points[from][0], y - points[from][1]) <= distance ? [i] : []));
