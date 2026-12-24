import { Widget, define } from './base.ts';
const COLORS = ['var(--akane)', 'var(--moegi)', 'var(--ai)', ''], NAMES = ['赤', '緑', '青', '消す'];
const N = 6, PRESETS: [string, number[]][] = [['1色で光らせつづける', [2, 2, 2, 2, 2, 2]], ['色を3つに分ける', [0, 0, 1, 1, 2, 2]], ['短い粒にする', [3, 3, 2, 3, 3, 3]]];
/** 光の1周期を6つに分け、区間ごとの色を選ぶと、落ちる水滴の残像がどう見えるか */
define('hd-drops', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">光の1周期を6つに分けました。区間を押して色を変えると、水滴の見え方はどうなる？</p>
      <svg viewBox="0 0 680 330" role="img" aria-label="左は光の1周期を6つに分けた帯、右は落ちる水滴の見え方"></svg>
      <div class="row">${PRESETS.map(([t]) => `<button type="button" class="btn">${t}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
    const svg = this.$('svg'), say = this.$('.say'); let s = [...PRESETS[1][1]];
    const draw = (focus = -1) => {
      const gap = 100, h = gap / N;
      svg.innerHTML = `<text x="0" y="22" font-size="15" font-weight="700">光の1周期（時間）</text><text x="400" y="22" font-size="15" font-weight="700">水滴の見え方（場所）</text>
        ${s.map((c, i) => `<g class="z" role="button" tabindex="0" aria-label="区間${i + 1}：${NAMES[c]}" style="cursor:pointer"><rect x="0" y="${40 + i * 46}" width="230" height="40" rx="6" fill="${COLORS[c] || 'var(--card)'}" stroke="var(--line)" stroke-width="2"/><text x="250" y="${67 + i * 46}" font-size="15">${i + 1}　${NAMES[c]}</text></g>`).join('')}
        ${[0, 1, 2].map((d) => s.map((c, i) => (c === 3 ? '' : `<rect x="470" y="${30 + d * gap + i * h}" width="22" height="${h + 0.5}" fill="${COLORS[c]}"/>`)).join('') + `<path d="M440 ${30 + d * gap}H522" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>`).join('')}
        <text x="535" y="78" font-size="14">点線の間が</text><text x="535" y="104" font-size="14">1周期分</text>`;
      this.$$<SVGElement>('.z').forEach((z, i) => {
        const go = () => { s[i] = (s[i] + 1) % 4; draw(i); };
        z.addEventListener('click', go); z.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      if (focus >= 0) this.$$<SVGElement>('.z')[focus].focus({ preventScroll: true });
      const on = s.filter((c) => c < 3), kinds = new Set(on).size;
      say.textContent = !on.length ? 'ずっと消えているので、水滴は見えません。' : `1つの水滴が${kinds}色に見えます。光っているのは6区間のうち${on.length}つなので、残像の長さは、光らせつづけたときの${on.length === N ? '長さそのまま' : `6分の${on.length}`}です。`;
    };
    this.$$('.row .btn').forEach((b, i) => b.addEventListener('click', () => { s = [...PRESETS[i][1]]; draw(); }));
    draw();
  }
});
