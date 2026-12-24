/** 請求項を要素に分けて読むための型と計算。DOM にも特定の特許にも依存しない */
export interface Part { id: string; /** 公報の原文 */ text: string; /** 短い言いかえ */ plain: string }
export interface Claim { n: number; subject: string; parts: Part[] }
/** 特許と結びつく作品。公報が作品や公開した場所を挙げていれば gazette、作品の説明と仕組みが合うだけなら guess */
export interface Work { title: string; url: string; basis: 'gazette' | 'guess'; note: string }
/** 図鑑で何をきっかけに変わるかの分け方。push=触る・動かす、place=位置で決まる、watch=見ているだけ */
export type Cue = 'push' | 'place' | 'watch';
/** 図鑑のページに出す説明。公報を読んで自分の言葉で書く */
export interface Guide {
  title: string; cue: Cue; /** src/widgets/ の図の名前 */ widget: string; opts?: Record<string, string>;
  scene: string; problem: string; idea: string; /** 請求項1の中心 */ key: string; how: string[]; see: { number: string; why: string }[];
}
export interface Patent {
  number: string; name: string; /** 公報の発行日 */ issued: string; url: string;
  /** 原文を読んだ日 */ checked: string; claims: Claim[];
  /** 関連する作品。見つからなければ空の配列 */ works: Work[]; /** 作品が見つからないときに、分かっていること */ worksNote?: string;
  guide: Guide;
}
/** くらべる品物。lacks に、欠けている要素の記号と理由を書く */
export interface Case { name: string; desc: string; lacks: Record<string, string> }

/** 文言どおりに読んだとき、すべての要素がそろっているか */
export const coversAll = (claim: Claim, lacks: Case['lacks']): boolean => claim.parts.every((p) => !(p.id in lacks));
/** 読み手の答えと食いちがった要素 */
export const mistakes = (claim: Claim, lacks: Case['lacks'], marked: ReadonlySet<string>): string[] =>
  claim.parts.filter((p) => (p.id in lacks) !== marked.has(p.id)).map((p) => p.id);
