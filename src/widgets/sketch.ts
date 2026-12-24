import { C, GLOWS, L, R, T, night, panel, seq, white } from './panel.ts';
const fish = (x: number, y: number, k: number, c: string, dir = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(k * dir).toFixed(3)} ${k.toFixed(3)})"><path d="M-40 0Q-10 -30 34 -4L60 -22V22L34 4Q-10 30 -40 0Z" fill="${c}"/><circle cx="-18" cy="-5" r="4" fill="#111"/></g>`;
const car = (x: number, y: number, k: number, c: string) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 14V-4H-26L-12 -24H20L32 -4H48V14Z" fill="${c}"/><circle cx="-24" cy="16" r="10" fill="#fff"/><circle cx="26" cy="16" r="10" fill="#fff"/></g>`;
/** 紙の絵が動きだす。data-mode：layers=新しい絵を手前に、marker=印で種類を見分ける、pilot=自分の絵を操縦する */
panel('sketch', ({ mode = 'layers' }) => mode === 'layers' ? {
  ask: 'みんなの絵が次々に増えます。いま描いた絵を、本人が見つけやすくするには？', alt: '手前に新しい絵、奥に古い絵が泳ぐ画面', h: 340,
  ctl: [{ k: 'n', label: 'これまでに読みこんだ絵', min: 1, max: 14, v: 1, show: (x) => `${x}枚` }, { k: 'lay', label: '新しい絵を手前の層に出す', on: true }],
  draw: (v) => {
    const front = 4, col = (i: number) => GLOWS[i % 4], pos = (i: number) => [110 + ((i * 173) % 470), 84 + ((i * 97) % 170)], old = seq(v.n).filter((i) => !v.lay || i < v.n - front), neu = v.lay ? seq(v.n).filter((i) => i >= v.n - front) : [], last = v.n - 1;
    const mark = (i: number) => { const [x, y] = pos(i); return i === last ? C(x + 4, y, v.lay ? 74 : 34, 'none', 'stroke="#fff" stroke-width="3" stroke-dasharray="6 6"') : ''; };
    return [night(340) + old.map((i) => { const [x, y] = pos(i); return `<g opacity="${v.lay ? 0.45 : 1}">${fish(x, y, v.lay ? 0.5 : 0.55, col(i), i % 2 ? 1 : -1)}</g>`; }).join('') + neu.map((i) => { const [x, y] = pos(i); return fish(x, y, 1.05, col(i), i % 2 ? 1 : -1); }).join('') + mark(last) + T(16, 326, '点線：いま描いた絵', white),
      v.lay ? `新しい${Math.min(front, v.n)}枚が、手前で大きく動きます。${v.n > front ? 'それより古い絵は、奥の層へ下がって泳ぎつづけます。' : '枚数を増やしてみてください。'}` : '全部が同じ大きさで重なり、いま描いた絵がどれか、すぐには分かりません。'];
  },
} : mode === 'marker' ? {
  ask: '塗り絵が魚か車か、コンピュータはどこを見て決める？', alt: '左は印のついた塗り絵、右は画面に出る絵', h: 330,
  ctl: [{ k: 'kind', opts: ['魚の用紙', '車の用紙'] }, { k: 'spill', label: '線の外まで塗る', on: true }, { k: 'use', label: '隅の印を読む', on: true }],
  draw: (v) => {
    const c = v.kind ? 'var(--glow-akane)' : 'var(--glow-moegi)', shape = (x: number, y: number, k: number, f: string) => (v.kind ? car(x, y, k, f) : fish(x, y, k, f));
    const bits = seq(9).map((i) => ((v.kind ? 0b101110011 : 0b110011101) >> i) & 1);
    return [night(330) + R(30, 50, 270, 230, '#fff', 'rx="4"') + (v.spill ? L('M70 130L250 110L80 170L262 160L70 214L250 220', c, 26, 'opacity=".45"') : '') + shape(160, 165, 1.7, c) + bits.map((b, i) => R(44 + (i % 3) * 11, 232 + Math.floor(i / 3) * 11, 11, 11, b ? '#111' : '#fff')).join('') + T(165, 306, '塗った用紙', `${white} text-anchor="middle"`) + L('M318 165H372M360 153L374 165L360 177', 'var(--moon)', 5)
      + (v.use ? shape(530, 165, 1.7, c) + L(v.kind ? 'M430 236H620' : 'M430 226q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0', '#fff', 3) + T(530, 306, v.kind ? '道を走る' : '水を泳ぐ', `${white} text-anchor="middle"`) : R(395, 50, 270, 230, '#fff', 'rx="4" opacity=".25"') + T(530, 175, '？', `${white} text-anchor="middle"`)),
      v.use ? `隅の印から「${v.kind ? '車' : '魚'}」と分かり、その動き方と、切り抜く型を選びます。${v.spill ? '線の外にはみ出した色は、型の外なので消えます。' : ''}` : '印を読まないと、どんな絵で、どこまでが絵なのかを、塗られた色から当てるしかありません。'];
  },
} : {
  ask: '大きな画面を飛ぶ自分の絵。見ているだけでなく、乗った気分になるには？', alt: '左は大きな画面、右は手元の端末', h: 340, state: { hit: 0 },
  ctl: [{ k: 'x', label: '端末で操縦する', min: 0, max: 10, v: 4, show: (x) => (x < 4 ? '左' : x > 6 ? '右' : 'まっすぐ') }, { k: 'touch', label: 'だれかが大画面の絵に触る', on: false }],
  draw: (v) => {
    const x = 70 + v.x * 28, off = (v.x - 5) * 16, bird = (bx: number, by: number, k: number) => `<path d="M${bx - 34 * k} ${by - 12 * k}Q${bx - 14 * k} ${by - 18 * k} ${bx} ${by}Q${bx + 14 * k} ${by - 18 * k} ${bx + 34 * k} ${by - 12 * k}Q${bx + 12 * k} ${by + 6 * k} ${bx} ${by + 14 * k}Q${bx - 12 * k} ${by + 6 * k} ${bx - 34 * k} ${by - 12 * k}Z" fill="var(--glow-akane)"/>`;
    return [night(340) + T(20, 32, '大きな画面', white) + R(20, 46, 380, 250, 'var(--glow-ai)', 'opacity=".25" rx="6"') + `<path d="M20 296L110 200L180 260L270 180L400 296Z" fill="var(--glow-moegi)" opacity=".6"/>` + bird(x, 130, 1) + (v.touch ? C(x, 130, 46, 'none', 'stroke="#fff" stroke-width="4"') : '')
      + T(440, 32, '手元の端末', white) + R(440, 46, 220, 250, '#000', 'rx="14" stroke="#fff" stroke-width="4"') + `<clipPath id="pv"><rect x="446" y="52" width="208" height="238" rx="10"/></clipPath><g clip-path="url(#pv)">` + R(446, 52, 208, 238, 'var(--glow-ai)', 'opacity=".3"') + `<path d="M${400 - off} 290L${500 - off} 150L${560 - off} 230L${620 - off} 120L${730 - off} 290Z" fill="var(--glow-moegi)" opacity=".8"/>` + (v.touch ? R(446, 52, 208, 238, 'var(--moon)', 'opacity=".45"') : '') + '</g>' + (v.touch ? T(550, 80, '触られた！', `${white} text-anchor="middle"`) : ''),
      v.touch ? '大きな画面で触られたのがどの絵かを調べ、その絵を操縦している端末にだけ反応を返します。' : '端末には、自分の絵の目から見た景色が映ります。大きな画面には、全体を見おろす映像が出ています。'];
  },
});
