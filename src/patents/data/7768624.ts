import type { Patent } from '../../lib/claim.ts';
export default {
  number: '7768624', name: '水滴演出システム及び水滴演出方法', issued: '2025-11-12', checked: '2026-12-24',
  url: 'https://patents.google.com/patent/JP7768624B1/ja',
  works: [
    { title: 'はかない結晶の雨', url: 'https://www.teamlab.art/jp/w/ephemeral-crystallizedrain/', basis: 'guess', note: '降る雨が、宙に浮かぶ光の粒に見える作品です。公報が発明を公開した場所として挙げる会場で展示されていますが、作品名は公報にありません。' },
  ],
  claims: [{
    n: 1, subject: '水滴演出システム',
    parts: [
      { id: 'A', text: '断続的に水滴を生成する水滴生成装置と、', plain: '間をあけて水滴を落とす装置がある' },
      { id: 'B', text: '所定周期で前記水滴に光を照射する照明手段と、を備える水滴演出システムであって、', plain: '決まった周期で、水滴に光を当てる' },
      { id: 'C', text: '前記照明手段は、一つの前記水滴生成装置に対して複数の照明装置を有し、', plain: '水滴の装置1つに、照明が2つ以上ある' },
      { id: 'D', text: '前記複数の照明装置は、前記水滴の移動経路に沿って光を照射するように配置されており、', plain: '照明は、水滴が通る道に沿って光を当てる' },
      { id: 'E', text: '前記複数の照明装置は、前記所定周期の一周期を時間的に複数の区間に分割した場合に、前記区間ごとに発光状態を制御する', plain: '1周期を区間に分け、区間ごとに光り方を変える' },
    ],
  }],
} satisfies Patent;
