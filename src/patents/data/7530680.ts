import type { Patent } from '../../lib/claim.ts';
export default {
  number: '7530680', name: '花畑の照明システム、制御装置及び照明方法', issued: '2024-08-08', checked: '2026-12-24',
  url: 'https://patents.google.com/patent/JP7530680B1/ja',
  works: [
    { title: '生命は闇に浮かぶまたたく光 - コスモス', url: 'https://www.teamlab.art/jp/ew/floating_in_the_dark_cosmos_botanical/', basis: 'gazette', note: '闇の中で咲くコスモスが、人が立ち止まると強く輝く作品です。',
      proof: '公報は、発明を公開した動画のアドレスを挙げています。その動画の題名が、この作品の英語名と一致します。', source: 'https://patents.google.com/patent/JP7530680B1/ja',
      video: { id: 'wIXdh2Fef6E', title: 'Life is Flickering Light Floating in the Dark - Cosmos', look: '花と、まわりの草で、光り方が違うところを探してください。' } },
    { title: '生命は闇に浮かぶまたたく光 - ネモフィラ', url: 'https://www.teamlab.art/jp/ew/floating_in_the_dark_nemophila_botanical/', basis: 'gazette', note: '闇の中で咲くネモフィラが、人が立ち止まると強く輝く作品です。',
      proof: '公報は、発明を公開した動画のアドレスを挙げています。その動画の題名が、この作品の英語名と一致します。', source: 'https://patents.google.com/patent/JP7530680B1/ja',
      video: { id: 'Y8ooyGf2ARM', title: 'Life is Flickering Light Floating in the Dark - Nemophila', look: '小さな花の一つひとつに、光がのっているかを見てください。' } },
  ],
  guide: {
    title: '花には花の光、草には草の光を当てる', cue: 'watch', widget: 'flowers',
    scene: '夜の花畑で、花だけが色づいて輝き、まわりの草は別の色に光ります。',
    problem: '花畑は、花や葉が入りくんだ複雑な形をしています。そこへどう映像を当てるかは、まだ工夫されていませんでした。',
    idea: '花畑をカメラで撮り、花の部分と草の部分を見分けます。それぞれの形の型を作り、別々の映像を当てます。',
    key: '花だけでなく草の型も作り、同じ畑に2種類の光を当て分けるところが中心です。',
    how: [
      '花畑を、カメラで撮る',
      '写真から、花の部分と草の部分を見分ける',
      '花だけに当てる型と、草だけに当てる型を作る',
      '花の映像と草の映像を、それぞれの型で映す',
    ],
    see: [
      { number: '7962855', why: '水の下と陸とで、映像を分けます' },
      { number: '7733952', why: '器の中身を見分けて、映像を変えます' },
    ],
  },
  claims: [{
    n: 1, subject: '照明システム',
    parts: [
      { id: 'A', text: '花畑を撮影可能な位置に配置された撮影装置と、前記花畑に対してプロジェクションマッピングのための映像光を投影可能な位置に配置された投影装置と、前記撮影装置及び投影装置に接続された制御装置を備える照明システムであって、', plain: '花畑を撮るカメラ、映像を当てる装置、制御装置がある' },
      { id: 'B', text: '前記制御装置は、前記撮影装置による前記花畑の撮影画像を解析して、当該撮影画像中における花部分と草部分を特定する画像解析手段と、', plain: '撮った画像から、花の部分と草の部分を見分ける' },
      { id: 'C', text: '前記画像解析手段による解析結果に基づいて、前記花畑内の花に対して前記映像光を投影するように前記投影装置を制御する投影制御手段を含み、', plain: 'その結果で、花に映像を当てる' },
      { id: 'D', text: '前記画像解析手段は、前記花畑の撮影画像における花部分を前記映像光の投影領域としそれ以外を非投影領域とする花マスク画像と、', plain: '花だけに当てるための型（マスク画像）を作る' },
      { id: 'E', text: '前記花畑の撮影画像における草部分を前記映像光の投影領域としそれ以外を非投影領域とする草マスク画像を生成し、', plain: '草だけに当てるための型を作る' },
      { id: 'F', text: '前記投影制御手段は、前記花マスク画像に基づいて前記花畑内の花に対して前記映像光を投影するとともに、', plain: '花の型で、花に映像を当てる' },
      { id: 'G', text: '前記草マスク画像に基づいて前記花畑内の草に対して前記映像光を投影するように前記投影装置を制御する', plain: '草の型で、草に映像を当てる' },
    ],
  }],
} satisfies Patent;
