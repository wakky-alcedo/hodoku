import { C, GLOWS, L, R, T, night, panel, seq, tap, white } from './panel.ts';
const hook = (x: number, y: number, c: string, body = true) => L(`M${x} ${y + 34}V${y + 16}q14 -6 8 -18q-10 -12 -20 0`, '#fff', 4) + L(`M${x} ${y + 34}L${x - 50} ${y + 62}H${x + 50}Z`, '#fff', 4) + (body ? `<path d="M${x - 50} ${y + 64}L${x - 72} ${y + 104}L${x - 50} ${y + 116}L${x - 40} ${y + 100}V${y + 180}H${x + 40}V${y + 100}L${x + 50} ${y + 116}L${x + 72} ${y + 104}L${x + 50} ${y + 64}Z" fill="${c}"/>` : '');
/** 商品を手に取ったことを知る。data-mode：time=取っている時間を数える、spring=磁石とばねのスイッチ、tag=台から離れて交信が切れたら */
panel('hanger', ({ mode = 'time' }) => mode === 'spring' ? {
  ask: 'かけている間と手に取った間を、すり減らないスイッチで見分けるには？', alt: 'ハンガーの首の中の、ばねと磁石とスイッチ', h: 340,
  ctl: [{ k: 'up', opts: ['レールにかける', '手に取る'] }],
  draw: (v) => {
    const y = v.up ? 176 : 96;
    return [night(340) + R(40, 40, 260, 12, 'var(--sub)') + (v.up ? hook(210, 110, 'var(--glow-akane)') + `<path d="M160 150l-60 40l8 14l64 -36Z" fill="var(--moon)"/>` : hook(170, 36, 'var(--glow-akane)')) + L('M360 20V320', '#fff', 1, 'opacity=".25"') + T(380, 34, '首の中', white) + R(420, 80, 120, 200, 'none', 'stroke="#fff" stroke-width="4" rx="8"') + L(`M480 40V${y}`, 'var(--sub)', 10) + R(446, y, 68, 26, 'var(--glow-akane)', 'rx="4"') + L('M480 ' + (y + 26) + seq(8).map((i) => `L${i % 2 ? 460 : 500} ${(y + 34 + (i * (262 - y - 34)) / 8).toFixed(0)}`).join('') + 'L480 270', 'var(--moon)', 4) + R(560, 164, 26, 50, v.up ? 'var(--glow-moegi)' : 'var(--sub)', 'rx="4"') + T(556, 100, '磁石', 'fill="var(--glow-akane)"') + T(556, 250, 'スイッチ', white) + T(556, 280, v.up ? '入' : '切', white),
      v.up ? 'かかる重さがなくなり、ばねが磁石を押しもどしました。磁石の力でスイッチが切りかわり、「手に取られた」と無線で知らせます。触れ合わないので、すり減りません。' : '服とハンガーの重さが釣り下げる部分にかかり、ばねに逆らって磁石が動いています。スイッチは磁石から離れています。この図の動く向きは、しくみを示す一例です。'];
  },
} : mode === 'tag' ? {
  ask: '商品が持ち上げられたことを、センサの故障にも気づける形で知るには？ 商品を押してみて。', alt: '台の上の3つの商品と、店の画面', h: 340, state: { up: -1, log0: 0, log1: 0, log2: 0 },
  tap: (i, v) => { if (v.up === i) v.up = -1; else { v.up = i; v[`log${i}`]++; } },
  draw: (v) => [night(340) + seq(3).map((i) => { const x = 90 + i * 130, y = v.up === i ? 96 : 190; return `<g ${tap(i, `商品${i + 1}を${v.up === i ? '戻す' : '持ち上げる'}`)}>` + R(x - 50, 80, 100, 180, 'transparent') + R(x - 34, y, 68, 62, GLOWS[i], 'rx="10"') + R(x - 9, y + 48, 18, 10, '#111') + '</g>' + R(x - 52, 256, 104, 16, 'var(--sub)') + (v.up === i ? '' : L(`M${x - 14} 249q14 -10 28 0M${x - 8} 254q8 -6 16 0`, '#fff', 2.5)) + T(x, 306, `${v[`log${i}`]}回`, `${white} text-anchor="middle"`); }).join('') + R(470, 60, 190, 150, v.up >= 0 ? GLOWS[v.up] : 'var(--sub)', 'rx="8"') + T(565, 142, v.up >= 0 ? `商品${v.up + 1}の映像` : 'ふだんの映像', 'fill="#111" text-anchor="middle"') + T(565, 246, '店の画面', `${white} text-anchor="middle"`),
    v.up >= 0 ? '台との交信が切れたので、「持ち上げられた」と記録し、画面をその商品の映像に変えました。' : '台に載っている間は、商品のタグと台がずっと交信しています。交信できないタグは置いた時点で分かるので、故障に気づけます。'],
} : {
  ask: '服への「興味の深さ」を、店は何で測れる？', alt: '手に取ったハンガーと、店の画面', h: 350, play: '1着目を手に取る', state: {},
  ctl: [{ k: 'face', label: '顔と服を合わせた絵を出す', on: true }],
  draw: (v) => {
    const s = v.t;
    return [night(350) + R(30, 40, 300, 10, 'var(--sub)') + hook(110, s ? 90 : 34, 'var(--glow-akane)') + hook(260, 34, 'var(--glow-ai)') + R(400, 30, 240, 230, 'var(--glow-ai)', 'opacity=".25" rx="8"') + (s > 0 ? (v.face ? C(520, 90, 32, 'var(--moon)') + `<path d="M470 130L440 176L462 188L474 172V250H566V172L578 188L600 176L570 130Z" fill="var(--glow-akane)"/>` : T(520, 150, '1着目の説明', `${white} text-anchor="middle"`)) : T(520, 150, '店の画面', `${white} text-anchor="middle"`)) + T(400, 296, '手に取られた時間', white) + R(400, 306, Math.min(240, s * 24), 12, 'var(--glow-akane)') + R(400, 324, 4, 12, 'var(--glow-ai)'),
      s ? `1着目は${s.toFixed(0)}秒、手に取られています。取ったかどうかだけでなく時間を足していくので、どれだけ気になったかが分かります。${v.face ? '画面には、撮った顔とその服を合わせた絵が出ます。' : ''}` : 'ハンガーのセンサが、外れたことを番号つきで知らせます。手に取ってみてください。'];
  },
});
