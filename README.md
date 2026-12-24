# ほどく

ややこしいことを、自分の手で動かしながら理解するための解説サイト。
Astro + MDX の静的サイトで、図は依存なしの TypeScript と SVG で描いている（機械学習コースだけは React）。

## 開発

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # 計算部分（量子状態・月の満ち欠け・統計）のテスト
npm run check    # 型チェック
npm run build    # dist/ に出力
```

## 解説を1本足す

1. 計算があれば `src/lib/` に書き、`tests/` で解析解とくらべる
2. 図を `src/widgets/<名前>.ts` に作る（カスタム要素 `hd-<名前>`。`base.ts` の `Widget` を継承）
3. `src/content/articles/<slug>.mdx` を書く。frontmatter の `reader`（想定読者と前提）は必須で、冒頭に出る。`<Widget name="<名前>" />` で図が入り、そのページだけで読み込まれる
4. 書きかけは frontmatter に `draft: true`（本番ビルドから外れる）

書く順番と点検の観点は、記事「わかりやすい解説とは何か」の「1本の記事を組み立てる」と「このサイトの約束」。調べた記録は `research/explanation/` にある。

使える部品：`Route`（全体の道すじ。`now={2}` を付けると「いまどこか」の帯になる）、`Choice`（予想の質問）、`Widget`（図）、`Evidence`（根拠と限界）、`Aside`（折りたたむ補足）、`OwnWords`（自分の言葉で説明）。

## 特許を図鑑に1件足す

`src/patents/data/<特許番号>.ts` と、一覧の絵 `src/patents/thumbs/<特許番号>.svg`（160×100。仕組みを自分で描く。公式の写真は使わず、写しもしない）を置くと、`/patents/no/<番号>/` のページと一覧への掲載が自動でできる。

- `claims`：請求項の要素。`text` は公報の原文どおり、`plain` は自分の言いかえ
- `works`：関連する作品を、根拠の強い順に書く。`basis` は `src/lib/claim.ts` の `BASIS` から選び、`proof` に、なぜ結びつくと言えるかと、どこが弱いかを書く。公報の特許法30条の記載（会場や動画のアドレス）と、公式の作品ページの動画、作品の年と出願日の前後を必ず確かめる。見つからなければ空にして、分かっていることを `worksNote` に書く。公式チャンネルの動画があれば `video`（YouTube の ID、題名、見るところ）を足すと、個別ページに埋め込まれる
- `guide`：全体像（`scene`、`problem`、`idea`）、手順（`how`）、請求項1の中心（`key`）、近い特許（`see`）、きっかけの分類（`cue`）、図（`widget`。`src/widgets/` の名前）
- `problem` と `key` は、公報の「背景」と「課題」を読んで書く。前からあった工夫を、その特許の新しさとして書かない

## 特許の解説を1本足す

1. `src/patents/data/<特許番号>.ts` を、上の手順で作る。登録の作業は要らない（`src/patents/index.ts` が自動で集める）
2. `src/content/patents/<slug>.mdx` を書く。frontmatter の `patents: ['1234567']` に番号を並べると、出典と注意書きがページの末尾に出る。`overview`（作品の前で起きること、困りごと、工夫）は必須で、作品の一覧と読む順番と一緒に本文の前に出る。本文は、この全体像を読んだ人に向けて細部から始めてよい
3. 請求項を読む図は `<ClaimReader patent="1234567" cases={[...]} />`。品物ごとに、欠けている要素の記号と理由を `lacks` に書く。作れるものの案は `<Idea>` に書く
4. 原理の図は、ふつうの解説と同じく `src/lib/` と `src/widgets/` に作る

番号や要素の記号をまちがえると、ビルドが止まる。他人の図鑑や解説の文章、分類、図は使わず、公報から書き起こす。

## 機械学習コース

本文7回は `src/content/ml/`、図（React）・クイズ・用語集・計算は `src/ml/` にある。
図の色は `src/ml/ml.css` の `--fig-*` にライトとダークの両方を定義している。Canvas の図は `src/ml/lib/theme.ts` を通して読む。

練習用の Colab ノートブックは `notebooks/` にある。本文の `<ColabBadge notebook="ファイル名" />` は GitHub の `main` にあるものを開くので、変更はプッシュすると反映される。

## 公開（GitHub + Cloudflare Workers）

Cloudflare のダッシュボードで Workers のプロジェクトを作り、GitHub のリポジトリを接続する。push のたびに自動で公開される。配信の設定は `wrangler.jsonc`。

| 項目 | 値 |
| --- | --- |
| プロジェクト名 | `hodoku`（`wrangler.jsonc` の `name` と同じにする） |
| ビルドコマンド | `npm run build` |
| デプロイコマンド | `npx wrangler deploy` |
| パス | `/` |
| 公開URL | `https://hodoku.alcedoworks.com`（ダッシュボードの Custom Domains で追加。変えるときは `astro.config.mjs` の `site` も直す） |
| Node.js | `.node-version` で指定ずみ |

Pages で公開する場合は、出力ディレクトリに `dist` を指定する。
