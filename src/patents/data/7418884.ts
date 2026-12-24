import type { Patent } from '../../lib/claim.ts';
export default {
  number: '7418884', name: '波照明システム及び波照明方法', issued: '2024-01-22', checked: '2026-12-24',
  url: 'https://patents.google.com/patent/JP7418884B1/ja',
  works: [
    { title: '生命は結晶化したうごめく光', url: 'https://www.teamlab.art/jp/w/living_crystallized_light/', basis: 'gazette', note: '水面に虹色の光の形が現れ、うごめきつづける作品です。公報は、英語の題名と同じ名前の動画で発明を公開したと書いています。' },
  ],
  claims: [{
    n: 1, subject: '波照明システム',
    parts: [
      { id: 'A', text: '液体を蓄えるための容器と、', plain: '液体をためる容器がある' },
      { id: 'B', text: '前記容器内の液体に対して所定の発光周期で色が変化する光を照射する照明装置と、', plain: 'その液体に、くり返し色が変わる光を当てる' },
      { id: 'C', text: '前記容器内の液体に対して所定の振動周期の振動を与える一又は複数の振動装置を備え、', plain: 'その液体を、決まった周期で揺らす' },
      { id: 'D', text: '前記照明装置は１発光周期内で２色以上に照射する光の色を変化させ、', plain: '光の1周期の中に、2色以上ある' },
      { id: 'E', text: '前記発光周期と前記振動周期が異なる', plain: '光の周期と、揺れの周期がちがう' },
    ],
  }],
} satisfies Patent;
