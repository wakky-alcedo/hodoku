import { C, GLOWS, L, R, T, night, panel, seq, white } from './panel.ts';
const PIC = ['..XX.XX..', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....'];
/** 客席のライトで1枚の絵を作る。席と番号の対応づけ → 先にデータ → いっせいに合図 */
panel('seats', () => ({
  ask: '客が持つライトで、客席いっぱいに絵を出します。電波は1本ずつしか届かないのに、どうそろえる？', alt: '9列5段の客席のライト', h: 350, play: '曲を始める', until: 5,
  ctl: [{ k: 'how', opts: ['届いた順に光る', '先に配って合図でそろえる'] }],
  draw: (v) => {
    const got = Math.floor(v.t / 0.075), go = v.t >= 3.6;
    return [night(350) + PIC.flatMap((row, r) => [...row].map((c, i) => { const n = r * 9 + ((i * 4) % 9), have = got > n, on = v.how ? go : have && v.t < 0.075 * n + 1.7; const x = 76 + i * 66, y = 60 + r * 52; return C(x, y, 17, on ? (c === 'X' ? GLOWS[0] : GLOWS[2]) : 'var(--sub)', on ? '' : 'opacity=".45"') + (v.how && have && !go ? C(x, y, 5, 'var(--moon)') : ''); })).join('') + R(40, 316, 600, 8, 'var(--sub)', 'rx="4"') + R(40, 316, Math.min(600, (v.t / 3.6) * 600), 8, 'var(--moon)', 'rx="4"') + T(40, 306, 'データを送る', white) + (v.how ? L('M640 300V336', 'var(--glow-akane)', 5) + T(630, 306, '合図', 'fill="var(--glow-akane)" text-anchor="end"') : ''),
      v.t === 0 ? '入場のとき、席の書いてあるチケットとライトの番号を一緒に読みとり、どのライトがどの席かを覚えておきます。' : v.how ? (go ? '短い合図1つで、しまっておいた光り方を全員が同時に始めました。絵がそろいます。' : '光り方のデータを受けとり、中にしまっています（黄色の点）。まだ光りません。') : v.t < 4.9 ? '受けとった順に光りはじめるので、最後の人が光るころには最初の人が消えています。絵になりません。' : '絵が一度もそろわないまま終わりました。'];
  },
}));
