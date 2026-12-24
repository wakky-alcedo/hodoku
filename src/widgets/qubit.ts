import { Widget, define, lerp } from './base.ts';
const num = (a: number) => a.toFixed(2).replace('-', '−');
/** 量子ビット1個の2つの振幅を上下の棒で見せる。1 の振幅を動かすと、2乗の合計が1になるように 0 の振幅が決まる */
define('hd-qubit', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">1 の振幅を 0.6 にして、確率を見てください。次に −0.6 にすると、確率はどう変わる？</p><div class="cols"><div><svg class="q" viewBox="0 0 300 236" role="img" aria-label="0と1の振幅。上がプラス、下がマイナス"></svg><p class="note" style="margin:0">振幅（上がプラス、下がマイナス）</p></div><div><svg class="b" viewBox="0 0 300 190" role="img" aria-label="0と1が出る確率と、実際に出た割合"></svg><p class="note" style="margin:0">確率（振幅の2乗）　黄色い線：実際に出た割合</p></div></div>
      <label class="range"><span>1 の振幅</span><input type="range" min="-1" max="1" step="0.1"><output></output></label><div class="row"><button type="button" class="btn go" data-n="1">1回測る</button><button type="button" class="btn" data-n="100">同じ振幅の100個を測る</button></div><p class="say" aria-live="polite"></p>`;
    const input = this.$<HTMLInputElement>('input'), say = this.$('.say');
    let one = 0.3, counts: number[] | null = null;
    const paint = () => {
      const amp = [Math.sqrt(Math.max(0, 1 - one * one)), one], Z = 116, K = 84;
      this.$('.q').innerHTML = `<path d="M20 ${Z}H280" stroke="var(--sub)" stroke-width="1.5"/>${amp.map((a, i) => { const x = 90 + i * 120, h = Math.abs(a) * K; return `<rect x="${x - 30}" y="${a >= 0 ? Z - h : Z}" width="60" height="${h}" rx="4" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/><text x="${x}" y="${a >= 0 ? Z - h - 8 : Z + h + 20}" text-anchor="middle" font-size="16" font-weight="700">${num(a)}</text><text x="${x + 40}" y="${a >= 0 ? Z + 20 : Z - 8}" text-anchor="middle" font-size="18">${i}</text>`; }).join('')}`;
      const n = counts ? counts[0] + counts[1] : 0;
      this.$('.b').innerHTML = amp.map((a, i) => { const y = 28 + i * 84, v = a * a; return `<text x="0" y="${y + 25}" font-size="18">${i}</text><rect x="26" y="${y}" width="210" height="36" rx="4" fill="var(--faint)"/><rect x="26" y="${y}" width="${210 * v}" height="36" rx="4" fill="var(--ai)"/>${counts ? `<path d="M${26 + (210 * counts[i]) / n} ${y - 7}v50" stroke="var(--kihada)" stroke-width="4"/><text x="26" y="${y + 56}" font-size="13">${counts[i]}回</text>` : ''}<text x="244" y="${y + 24}" font-size="15">${Math.round(v * 100)}%</text>`; }).join('');
      input.value = String(one); this.$('output').textContent = num(one);
    };
    input.addEventListener('input', () => { this.stop(); one = +input.value; counts = null; say.textContent = ''; paint(); });
    this.$$('[data-n]').forEach((b) => b.addEventListener('click', async () => {
      const n = +b.dataset.n!, res = [0, 0];
      this.stop();
      for (let i = 0; i < n; i++) res[Math.random() < one * one ? 1 : 0]++;
      if (n > 1) { counts = res; paint(); say.textContent = `0 が${res[0]}回、1 が${res[1]}回。たくさん集めると、2乗で計算した確率に近づきます。`; return; }
      const from = one, to = res[1];
      counts = null; say.textContent = `${to} が出ました。測ると、出たほうだけが残り、もとの振幅は消えます。`;
      await this.tween(500, (t) => { one = lerp(from, to, t); paint(); });
    }));
    paint();
  }
});
