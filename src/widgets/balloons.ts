import { Widget, define } from './base.ts';
const P = [[90, 100], [215, 70], [340, 105], [465, 70], [590, 100]], COLORS = ['var(--ai)', 'var(--akane)', 'var(--moegi)', 'var(--kihada)'];
/** 風船を1つ弾くと指示装置へ届き、強ければ全部の風船の色が変わる */
define('hd-balloons', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">風船を1つ弾くと、色が変わるのはどの風船？</p><svg viewBox="0 0 680 320"></svg>
      <label class="range"><span>弾く強さ</span><input type="range" min="1" max="10" value="7"><output>7</output></label>
      <p class="say" aria-live="polite">強さを決めて、風船を押してください。色を変える強さの境目は、5にしてあります。</p>`;
    const input = this.$<HTMLInputElement>('input'), say = this.$('.say'); let color = 0;
    this.$('svg').innerHTML = `<g class="lines"></g><g class="box"><rect x="245" y="245" width="190" height="56" rx="8" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="340" y="280" text-anchor="middle" font-size="15">色の指示装置</text></g>
      ${P.map(([x, y], i) => `<g class="b" role="button" tabindex="0" aria-label="風船${i + 1}を弾く" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="42" ry="50" fill="${COLORS[0]}"/><path d="M${x} ${y + 50}l-7 11h14z" fill="${COLORS[0]}"/><circle cx="${x - 14}" cy="${y - 18}" r="7" fill="var(--paper)" opacity=".6"/></g>`).join('')}<g class="dots"></g>`;
    const lines = this.$('.lines'), dots = this.$('.dots'), bs = this.$$<SVGElement>('.b');
    input.addEventListener('input', () => { this.$('output').textContent = input.value; });
    const fly = (list: number[], up: boolean) => {
      lines.innerHTML = list.map((i) => `<path d="M${P[i][0]} ${P[i][1] + 60}L340 245" stroke="var(--line)" stroke-width="2"/>`).join('');
      return this.tween(650, (t) => { const k = up ? 1 - t : t; dots.innerHTML = t >= 1 ? '' : list.map((i) => `<circle cx="${P[i][0] + (340 - P[i][0]) * k}" cy="${P[i][1] + 60 + (185 - P[i][1]) * k}" r="8" fill="var(--kihada)"/>`).join(''); });
    };
    const hit = async (i: number) => {
      const v = +input.value; say.textContent = `風船${i + 1}が、動きの強さ ${v} を指示装置へ送ります。`;
      if (!(await fly([i], false))) return;
      if (v < 5) { say.textContent = `強さ ${v} は境目の5より小さいので、指示装置は色を変えません。`; return; }
      say.textContent = `強さ ${v} は境目の5以上です。指示装置が、全部の風船へ次の色を送ります。`;
      if (!(await fly(P.map((_, k) => k), true))) return;
      color = (color + 1) % COLORS.length; bs.forEach((b) => b.querySelectorAll('ellipse,path').forEach((e) => e.setAttribute('fill', COLORS[color])));
      say.textContent = `弾いたのは風船${i + 1}だけですが、5つ全部の色が変わりました。色を決めたのは風船ではなく、外の指示装置です。`;
    };
    bs.forEach((b, i) => { b.addEventListener('click', () => void hit(i)); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void hit(i); } }); });
  }
});
