import { GLOWS, R, T, night, panel, seq, tap, white } from './panel.ts';
const SONG = ['ジャズ', 'ロック', 'ピアノ', '海の映像'];
/** 店のモニタに、客が携帯から曲や映像を頼む。頼みがないときは、これまでの頼みから選ぶ */
panel('player', () => ({
  ask: '店のモニタに流すものを、客が携帯で頼みます。だれも頼まないときは？ 下の札を押してみて。', alt: '店のモニタと、頼める曲と映像の札', h: 340, state: { now: 1, q: 1, c0: 0, c1: 2, c2: 1, c3: 0 },
  tap: (i, v) => { if (i === 9) v.q = 0; else { v.now = i; v.q = 1; v[`c${i}`]++; } },
  draw: (v) => {
    const c = seq(4).map((i) => v[`c${i}`]), best = c.indexOf(Math.max(...c)), show = v.q ? v.now : best;
    return [night(340) + R(40, 24, 330, 170, GLOWS[show], 'rx="8" stroke="#fff" stroke-width="5"') + T(205, 116, SONG[show], 'fill="#111" text-anchor="middle" font-weight="700"') + T(205, 226, v.q ? '頼まれたもの' : '店のおすすめ', `${white} text-anchor="middle"`) + T(410, 40, 'これまでの頼み', white) + seq(4).map((i) => R(410, 56 + i * 34, 14 + c[i] * 22, 22, GLOWS[i], !v.q && i === best ? 'stroke="#fff" stroke-width="3"' : '')).join('')
      + seq(4).map((i) => `<g ${tap(i, `${SONG[i]}を頼む`)}>` + R(20 + i * 122, 262, 112, 56, GLOWS[i], 'rx="8"') + T(76 + i * 122, 297, SONG[i], 'fill="#111" text-anchor="middle"') + '</g>').join('') + `<g ${tap(9, 'だれも頼まない')}>` + R(512, 262, 150, 56, 'none', 'rx="8" stroke="#fff" stroke-width="2"') + T(587, 297, '頼みなし', `${white} text-anchor="middle"`) + '</g>',
      v.q ? `携帯からモニタの番号と曲名が送られ、「${SONG[show]}」が流れました。モニタと携帯を線でつなぐ必要はありません。` : `頼みがないので、このモニタでいちばん頼まれてきた「${SONG[show]}」を流します。店の客の好みが、少しずつ反映されます。`];
  },
}));
