import { C, GLOWS, L, R, T, night, panel, seq, white } from './panel.ts';
const NAME = ['あき', 'はる', 'なつ', 'ふゆ', 'そら', 'うみ'];
/** 前もって集めた写真を、一緒に送られた個人データに合わせて編集し、舞台に出す */
panel('photoshow', () => ({
  ask: '客から集めた写真を、ライブの演出らしく見せるには？', alt: '客の写真と、舞台の大きな画面', h: 340,
  ctl: [{ k: 's', opts: ['そのまま出す', '曲に合わせて編集する'] }, { k: 'who', opts: ['全員', '誕生日が今月の人'] }],
  draw: (v) => {
    const pick = seq(6).filter((i) => !v.who || i % 3 === 0), face = (x: number, y: number, k: number, i: number, plain: boolean) => R(x, y, 90 * k, 90 * k, plain ? GLOWS[i % 4] : 'var(--glow-akane)', 'rx="6"') + C(x + 45 * k, y + 38 * k, 18 * k, '#fff') + `<path d="M${x + 15 * k} ${y + 84 * k}q${30 * k} ${-46 * k} ${60 * k} 0Z" fill="#fff"/>`;
    const w = pick.length === 6 ? 3 : 2, k = pick.length === 6 ? 1 : 1.5;
    return [night(340) + T(16, 30, '送られた写真', white) + seq(6).map((i) => `<g opacity="${pick.includes(i) ? 1 : 0.3}">${face(20 + (i % 2) * 74, 44 + Math.floor(i / 2) * 92, 0.7, i, true)}</g>`).join('') + L('M182 175H222M210 163L224 175L210 187', 'var(--moon)', 5) + R(240, 30, 420, 260, '#000', 'stroke="#fff" stroke-width="4" rx="6"') + pick.map((i, n) => { const x = (w === 3 ? 290 : 296) + (n % w) * (w === 3 ? 112 : 160), y = (w === 3 ? 48 : 70) + Math.floor(n / w) * 118; return `<g${v.s ? ` transform="rotate(${n % 2 ? 6 : -6} ${x + 45 * k} ${y + 45 * k})"` : ''}>${face(x, y, k, i, !v.s)}</g>` + (v.s ? T(x + 45 * k, y + 90 * k + 22, NAME[i], 'fill="var(--moon)" text-anchor="middle"') : ''); }).join('') + T(450, 322, '舞台の画面', `${white} text-anchor="middle"`),
      v.s ? `色と形を曲の雰囲気にそろえ、名前も添えました。${v.who ? '一緒に送られた誕生日から、出す写真も選べます。' : ''}写真は前もって集めて選んでおくので、本番中にアクセスが集中して遅れることもありません。` : '色も形もばらばらで、演出との一体感がありません。'];
  },
}));
