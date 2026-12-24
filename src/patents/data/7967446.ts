import type { Patent } from '../../lib/claim.ts';
export default {
  number: '7967446', name: '全天球型の映像表示システム及び映像表示方法', issued: '2026-12-16', checked: '2026-12-24',
  url: 'https://patents.google.com/patent/JP7967446B1/ja',
  works: [
    { title: 'Biocosmos', url: 'https://www.teamlab.art/jp/w/biocosmos/', basis: 'gazette', note: '数十万の鳥の群れのような光に、寝ころんで包まれる作品です。',
      proof: '公報は、発明を公開した動画のアドレスを挙げています。その動画の題名が、この作品の名前と一致します。いまの公式ページには、別の動画が載っています。', source: 'https://patents.google.com/patent/JP7967446B1/ja',
      video: { id: '_t7s7Wi2pAs', title: 'Biocosmos', look: '見ている人の足もとにも、映像が続いているかを見てください。' } },
  ],
  guide: {
    title: '球の真ん中の網に乗って、足もとまで映像に包まれる', cue: 'watch', widget: 'sphere',
    scene: '大きな球の内側いっぱいに映像が広がります。見る人は、宙に張った網の上で、寝ころんだり座ったりして見ます。',
    problem: '球の中に床やガラスの台を作ると、床や支える柱が映像をさえぎり、浮かんでいる感じが弱まりました。',
    idea: '球の中に網をぴんと張り、その上に人が乗ります。網の目を通して、足もとの映像も見えます。',
    key: '人を支えるものを、床や柱ではなく、張りつめた網にしたところが中心です。',
    how: [
      '球の形のスクリーンを作る',
      '中に、網をぴんと張る',
      '球の内側いっぱいに、映像を映す',
      '網の上の人が、上も下も映像に囲まれる',
    ],
    see: [
      { number: '7962855', why: '水と陸で、床の映像を変えます' },
      { number: '7174397', why: '床の映像に、足あとが線になって残ります' },
    ],
  },
  claims: [{
    n: 1, subject: '映像表示システム',
    parts: [
      { id: 'A', text: '球形スクリーンと、', plain: '球の形のスクリーンがある' },
      { id: 'B', text: '鑑賞者を搭載できるように前記球形スクリーン内に張力を付与して架け渡すように配置された網状の支持部材と、', plain: '人が乗れる網が、球の中に、張った状態で渡してある' },
      { id: 'C', text: '前記球形スクリーンの内面に映像を投影する投影手段を備える、', plain: '球の内側に映像を映す' },
    ],
  }],
} satisfies Patent;
