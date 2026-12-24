import { C, L, R, T, night, panel, white } from './panel.ts';
/** カメラの動きに合わせて、背景の3次元空間も動かす */
panel('compose', () => ({
  ask: '人を別世界の映像に合成します。カメラを動かしたとき、背景はどうなるべき？', alt: '左は撮影の様子を上から見た図、右は合成した画面', h: 340,
  ctl: [{ k: 'x', label: 'カメラの場所', min: -10, max: 10, v: 6, show: (x) => (x < 0 ? '左へ' : x > 0 ? '右へ' : '正面') }, { k: 'on', label: 'カメラの印を追いかける', on: false }],
  draw: (v) => {
    const cx = 160 + v.x * 11, s = v.on ? -v.x : 0;
    return [night(340) + T(16, 32, '撮影（上から）', white) + C(160, 130, 20, 'var(--glow-akane)') + T(192, 136, '人', white) + `<path d="M${cx} 270L${cx + (160 - cx) * 1.3 - 60} 90H${cx + (160 - cx) * 1.3 + 60}Z" fill="var(--moon)" opacity=".18"/>` + R(cx - 20, 262, 40, 28, '#fff', 'rx="5"') + C(cx, 306, 8, v.on ? 'var(--glow-moegi)' : 'var(--sub)') + T(cx + 18, 314, '印', white) + L('M330 20V320', '#fff', 1, 'opacity=".25"')
      + T(350, 32, '合成した画面', white) + `<clipPath id="cm"><rect x="350" y="48" width="312" height="240"/></clipPath><g clip-path="url(#cm)">` + R(350, 48, 312, 240, 'var(--glow-ai)', 'opacity=".3"') + `<path d="M${300 + s * 3} 240L${420 + s * 3} 90L${520 + s * 3} 240L${600 + s * 3} 130L${740 + s * 3} 240Z" fill="var(--glow-ai)" opacity=".7"/>` + R(300, 236, 420, 60, 'var(--glow-moegi)', 'opacity=".6"') + R(400 + s * 8, 130, 26, 130, 'var(--moon)') + R(590 + s * 8, 130, 26, 130, 'var(--moon)') + C(506, 150, 26, 'var(--glow-akane)') + `<path d="M476 288V200Q506 170 536 200V288Z" fill="var(--glow-akane)"/></g>`,
      v.x === 0 ? '正面から撮っています。カメラを左右に動かしてみてください。' : v.on ? 'カメラに付けた印から場所と向きを測り、同じ動きを画面の中の空間にもさせました。近くの柱は大きく、遠くの山は少しだけずれるので、その場で撮ったように見えます。' : 'カメラは動いたのに、背景は1枚の絵のように動きません。人だけが浮いて見えます。'];
  },
}));
