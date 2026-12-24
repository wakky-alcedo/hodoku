# ほどく — プロジェクト規約

- 解説の設計ルールは `src/content/articles/explanation.mdx` の「このサイトの約束」。新しい記事はこれに従う。
- 1つの話題は「問い（予想）→ 試す（お題つき）→ 説明 → 根拠と補足 → 自分の言葉」の順に置く。
- 数字や研究結果には `Evidence` で出典をつけ、`limit` にどこまで言えるかを書く。原典を確認していない内容はそう書く。
- 例題を使うときは、なぜそれを使うのかを本文で先に断る。主題と例題の主従を逆にしない。
- `src/lib/` は DOM に依存しない純粋な TypeScript。Node で直接テストするので、import には拡張子 `.ts` を付ける。
- 図は SVG。色は `src/styles/global.css` の変数だけを `var()` で使う（ダークモードに自動で追従）。藍=主役・プラス、茜=対比・マイナス、黄蘗=光・注目、萌黄=正解。
- 自動で動き出すアニメーションは置かない（トップページの糸だけ例外）。`base.ts` の `tween` / `loop` を使えば `prefers-reduced-motion` と画面外での停止に対応する。
- 変更後は `npm test`、`npm run check`、`npm run build`。見た目は幅375pxとダークモードでも確認する。
- `src/ml/` は機械学習コース専用の React の部品。新しい解説の図は `src/widgets/` の方式で作り、React は増やさない。色は `src/ml/ml.css` の変数（`--fig-*`、`--color-*`）だけを使い、Canvas では `src/ml/lib/theme.ts` の `figColors` と `useDark` で読む。
- 特許の解説は `src/content/patents/`、特許ごとのデータは `src/patents/data/<番号>.ts`。足し方は README の「特許の解説を1本足す」。まず全体像（どの作品の技術か、何に困り、どう解いたか）を示してから細部に入る。作品との結びつきは、公報の手がかりと推定を分けて書く。侵害かどうかは判定せず、文言どおりの当てはめだけを扱う。速い点滅は画面で再現しない。
