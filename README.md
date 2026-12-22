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
3. `src/content/articles/<slug>.mdx` を書く。`<Widget name="<名前>" />` で図が入り、そのページだけで読み込まれる
4. 書きかけは frontmatter に `draft: true`（本番ビルドから外れる）

使える部品：`Choice`（予想の質問）、`Widget`（図）、`Evidence`（根拠と限界）、`Aside`（折りたたむ補足）、`OwnWords`（自分の言葉で説明）。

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
