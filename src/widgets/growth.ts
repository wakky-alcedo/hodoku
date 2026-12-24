import { Widget, define } from './base.ts';
import { bestIterations, hitAmplitude } from '../lib/quantum.ts';
const ja = (n: number) => n.toLocaleString('ja-JP');
const pct = (p: number) => p >= 0.995 ? 'ほぼ100%' : p >= 0.1 ? `${Math.round(p * 100)}%` : `${Number((p * 100).toPrecision(2))}%`;
/** 確かめた回数と当たる確率。量子の探索と、1つずつ開ける場合を同じ軸でくらべる */
define('hd-growth', class extends Widget {
  protected setup() {
    const sizes: [number, string][] = [[100, '100個'], [10000, '1万個'], [1000000, '100万個']];
    this.innerHTML = `<p class="ask">回数を動かして、量子の探索がいちばん当たりやすくなるところを探してください。箱を100倍にすると、そこは何倍になる？</p><div class="row" style="margin-top:0" role="group" aria-label="箱の数">${sizes.map(([n, l]) => `<button type="button" class="btn" data-n="${n}">箱 ${l}</button>`).join('')}</div>
      <svg viewBox="0 0 460 316" style="max-width:38rem;margin:1rem auto 0" role="img" aria-label="確かめた回数と、当たる確率の関係"></svg><label class="range"><span>確かめた回数</span><input type="range" min="0" value="0"><output></output></label><p class="say" aria-live="polite"></p>`;
    const input = this.$<HTMLInputElement>('input'), L = 68, R = 448, T = 34, B = 252;
    let N = 10000;
    const draw = () => {
      const max = 2 * bestIterations(N), k = +input.value, a = hitAmplitude(N, k), q = a * a, c = k / N;
      const x = (v: number) => L + ((R - L) * v) / max, y = (p: number) => B - (B - T) * p;
      const curve = Array.from({ length: 121 }, (_, i) => { const v = (max * i) / 120; return `${i ? 'L' : 'M'}${x(v).toFixed(1)} ${y(hitAmplitude(N, v) ** 2).toFixed(1)}`; }).join('');
      this.$('svg').innerHTML = `<text x="4" y="16" font-size="14">当たる確率</text>${[0, 0.5, 1].map((p) => `<path d="M${L} ${y(p)}H${R}" stroke="var(--line)"/><text x="${L - 7}" y="${y(p) + 5}" text-anchor="end" font-size="14">${p * 100}%</text>`).join('')}
        <text x="${L}" y="${B + 22}" text-anchor="middle" font-size="14">0</text><text x="${R}" y="${B + 22}" text-anchor="end" font-size="14">${ja(max)}回</text><path d="M${x(k)} ${T}V${B}" stroke="var(--kihada)" stroke-width="2"/>
        <path d="${curve}" fill="none" stroke="var(--ai)" stroke-width="3"/><path d="M${x(0)} ${y(0)}L${x(max)} ${y(max / N)}" stroke="var(--sub)" stroke-width="3" stroke-dasharray="7 5"/>
        <circle cx="${x(k)}" cy="${y(q)}" r="6" fill="var(--ai)" stroke="var(--stage)" stroke-width="2"/><circle cx="${x(k)}" cy="${y(c)}" r="6" fill="var(--sub)" stroke="var(--stage)" stroke-width="2"/>
        <path d="M88 307h30" stroke="var(--ai)" stroke-width="3"/><text x="125" y="312" font-size="14">量子の探索</text><path d="M262 307h30" stroke="var(--sub)" stroke-width="3" stroke-dasharray="7 5"/><text x="299" y="312" font-size="14">1つずつ開ける</text>`;
      this.$('output').textContent = `${ja(k)} 回`;
      this.$('.say').textContent = `箱 ${ja(N)}個で${ja(k)}回。量子の探索は、当たりの振幅が ${a.toFixed(a < 0.1 ? 3 : 2).replace('-', '−')}、当たる確率が${pct(q)}。1つずつ開けた場合は${pct(c)}です。`;
      this.$$('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n! === N)));
    };
    const pick = (n: number) => { N = n; input.max = String(2 * bestIterations(N)); input.value = '0'; draw(); };
    this.$$('[data-n]').forEach((b) => b.addEventListener('click', () => pick(+b.dataset.n!)));
    input.addEventListener('input', draw); pick(N);
  }
});
