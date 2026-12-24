export type Point = readonly [number, number];
/** 近くどうしで伝言していくとき、start から何回目で届くか。届かなければ Infinity */
export function hops(points: readonly Point[], reach: number, start: number): number[] {
  const out = points.map(() => Infinity); out[start] = 0;
  for (let queue = [start]; queue.length;) {
    const i = queue.shift()!;
    points.forEach((p, j) => { if (out[j] === Infinity && Math.hypot(p[0] - points[i][0], p[1] - points[i][1]) <= reach) { out[j] = out[i] + 1; queue.push(j); } });
  }
  return out;
}
