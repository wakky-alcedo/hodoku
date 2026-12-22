import { Widget, define, lerp } from './base.ts';
import { diffuse, mean, oracle, probs, sample, uniform, type State } from '../lib/quantum.ts';
/** 振幅の棒グラフ。naive は「全部同時に計算して測るだけ」、通常はグローバーの探索 */
define('hd-grover', class extends Widget {
  protected setup() {
    const naive = this.dataset.mode === 'naive', N = 16;
    this.innerHTML = `<p class="ask">${naive ? '16個の箱のうち、当たりは1つ。重ね合わせで「全部の箱を同時に」調べてから測ります。' : '測るまえに、当たりの矢印を育てます。2つの操作を順番に押してください。'}</p><svg viewBox="0 0 640 ${naive ? 200 : 290}" role="img" aria-label="16個の箱それぞれの振幅"></svg>
      <div class="row">${naive ? '<button type="button" class="btn go measure">測る</button><button type="button" class="btn m100">100回くり返す</button>' : '<button type="button" class="btn go mark">① 当たりに印をつける</button><button type="button" class="btn go flip">② 平均で折り返す</button><button type="button" class="btn measure">測る</button><button type="button" class="btn reset">はじめから</button>'}</div><p class="say" aria-live="polite"></p>`;
    const svg = this.$('svg'), say = this.$('.say'), Z = naive ? 150 : 170, K = 140;
    let s: State = uniform(N), target = 0, k = 0, half = false, busy = false, last = -1, tries = 0, hits = 0;
    const p = () => probs(s)[target];
    const draw = (v: State, line?: number) => {
      svg.innerHTML = `<path d="M10 ${Z}H630" stroke="var(--sub)" stroke-width="1.5"/>${v.map((a, i) => { const x = 14 + i * 38.6, h = Math.abs(a) * K, hot = i === target; return `<rect x="${x}" y="${a >= 0 ? Z - h : Z}" width="30" height="${h}" rx="3" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/>${hot ? `<path d="M${x + 15} ${naive ? 178 : 262}l3.5 7 7.7 1-5.6 5.4 1.4 7.6-7-3.7-7 3.7 1.4-7.6-5.6-5.4 7.7-1z" fill="var(--kihada)"/>` : ''}${i === last ? `<rect x="${x - 3}" y="8" width="36" height="${Z + 2}" rx="6" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` : ''}`; }).join('')}
        ${line === undefined ? '' : `<path d="M10 ${Z - line * K}H630" stroke="var(--kihada)" stroke-width="2.5" stroke-dasharray="7 5"/><text x="628" y="${Z - line * K - 7}" text-anchor="end" font-size="13">平均</text>`}`;
    };
    const btn = (c: string) => this.$<HTMLButtonElement>(c);
    const sync = () => { if (naive) return; btn('.mark').disabled = busy || half; btn('.flip').disabled = busy || !half; btn('.measure').disabled = busy || half; };
    const move = async (to: State, ms: number, line?: number) => { busy = true; sync(); const from = s; await this.tween(ms, (t) => draw(from.map((a, i) => lerp(a, to[i], t)), line)); s = to; busy = false; sync(); };
    const reset = () => { s = uniform(N); target = Math.floor(Math.random() * N); k = 0; half = false; last = -1; draw(s); say.textContent = naive ? '' : `いま測ると、当たる確率は ${Math.round(p() * 100)}%。★が当たりです（本物の計算では、どれが当たりかは測るまで見えません）。`; sync(); };
    if (naive) {
      const once = () => { const r = sample(probs(s), Math.random()); last = r; tries++; if (r === target) hits++; };
      const report = (t: string) => { draw(s); say.textContent = `${t} ここまで${tries}回のうち当たりは${hits}回（${Math.round((hits / tries) * 100)}%）。`; };
      btn('.measure').addEventListener('click', () => { once(); report(last === target ? '当たり！ でも、運がよかっただけです。' : 'はずれ。測ると、箱が1つでたらめに選ばれます。'); });
      btn('.m100').addEventListener('click', () => { for (let i = 0; i < 100; i++) once(); report('でたらめに箱を選ぶのと同じ、16分の1（約6%）に近づきます。'); });
    } else {
      btn('.mark').addEventListener('click', async () => { half = true; last = -1; await move(oracle(s, target), 600); say.textContent = '当たりの矢印だけ、向きが逆になりました。長さは同じなので、いま測っても当たる確率は変わりません。'; });
      btn('.flip').addEventListener('click', async () => {
        const m = mean(s), before = probs(s)[target]; draw(s, m); await move(diffuse(s), 1100, m); half = false; k++; sync();
        const now = p(); draw(s);
        say.textContent = `${k}周目が終わって、当たる確率は ${Math.round(now * 100)}%。${now < before ? '下がりました。やりすぎです。矢印は育ちつづけるのではなく、回りつづけるからです。' : k === 3 ? 'ここが頂点です。もう1周すると、どうなると思いますか？' : ''}`;
      });
      btn('.measure').addEventListener('click', () => { last = sample(probs(s), Math.random()); draw(s); say.textContent = `${last === target ? '当たりが出ました！' : 'はずれが出ました。'}（当たる確率は ${Math.round(p() * 100)}% でした）`; });
      btn('.reset').addEventListener('click', () => { this.stop(); busy = false; reset(); });
    }
    reset();
  }
});
