import { L, R, panel } from './panel.ts';
/** 明るい画面の前に置いた枝。点の間隔より細い線は、画面の格子にまぎれる */
panel('thinline', () => ({
  ask: '白く光る画面の前に枝を置きました。消えて見えるのは、どの部分？', alt: '光る点が並ぶ画面と、その前にある枝の線', h: 340,
  ctl: [{ k: 'pitch', label: '光る点の間隔', min: 1, max: 5, step: 0.5, v: 1, show: (x) => `${x}mm` }, { k: 'lit', label: '画面を白く光らせる', on: true }],
  draw: (v) => {
    const g = v.pitch * 5, twigs: [string, number][] = [['M340 330V210', 8], ['M340 210L260 130', 4.5], ['M340 230L440 120', 4], ['M260 130L200 70M260 130L280 50', 2.5], ['M440 120L520 90M440 120L430 40', 2], ['M200 70L150 60M200 70L190 24M520 90L570 50M520 90L580 110', 1]];
    const gone = twigs.filter(([, w]) => v.lit && w <= v.pitch).length;
    return [R(0, 0, 680, 340, v.lit ? '#f4f6f8' : 'var(--night)', 'rx="10"') + `<defs><pattern id="tl${g}" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><path d="M0 0H${g}M0 0V${g}" stroke="#30343c" stroke-width="${(g * 0.3).toFixed(1)}"/></pattern></defs>` + (v.lit ? R(0, 0, 680, 340, `url(#tl${g})`, 'rx="10" opacity=".3"') : '')
      + twigs.map(([d, w]) => v.lit && w <= v.pitch ? L(d, '#30343c', w * 5, 'stroke-dasharray="1 9" opacity=".22"') : L(d, v.lit ? '#1b2028' : '#c8cdd6', w * 5)).join(''),
      !v.lit ? '画面を消すと、細い枝先までふつうに見えます。' : gone ? `点の間隔より細い線が、画面の格子と見分けにくくなりました（6段階の太さのうち${gone}つ）。幹だけが残り、枝の先が消えたように見えます。` : 'どの線も点の間隔より太いので、影としてはっきり見えています。'];
  },
}));
