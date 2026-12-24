import { Widget, define } from './base.ts';
import { apparentHz } from '../lib/strobe.ts';
const WAVE = 100, SPAN = 0.1, X = 24, W = 640, A = 46;
/** 水面の1点の上下（灰）を、光った瞬間（黄）だけで見る。0.1秒間を引きのばした図 */
define('hd-strobe', class extends Widget {
  protected setup() {
    const tasks = [
      { q: '止まって見えるようにする', ok: (f: number) => f === WAVE },
      { q: '0.1秒に1往復だけ、ゆっくり動いて見えるようにする（2か所あります）', ok: (f: number) => Math.abs(apparentHz(f, WAVE)) === 10 && f >= 90 },
      { q: '100Hz以外で、止まって見えるところをさがす', ok: (f: number) => f !== WAVE && apparentHz(f, WAVE) === 0 },
    ];
    this.innerHTML = `<p class="ask">波は1秒に100回。光を1秒に何回当てると、どう見える？</p>
      <svg viewBox="0 0 680 330" role="img" aria-label="上は水面の本当の動き、下は光った瞬間をつないだ見かけの動き"></svg>
      <label class="range"><span>光る回数</span><input type="range" min="40" max="120" step="1" value="84"><output></output></label>
      <p class="say" aria-live="polite"></p><ul class="tasks" style="list-style:none;padding:0;margin:.5rem 0 0"></ul>`;
    const input = this.$<HTMLInputElement>('input'), done = new Set<number>();
    const path = (hz: number, y0: number) => 'M' + Array.from({ length: 401 }, (_, i) => `${(X + (W * i) / 400).toFixed(1)} ${(y0 - A * Math.cos(2 * Math.PI * hz * SPAN * (i / 400) - 0.7)).toFixed(1)}`).join('L');
    const draw = () => {
      const f = +input.value, d = apparentHz(f, WAVE), y1 = 88, y2 = 244;
      const dots = Array.from({ length: Math.floor(f * SPAN + 1e-9) + 1 }, (_, k) => ({ x: X + (W * k) / f / SPAN, h: A * Math.cos((2 * Math.PI * WAVE * k) / f - 0.7) }));
      this.$('svg').innerHTML = `<text x="${X}" y="24" font-size="14">水面の本当の動き</text><path d="${path(WAVE, y1)}" fill="none" stroke="var(--sub)" stroke-width="2"/>
        <text x="${X}" y="180" font-size="14">目に残る動き</text><path d="${path(d, y2)}" fill="none" stroke="var(--ai)" stroke-width="4"/>
        ${dots.map((p) => `<path d="M${p.x} ${y1 - p.h}V${y2 - p.h}" stroke="var(--kihada)" stroke-width="1" opacity=".45"/><circle cx="${p.x}" cy="${y1 - p.h}" r="6" fill="var(--kihada)"/><circle cx="${p.x}" cy="${y2 - p.h}" r="6" fill="var(--kihada)"/>`).join('')}
        <text x="${X}" y="320" font-size="14">0秒</text><text x="${X + W}" y="320" text-anchor="end" font-size="14">0.1秒</text>`;
      this.$('output').textContent = `${f} Hz`;
      const n = Math.abs(d);
      this.$('.say').textContent = d === 0 ? (f === WAVE ? '光るたびに、水面はちょうど同じ高さに戻っています。だから止まって見えます。' : `光は波の${WAVE / f}回に1回。それでも光るたびに同じ高さなので、やはり止まって見えます。`)
        : n > f / 4 ? `点と点の間が大きく飛んでいます。計算上は1秒に${n}往復ですが、なめらかな1つの動きには見えにくくなります。`
        : `光るたびに、少しずつちがう高さを見ています。つなぐと、1秒に${n}往復の動きに見えます。本当の動きの${(WAVE / n).toFixed(1).replace('.0', '')}分の1の速さです。`;
      tasks.forEach((t, i) => { if (t.ok(f)) done.add(i); });
      this.$('.tasks').innerHTML = tasks.map((t, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${t.q}</li>`).join('');
    };
    input.addEventListener('input', draw); draw();
  }
});
