import { Widget, define } from './base.ts';
import { arrivals, diffuse, oracle, uniform } from '../lib/quantum.ts';
/** 箱4個で「印をつける → 混ぜる」を1回。混ぜる前の振幅に倍率をかけ、行き先の箱ごとに足し算して見せる */
const HIT = 2, s0 = uniform(4), s1 = oracle(s0, HIT), s2 = diffuse(s1);
/** to: いま足し算をしている行き先の箱 */
const steps: { before: number[]; to?: number; after?: number[]; name: string; text: string }[] = [
  { before: s0, name: 'はじめ', text: '振幅はどれも 0.5。2乗すると 0.25 なので、いま測ると、当たりが出るのは25%です。' },
  { before: s1, name: '① 印をつける', text: '当たりだけ、0.5 を −0.5 にします。2乗すれば 0.25 のままなので、確率はまだ変わりません。' },
  { before: s1, to: 0, name: '② 混ぜる：左端のはずれに届く分', text: '−0.25 ＋ 0.25 − 0.25 ＋ 0.25 ＝ 0。プラスとマイナスが2つずつで、打ち消し合いました。' },
  { before: s1, to: HIT, name: '② 混ぜる：当たりに届く分', text: '0.25 が4つで 1。自分から届く分も、マイナスにマイナスをかけてプラスです。1つも打ち消し合いません。' },
  { before: s1, after: s2, name: '混ぜ終わり', text: 'ほかのはずれも、同じ計算で 0 です。当たりは 1 × 1 ＝ 1。いま測れば、必ず当たります。' },
];
const num = (a: number) => a.toFixed(2).replace(/\.?0+$/, '').replace('-', '−');
define('hd-grover-steps', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask"></p><svg viewBox="0 0 460 462" style="max-width:34rem;margin-inline:auto" role="img" aria-label="4個の箱の振幅と、混ぜたときに1つの箱へ届く分の足し算"></svg><div class="row"><button type="button" class="btn back">前へ</button><button type="button" class="btn go">次へ</button></div><p class="say" aria-live="polite"></p>`;
    const A = 114, B = 374, K = 100, back = this.$<HTMLButtonElement>('.back'), next = this.$<HTMLButtonElement>('.go');
    const X = (i: number) => 48 + i * 88;
    const bar = (x: number, z: number, a: number, label = num(a)) => {
      const h = Math.abs(a) * K;
      return `<rect x="${x - 24}" y="${a >= 0 ? z - h : z}" width="48" height="${h}" rx="4" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/><text x="${x}" y="${a >= -1e-9 ? z - h - 8 : z + h + 19}" text-anchor="middle" font-size="15" font-weight="700">${label}</text>`;
    };
    let k = 0;
    const go = (to: number) => {
      k = to;
      const st = steps[k], t = st.to, got = t === undefined ? null : arrivals(st.before, t);
      this.$('svg').innerHTML = `<text x="4" y="17" font-size="14">混ぜる前の振幅</text><path d="M4 ${A}H356M4 ${B}H${got ? 456 : 356}" stroke="var(--sub)" stroke-width="1.5"/>
        ${t === undefined ? '' : `<rect x="${X(t) - 41}" y="28" width="82" height="428" rx="9" fill="none" stroke="var(--kihada)" stroke-width="3"/>`}
        ${st.before.map((a, i) => bar(X(i), A, a) + `<text x="${X(i)}" y="448" text-anchor="middle" font-size="14">${i === HIT ? '★当たり' : 'はずれ'}</text>`).join('')}
        ${got ? got.map((g, i) => `<text x="${X(i)}" y="226" text-anchor="middle" font-size="15">${i === t ? '×−0.5' : '×0.5'}</text><path d="M${X(i)} 236v18m-6 -7l6 7l6 -7" fill="none" stroke="var(--sub)" stroke-width="2"/>${bar(X(i), B, g)}`).join('') + bar(412, B, got.reduce((a, b) => a + b, 0)) + '<text x="412" y="448" text-anchor="middle" font-size="14">足すと</text>'
          : `<text x="4" y="258" font-size="14">混ぜたあとの振幅</text>${st.after ? st.after.map((a, i) => bar(X(i), B, a)).join('') : st.before.map((_, i) => `<text x="${X(i)}" y="${B - 12}" text-anchor="middle" font-size="15">？</text>`).join('')}`}`;
      this.$('.ask').textContent = `${k + 1}/${steps.length}　${st.name}`; this.$('.say').textContent = st.text;
      back.disabled = k === 0; next.textContent = k === steps.length - 1 ? 'はじめから見る' : '次へ';
    };
    back.addEventListener('click', () => go(k - 1));
    next.addEventListener('click', () => go((k + 1) % steps.length));
    go(0);
  }
});
