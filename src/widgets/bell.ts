import { Widget, define } from './base.ts';
define('hd-bell', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">2つの量子ビットを遠くに離してから、それぞれ測ります。</p><div class="row" style="margin-top:0"><button type="button" class="btn" data-e="0">べつべつに重ね合わせた2つ</button><button type="button" class="btn" data-e="1">もつれさせた2つ</button></div><svg viewBox="0 0 640 190" style="margin-top:1rem" role="img" aria-label="2つの場所で測った結果を並べた図"></svg><div class="row"><button type="button" class="btn go">20組はかる</button></div><p class="say" aria-live="polite"></p>`;
    let ent = true, res: number[][] = [];
    const say = this.$('.say');
    const draw = (show: number) => {
      const cell = (v: number, i: number, y: number) => `<rect x="${92 + i * 27}" y="${y}" width="24" height="36" rx="4" fill="${v ? 'var(--akane)' : 'var(--ai)'}"/><text x="${104 + i * 27}" y="${y + 24}" text-anchor="middle" font-size="15" style="fill:var(--on-ai)">${v}</text>`;
      const blank = (i: number, y: number) => `<rect x="${92 + i * 27}" y="${y}" width="24" height="36" rx="4" fill="var(--faint)"/>`;
      this.$('svg').innerHTML = `<g font-size="16"><text x="0" y="49">東京</text><text x="0" y="149">札幌</text></g>${Array.from({ length: 20 }, (_, i) => { const r = res[i]; const on = r && i < show; return on ? cell(r[0], i, 25) + cell(r[1], i, 125) + (r[0] === r[1] ? `<path d="M${104 + i * 27} 67V119" stroke="var(--moegi)" stroke-width="3"/>` : '') : blank(i, 25) + blank(i, 125); }).join('')}`;
      this.$$('[data-e]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.e === '1') === ent)));
    };
    this.$$('[data-e]').forEach((b) => b.addEventListener('click', () => { this.stop(); ent = b.dataset.e === '1'; res = []; say.textContent = ''; draw(0); }));
    this.$('.go').addEventListener('click', async () => {
      res = Array.from({ length: 20 }, () => { const a = +(Math.random() < 0.5); return [a, ent ? a : +(Math.random() < 0.5)]; });
      say.textContent = '';
      if (!(await this.tween(1400, (t) => draw(Math.ceil(t * 20))))) return;
      const same = res.filter((r) => r[0] === r[1]).length;
      say.textContent = `20組のうち${same}組が一致しました。${ent ? '片方ずつ見ると 0 と 1 がでたらめに出ているのに、組にすると必ずそろっています。' : '一致はおよそ半分。たまたまそろっただけです。'}`;
    });
    draw(0);
  }
});
