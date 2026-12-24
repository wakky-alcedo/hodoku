import { C, L, R, T, night, panel, seq, white } from './panel.ts';
const WORDS = ['物質は空', '水は流れる', '私はここ'];
/** 作品はだれでも持てる。ただし、言葉を書きかえられるのは所有者だけ */
panel('nft', () => ({
  ask: 'だれでもダウンロードできる作品。「所有する」と、何ができる？', alt: '所有者の言葉と、それを映す3人の画面', h: 340, state: { w: 0, deny: 0 },
  ctl: [{ k: 'me', opts: ['所有者として', 'ほかの人として'] }, { k: 'pick', opts: WORDS.map((w) => `「${w}」に`) }],
  draw: (v) => {
    v.deny = v.me && v.pick !== v.w ? 1 : 0; if (!v.me) v.w = v.pick;
    const word = WORDS[v.w];
    return [night(340) + R(220, 20, 240, 76, 'none', `rx="10" stroke="${v.deny ? 'var(--glow-akane)' : 'var(--moon)'}" stroke-width="4"`) + T(340, 66, word, `${white} text-anchor="middle" font-weight="700"`) + T(476, 50, '鎖に残る', white) + T(476, 78, '記録の言葉', white) + seq(3).map((i) => { const x = 130 + i * 210; return L(`M340 96L${x} 160`, 'var(--moon)', 2, 'stroke-dasharray="5 6"') + R(x - 86, 164, 172, 118, '#000', 'rx="8" stroke="#fff" stroke-width="3"') + seq(9).map((k) => C(x - 66 + k * 16.5, 224 + Math.sin(k * 0.9 + v.w * 2 + i) * 26, 12, ['var(--glow-akane)', 'var(--glow-ai)', 'var(--glow-moegi)'][v.w], 'opacity=".45"')).join('') + T(x, 230, word, `${white} text-anchor="middle"`) + T(x, 312, ['所有者', 'Aさん', 'Bさん'][i], `${white} text-anchor="middle"`); }).join(''),
      v.deny ? '書きかえは断られました。鎖のように記録をつなぐ仕組み（ブロックチェーン）が、所有者かどうかを確かめています。' : `記録の言葉は「${word}」。作品を持つ人の画面はみな同じ言葉を読みにいくので、所有者が書きかえると、全員の作品が変わります。`];
  },
}));
