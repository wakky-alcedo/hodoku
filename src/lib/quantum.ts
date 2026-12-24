/**
 * 小さな量子状態シミュレーター。
 * このサイトで使うゲート（H, X, Z, CNOT, グローバー）は振幅が実数で閉じるので、実数の配列で持つ。
 * 添字のビット表記は左端が量子ビット 0（|q0 q1 …⟩）。
 */
export type State = number[];
export type Gate = { kind: 'H' | 'X' | 'Z'; q: number } | { kind: 'CX'; c: number; t: number };

export const zero = (n: number): State => Array.from({ length: 2 ** n }, (_, i) => (i === 0 ? 1 : 0));
export const probs = (s: State): number[] => s.map((a) => a * a);

export function apply(s: State, g: Gate): State {
  const n = Math.log2(s.length);
  const bit = (q: number) => 1 << (n - 1 - q);
  if (g.kind === 'CX') {
    const c = bit(g.c), t = bit(g.t);
    return s.map((_, i) => s[i & c ? i ^ t : i]);
  }
  const b = bit(g.q);
  return s.map((a, i) => {
    if (g.kind === 'X') return s[i ^ b];
    if (g.kind === 'Z') return i & b ? -a : a;
    return i & b ? (s[i ^ b] - a) * Math.SQRT1_2 : (a + s[i ^ b]) * Math.SQRT1_2;
  });
}

/** r は 0 以上 1 未満の乱数 */
export function sample(p: number[], r: number): number {
  let acc = 0;
  for (let i = 0; i < p.length; i++) { acc += p[i]; if (r < acc) return i; }
  return p.length - 1;
}

export const uniform = (size: number): State => Array(size).fill(1 / Math.sqrt(size));
/** 印をつける：正解の振幅だけ符号を反転 */
export const oracle = (s: State, marked: number): State => s.map((a, i) => (i === marked ? -a : a));
export const mean = (s: State): number => s.reduce((x, y) => x + y, 0) / s.length;
/** 平均で折り返す：a → 2m − a */
export const diffuse = (s: State): State => { const m = mean(s); return s.map((a) => 2 * m - a); };

/** 混ぜる操作で、箱 to に各箱から届く分。ほかの箱からは 2/N 倍、自分からは 2/N − 1 倍。全部足すと diffuse の結果になる */
export const arrivals = (s: State, to: number): number[] => s.map((a, from) => a * (2 / s.length - (from === to ? 1 : 0)));
/** 箱 size 個で k 周したあとの、当たりの振幅 */
export const hitAmplitude = (size: number, k: number): number => Math.sin((2 * k + 1) * Math.asin(1 / Math.sqrt(size)));

/** 2回の H の間に位相 phi をはさんだとき、0 が出る確率 */
export const interfere0 = (phi: number): number => Math.cos(phi / 2) ** 2;

/** グローバーで正解の確率が最大に近づく回数 */
export const bestIterations = (size: number): number =>
  Math.max(0, Math.round(Math.PI / (4 * Math.asin(1 / Math.sqrt(size))) - 0.5));
