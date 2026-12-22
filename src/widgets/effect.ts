import { Widget, define } from './base.ts';
import { cdf, pdf } from '../lib/stats.ts';
type Study = { a: string; b: string; d: number; note: string };
const studies: Study[] = [
  { a: 'アニメーションで見る', b: '静止画で見る', d: 0.23, note: '61の研究をまとめた平均。効果はありますが、小さめです。' },
  { a: '自由に発見させる', b: 'はっきり教える', d: -0.38, note: '580組の比較の平均。放っておくと、ふつうに教えるより悪くなりました。' },
  { a: '助けつきで発見させる', b: 'ほかの教え方', d: 0.3, note: '360組の比較の平均。ヒントや手本がつくと、向きが逆転します。' },
  { a: '自分で説明する', b: '説明しない', d: 0.55, note: '69の効果量の平均。読み手自身に説明してもらうのは、かなり効きます。' },
];
const X = (z: number) => 320 + z * 82, Y = (p: number) => 200 - p * 400;
const curve = (d: number) => Array.from({ length: 101 }, (_, i) => { const z = -3.8 + i * 0.076; return `${i ? 'L' : 'M'}${X(z).toFixed(1)} ${Y(pdf(z - d)).toFixed(1)}`; }).join('');
define('hd-effect', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask"></p><svg viewBox="0 0 640 250" role="img" aria-label="2つのグループの成績の分布"></svg><p class="note" style="margin:0">成績が正規分布になると仮定してかいた概念図です。実際の成績データではありません。</p>
      <label class="range"><span>あなたの予想</span><input type="range" min="-1" max="1" step="0.05" value="0"><output></output></label><div class="row"><button type="button" class="btn go">研究の結果を見る</button><button type="button" class="btn next" hidden>次の比較へ</button></div><p class="say" aria-live="polite"></p>`;
    const input = this.$<HTMLInputElement>('input'), go = this.$<HTMLButtonElement>('.go'), next = this.$<HTMLButtonElement>('.next'), say = this.$('.say');
    let k = 0;
    const draw = (d: number, guess?: number) => {
      const s = studies[k], right = d >= 0;
      this.$('svg').innerHTML = `<path d="M10 200H630" stroke="var(--line)" stroke-width="1.5"/><path d="${curve(0)}L${X(3.8)} 200Z" fill="var(--sub)" opacity=".16"/><path d="${curve(0)}" fill="none" stroke="var(--sub)" stroke-width="2"/><path d="${curve(d)}" fill="none" stroke="var(--ai)" stroke-width="3"/>
        ${guess === undefined ? '' : `<path d="M${X(guess)} 200V${Y(pdf(0))}" stroke="var(--kihada)" stroke-width="2" stroke-dasharray="4 4"/><text x="${X(guess)}" y="222" text-anchor="middle" font-size="13">予想</text>`}
        <path d="M${X(0)} 200V${Y(pdf(0))}" stroke="var(--sub)" stroke-width="1.5"/><path d="M${X(d)} 200V${Y(pdf(0))}" stroke="var(--ai)" stroke-width="2.5"/>
        <g font-size="15"><text x="${X(0) + (right ? -12 : 12)}" y="28" text-anchor="${right ? 'end' : 'start'}">${s.b}</text><text x="${X(d) + (right ? 12 : -12)}" y="28" text-anchor="${right ? 'start' : 'end'}" font-weight="700">${s.a}</text></g>
        <g font-size="13"><text x="14" y="242">← 成績が低い</text><text x="626" y="242" text-anchor="end">成績が高い →</text></g>`;
    };
    const f = (d: number) => (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d).toFixed(2);
    const reset = () => {
      const s = studies[k]; this.$('.ask').textContent = `${k + 1}/${studies.length}　「${s.a}」と「${s.b}」では、成績はどれくらいちがう？ 青い山を予想の位置へ動かしてください。`;
      input.value = '0'; input.disabled = false; go.hidden = false; next.hidden = true; say.textContent = ''; this.$('output').textContent = f(0); draw(0);
    };
    input.addEventListener('input', () => { this.$('output').textContent = f(+input.value); draw(+input.value); });
    go.addEventListener('click', async () => {
      const g = +input.value, s = studies[k]; input.disabled = true; go.hidden = true;
      await this.tween(900, (t) => draw(g + (s.d - g) * t, g));
      say.innerHTML = `<b>結果は ${f(s.d)}</b>（予想は ${f(g)}）。${s.note}「${s.b}」の100人の中で50番目の人が、下から約${Math.round(cdf(s.d) * 100)}番目に移るくらいの差です。`;
      next.hidden = false; next.textContent = k === studies.length - 1 ? '最初の比較に戻る' : '次の比較へ';
    });
    next.addEventListener('click', () => { k = (k + 1) % studies.length; reset(); });
    reset();
  }
});
