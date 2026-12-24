import type { Claim, Patent } from '../lib/claim.ts';
/** data/ に置いた <特許番号>.ts を自動で集める。ここへの登録は要らない */
const files = import.meta.glob<Patent>('./data/*.ts', { eager: true, import: 'default' });
export const patents: ReadonlyMap<string, Patent> = new Map(Object.values(files).map((p) => [p.number, p]));

export function getPatent(number: string): Patent {
  const p = patents.get(number);
  if (!p) throw new Error(`特許第${number}号のデータがありません。src/patents/data/${number}.ts を作ってください`);
  return p;
}
export function getClaim(number: string, n: number): Claim {
  const c = getPatent(number).claims.find((x) => x.n === n);
  if (!c) throw new Error(`特許第${number}号の請求項${n}のデータがありません`);
  return c;
}
