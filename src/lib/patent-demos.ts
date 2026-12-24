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

/** 文字の位置を 0〜1 に直す。1文字だけなら 0 */
export const spot = (i: number, n: number): number => (n < 2 ? 0 : i / (n - 1));
/** 2つの言葉の近さ。同じ文字の位置の差を2乗して足す。相手に無い文字は、いちばん遠い 1 と数える。小さいほど近い */
export function wordGap(input: string, word: string): number {
  const a = [...input], b = [...word];
  return a.reduce((sum, c, i) => {
    const d = b.flatMap((x, j) => (x === c ? [(spot(i, a.length) - spot(j, b.length)) ** 2] : []));
    return sum + (d.length ? Math.min(...d) : 1);
  }, 0);
}
/** 手本の時刻を shift だけずらしたとき、許す差 tol 以内に入力がある拍の数 */
export const hits = (model: readonly number[], taps: readonly number[], shift: number, tol: number): number =>
  model.filter((m) => taps.some((t) => Math.abs(t - m - shift) <= tol + 1e-9)).length;
/** 手本をずらしながら数え、いちばん多く合うずらし方を返す。同点なら、ずれが小さいほう */
export function bestShift(model: readonly number[], taps: readonly number[], shifts: readonly number[], tol: number): { shift: number; hit: number } {
  return shifts.map((shift) => ({ shift, hit: hits(model, taps, shift, tol) })).reduce((a, b) => (b.hit > a.hit || (b.hit === a.hit && Math.abs(b.shift) < Math.abs(a.shift)) ? b : a));
}
/** 上から見た図で、カメラ cam から手先 tip を見たとき、床にあたる場所 y=0 のどのマスに重なって見えるか */
export const seenCell = (cam: readonly [number, number], tip: readonly [number, number], cell: number): number =>
  Math.floor((cam[0] + ((tip[0] - cam[0]) * cam[1]) / (cam[1] - tip[1])) / cell);
/** 3つの基地局からの距離で位置を求める（同じ直線上に無いこと） */
export function locate(b: readonly (readonly [number, number])[], r: readonly number[]): [number, number] {
  const [[x1, y1], [x2, y2], [x3, y3]] = b, k = (x: number, y: number, d: number) => x * x + y * y - d * d;
  const a = 2 * (x2 - x1), c = 2 * (y2 - y1), e = 2 * (x3 - x1), f = 2 * (y3 - y1), p = k(x2, y2, r[1]) - k(x1, y1, r[0]), q = k(x3, y3, r[2]) - k(x1, y1, r[0]), det = a * f - c * e;
  return [(p * f - c * q) / det, (a * q - p * e) / det];
}
