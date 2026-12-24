import { Widget, define, lerp } from './base.ts';
import { diffuse, oracle, probs, sample, uniform, type State } from '../lib/quantum.ts';
const N = 16, X = (i: number) => 14 + i * 38.6;
const star = (i: number, y: number) => `<path d="M${X(i) + 15} ${y}l3.5 7 7.7 1-5.6 5.4 1.4 7.6-7-3.7-7 3.7 1.4-7.6-5.6-5.4 7.7-1z" fill="var(--kihada)"/>`;
const ring = (i: number, h: number) => `<rect x="${X(i) - 3}" y="6" width="36" height="${h}" rx="6" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
/** naive は「全部同時に調べて測るだけ」を何度も試し、出た箱を数える。通常はグローバーの探索で、棒は振幅 */
define('hd-grover', class extends Widget {
  protected setup() { if (this.dataset.mode === 'naive') this.naive(); else this.search(); }

  private naive() {
    this.innerHTML = `<p class="ask">16個の箱を、重ね合わせで全部同時に調べてから測ります。★が当たりです。</p><svg viewBox="0 0 640 200" role="img" aria-label="16個の箱それぞれが、測って出た回数"></svg>
      <div class="row"><button type="button" class="btn go measure">1回測る</button><button type="button" class="btn m100">100回くり返す</button></div><p class="say" aria-live="polite"></p>`;
    const Z = 160, target = 10, count: number[] = Array(N).fill(0), p = probs(uniform(N));
    let last = -1, tries = 0;
    const draw = () => {
      const top = Math.max(8, ...count);
      this.$('svg').innerHTML = `<path d="M10 ${Z}H630" stroke="var(--sub)" stroke-width="1.5"/>${count.map((c, i) => { const h = (c / top) * 120; return `<rect x="${X(i)}" y="${Z - h}" width="30" height="${h}" rx="3" fill="var(--ai)"/>${c ? `<text x="${X(i) + 15}" y="${Z - h - 7}" text-anchor="middle" font-size="14">${c}</text>` : ''}`; }).join('')}${star(target, 170)}${last >= 0 ? ring(last, 190) : ''}`;
    };
    const run = (n: number) => {
      for (let i = 0; i < n; i++) { last = sample(p, Math.random()); count[last]++; tries++; }
      draw();
      const hit = count[target], total = `これまで${tries}回のうち、当たりは${hit}回（${Math.round((hit / tries) * 100)}%）。`;
      this.$('.say').textContent = (n > 1 ? 'どの箱も出やすさは同じで、回数の差は偶然です。' : last === target ? '当たり！ でも、運がよかっただけです。' : 'はずれの箱が出ました。') + total;
    };
    this.$('.measure').addEventListener('click', () => run(1));
    this.$('.m100').addEventListener('click', () => run(100));
    draw();
  }

  private search() {
    this.innerHTML = `<p class="ask">①と②を順番に押して、当たりの振幅を育ててください。★が当たりです。</p><svg viewBox="0 0 640 290" role="img" aria-label="16個の箱それぞれの振幅"></svg>
      <div class="row"><button type="button" class="btn go mark">① 印をつける</button><button type="button" class="btn go mix">② 混ぜる</button><button type="button" class="btn measure">測る</button><button type="button" class="btn reset">はじめから</button></div><p class="say" aria-live="polite"></p>`;
    const Z = 170, K = 140, say = this.$('.say'), btn = (c: string) => this.$<HTMLButtonElement>(c);
    let s: State = uniform(N), target = 0, k = 0, half = false, busy = false, last = -1;
    const pct = () => Math.round(probs(s)[target] * 100);
    const draw = (v: State) => {
      this.$('svg').innerHTML = `<path d="M10 ${Z}H630" stroke="var(--sub)" stroke-width="1.5"/>${v.map((a, i) => { const h = Math.abs(a) * K; return `<rect x="${X(i)}" y="${a >= 0 ? Z - h : Z}" width="30" height="${h}" rx="3" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/>`; }).join('')}${star(target, 262)}${last >= 0 ? ring(last, Z + 4) : ''}`;
    };
    const sync = () => { btn('.mark').disabled = busy || half; btn('.mix').disabled = busy || !half; btn('.measure').disabled = busy || half; };
    const move = async (to: State, ms: number) => {
      busy = true; last = -1; sync();
      const from = s; s = to;
      if (!(await this.tween(ms, (t) => draw(from.map((a, i) => lerp(a, to[i], t)))))) return false;
      busy = false; sync(); return true;
    };
    const reset = () => { this.stop(); s = uniform(N); target = Math.floor(Math.random() * N); k = 0; half = busy = false; last = -1; draw(s); say.textContent = '振幅はどれも 0.25。いま測ると、当たる確率は6%です。'; sync(); };
    btn('.mark').addEventListener('click', async () => { half = true; if (await move(oracle(s, target), 600)) say.textContent = '当たりの振幅だけ、プラスとマイナスが逆になりました。棒の長さは同じなので、確率は変わりません。'; });
    btn('.mix').addEventListener('click', async () => {
      const before = probs(s)[target]; half = false; k++;
      if (!(await move(diffuse(s), 1100))) return;
      say.textContent = `${k}周で、当たりの振幅は ${s[target].toFixed(2).replace('-', '−')}、当たる確率は${pct()}%。${probs(s)[target] < before ? '下がってしまいました。' : k === 3 ? 'はずれの棒が、わずかにマイナスになっています。もう1周すると、どうなるでしょう？' : ''}`;
    });
    btn('.measure').addEventListener('click', () => { last = sample(probs(s), Math.random()); draw(s); say.textContent = `${last === target ? '当たりが出ました！' : 'はずれが出ました。'}（当たる確率は${pct()}%でした）`; });
    btn('.reset').addEventListener('click', reset);
    reset();
  }
});
