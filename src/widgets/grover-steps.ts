import { Widget, define, lerp } from './base.ts';
import { diffuse, mean, oracle, uniform, type State } from '../lib/quantum.ts';
/** グローバーの1周を、箱4個で途中を省かずに計算して見せる手本。式は1歩に1つだけ */
const HIT = 2, s0 = uniform(4), s1 = oracle(s0, HIT), m = mean(s1), s2 = diffuse(s1);
const steps: { s: State; line?: boolean; pct?: boolean; name: string; text: string }[] = [
  { s: s0, name: 'はじめ', text: '箱が4個なら、振幅はどれも 0.5 です。2乗すると 0.25。いま測ると、当たりが出るのは25%です。' },
  { s: s1, name: '① 当たりの符号を逆にする', text: '当たりだけ、0.5 が −0.5 になります。2乗すればやはり 0.25 なので、確率はまだ変わりません。' },
  { s: s1, line: true, name: '② の準備：平均を出す', text: '（0.5 ＋ 0.5 − 0.5 ＋ 0.5）÷ 4 ＝ 0.25。符号を逆にしたぶん、平均は 0.5 から下がりました。' },
  { s: s2, line: true, name: '② 平均で折り返す', text: '新しい振幅は「平均 × 2 − もとの振幅」です。はずれは 0.25 × 2 − 0.5 ＝ 0。当たりは 0.25 × 2 −（−0.5）＝ 1。' },
  { s: s2, pct: true, name: '測る', text: '2乗すると、はずれは 0%、当たりは 100%。箱が4個なら、たった1周で必ず当たります。' },
];
define('hd-grover-steps', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask"></p><svg viewBox="0 0 460 270" style="max-width:34rem;margin-inline:auto" role="img" aria-label="4個の箱それぞれの振幅"></svg><div class="row"><button type="button" class="btn back">前へ</button><button type="button" class="btn go">次へ</button></div><p class="say" aria-live="polite"></p>`;
    const Z = 170, K = 130, back = this.$<HTMLButtonElement>('.back'), next = this.$<HTMLButtonElement>('.go');
    let k = 0, cur: State = s0;
    const draw = (v: State) => {
      const st = steps[k];
      this.$('svg').innerHTML = `<path d="M10 ${Z}H450" stroke="var(--sub)" stroke-width="1.5"/>${v.map((a, i) => {
        const x = 65 + i * 110, h = Math.abs(a) * K, t = st.pct ? `${Math.round(a * a * 100)}%` : a.toFixed(2).replace(/\.?0+$/, '').replace('-', '−');
        return `<rect x="${x - 26}" y="${a >= 0 ? Z - h : Z}" width="52" height="${h}" rx="4" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/><text x="${x}" y="${a >= 0 ? Z - h - 9 : Z + h + 20}" text-anchor="middle" font-size="15" font-weight="700">${t}</text><text x="${x}" y="262" text-anchor="middle" font-size="14">${i === HIT ? '★当たり' : 'はずれ'}</text>`;
      }).join('')}${st.line ? `<path d="M10 ${Z - m * K}H450" stroke="var(--kihada)" stroke-width="2.5" stroke-dasharray="7 5"/><text x="450" y="${Z - m * K - 7}" text-anchor="end" font-size="14">平均</text>` : ''}`;
    };
    const go = (to: number) => {
      const from = cur; k = to; cur = steps[k].s;
      this.$('.ask').textContent = `${k + 1}/${steps.length}　${steps[k].name}`; this.$('.say').textContent = steps[k].text;
      back.disabled = k === 0; next.textContent = k === steps.length - 1 ? 'はじめから見る' : '次へ';
      void this.tween(700, (t) => draw(from.map((a, i) => lerp(a, cur[i], t))));
    };
    back.addEventListener('click', () => go(k - 1));
    next.addEventListener('click', () => go((k + 1) % steps.length));
    go(0);
  }
});
