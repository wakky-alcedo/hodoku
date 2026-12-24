/** 請求項を要素に分けて読むための型と計算。DOM にも特定の特許にも依存しない */
export interface Part { id: string; /** 公報の原文 */ text: string; /** 短い言いかえ */ plain: string }
export interface Claim { n: number; subject: string; parts: Part[] }
export interface Patent {
  number: string; name: string; /** 公報の発行日 */ issued: string; url: string;
  /** 原文を読んだ日 */ checked: string; claims: Claim[];
}
/** くらべる品物。lacks に、欠けている要素の記号と理由を書く */
export interface Case { name: string; desc: string; lacks: Record<string, string> }

/** 文言どおりに読んだとき、すべての要素がそろっているか */
export const coversAll = (claim: Claim, lacks: Case['lacks']): boolean => claim.parts.every((p) => !(p.id in lacks));
/** 読み手の答えと食いちがった要素 */
export const mistakes = (claim: Claim, lacks: Case['lacks'], marked: ReadonlySet<string>): string[] =>
  claim.parts.filter((p) => (p.id in lacks) !== marked.has(p.id)).map((p) => p.id);
