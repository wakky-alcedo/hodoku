import { Widget, arrow, clamp, define } from './base.ts';
const O = [60, 250], L = 190;
define('hd-qubit', class extends Widget {
  private a = 0.62; // 横軸 |0⟩ からの角度
  protected setup() {
    this.innerHTML = `<p class="ask">矢印の先をドラッグして向きを変え、「測る」を押してください。</p><div class="cols"><svg class="q" viewBox="0 0 300 300" role="img" aria-label="量子ビットの状態を表す矢印"></svg><div><svg class="b" viewBox="0 0 300 190" role="img" aria-label="0と1が出る確率と、実際に出た回数"></svg><p class="note" style="margin:0">青い棒：矢印から決まる確率　黄色い線：実際に出た割合</p></div></div>
      <label class="range"><span>矢印の角度</span><input type="range" min="0" max="90"><output></output></label><div class="row"><button type="button" class="btn go" data-n="1">1回測る</button><button type="button" class="btn" data-n="200">同じ矢印を200個用意して測る</button></div><p class="say" aria-live="polite"></p>`;
    const input = this.$<HTMLInputElement>('input'), q = this.$<SVGSVGElement>('.q'), say = this.$('.say');
    q.innerHTML = `<path d="M${O[0]} ${O[1]}H${O[0] + 216}M${O[0]} ${O[1]}V${O[1] - 225}" stroke="var(--line)" stroke-width="1.5"/><path d="M${O[0] + L} ${O[1]}A${L} ${L} 0 0 0 ${O[0]} ${O[1] - L}" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/><text x="${O[0] + 222}" y="${O[1] + 6}" font-size="18">0</text><text x="${O[0] - 5}" y="18" font-size="18">1</text><g class="p"></g><g class="hand draggable"><circle r="28" fill="transparent"/></g>`;
    let counts: number[] | null = null;
    const paint = () => {
      const c = Math.cos(this.a), s = Math.sin(this.a), x = O[0] + L * c, y = O[1] - L * s, p = [c * c, s * s];
      this.$('.p').innerHTML = `<path d="M${x} ${y}V${O[1]}M${x} ${y}H${O[0]}" stroke="var(--sub)" stroke-dasharray="3 4"/><path d="M${O[0]} ${O[1]}H${x}" stroke="var(--kihada)" stroke-width="5"/><path d="M${O[0]} ${O[1]}V${y}" stroke="var(--kihada)" stroke-width="5"/>${arrow(O[0], O[1], x, y, 'var(--ai)', 5)}<text x="${(O[0] + x) / 2}" y="${O[1] + 24}" text-anchor="middle" font-size="14">${c.toFixed(2)}</text><text x="${O[0] - 8}" y="${(O[1] + y) / 2 + 5}" text-anchor="end" font-size="14">${s.toFixed(2)}</text>`;
      this.$('.hand').setAttribute('transform', `translate(${x} ${y})`);
      const n = counts ? counts[0] + counts[1] : 0;
      this.$('.b').innerHTML = p.map((v, i) => { const y0 = 28 + i * 84; return `<text x="0" y="${y0 + 25}" font-size="18">${i}</text><rect x="26" y="${y0}" width="210" height="36" rx="4" fill="var(--faint)"/><rect x="26" y="${y0}" width="${210 * v}" height="36" rx="4" fill="var(--ai)"/>${counts ? `<path d="M${26 + (210 * counts[i]) / n} ${y0 - 7}v50" stroke="var(--kihada)" stroke-width="4"/>` : ''}<text x="244" y="${y0 + 24}" font-size="15">${Math.round(v * 100)}%</text>${counts && n > 1 ? `<text x="26" y="${y0 + 56}" font-size="13">${counts[i]}回</text>` : ''}`; }).join('');
      input.value = String(Math.round((this.a * 180) / Math.PI)); this.$('output').textContent = `${input.value}°`;
    };
    const set = (a: number) => { this.stop(); this.a = clamp(a, 0, Math.PI / 2); counts = null; say.textContent = ''; paint(); };
    input.addEventListener('input', () => set((+input.value * Math.PI) / 180));
    this.drag(this.$<SVGElement>('.hand'), q, (x, y) => set(Math.atan2(O[1] - y, x - O[0])));
    this.$$('[data-n]').forEach((b) => b.addEventListener('click', async () => {
      const n = +b.dataset.n!, p1 = Math.sin(this.a) ** 2, res = [0, 0];
      for (let i = 0; i < n; i++) res[Math.random() < p1 ? 1 : 0]++;
      counts = res;
      if (n > 1) { paint(); say.textContent = `0 が${res[0]}回、1 が${res[1]}回。1個ずつの結果は 0 か 1 だけですが、たくさん集めると矢印の向きがわかります。`; return; }
      const r = res[1], from = this.a, to = r * Math.PI / 2;
      say.innerHTML = `<b>${r}</b> が出ました。矢印は ${r} の軸に倒れ、もとの向きは失われました。もう一度測っても、同じ ${r} が出ます。`;
      counts = null;
      await this.tween(500, (t) => { this.a = from + (to - from) * t; paint(); });
    }));
    paint();
  }
});
