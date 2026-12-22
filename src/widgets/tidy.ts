import { Widget, define } from './base.ts';
import { litPath } from '../lib/moon.ts';
const names = [['三日月', 27], ['上弦の月', 90], ['十三夜の月', 146], ['満月', 180], ['立待月', 203], ['寝待月', 228], ['下弦の月', 270], ['有明の月', 312]] as const;
const order = [5, 2, 7, 0, 4, 6, 1, 3]; // 凡例の並び（わざと図の順と変える）
const pos = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return [230 + r * Math.cos(a), 180 - r * Math.sin(a)]; };
function figure(messy: boolean): string {
  const stars = messy ? Array.from({ length: 46 }, (_, i) => `<circle class="tw" style="animation-delay:${(i % 9) * 0.17}s" cx="${(i * 97) % 460}" cy="${(i * 61) % 360}" r="${1.5 + (i % 3)}" fill="var(--${['kihada', 'akane', 'moegi'][i % 3]})"/>`).join('') : '';
  const rocket = messy ? `<g transform="translate(228 58) rotate(35)"><path d="M0-22C10-12 10 6 7 16H-7C-10 6-10-12 0-22Z" fill="var(--akane)"/><circle cy="-4" r="4" fill="var(--card)"/><path class="tw" d="M-5 18L0 32L5 18Z" fill="var(--kihada)"/></g>` : '';
  const moons = names.map(([name, deg], i) => {
    const [x, y] = pos(deg, 112), [lx, ly] = pos(deg, 143), c = Math.cos((deg * Math.PI) / 180);
    const label = messy ? `<text x="${lx - c * 8}" y="${ly + 5}" text-anchor="middle" font-size="15">${'アイウエオカキク'[i]}</text>`
      : `<text x="${lx}" y="${ly + 5}" text-anchor="${c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'}" font-size="15">${name}</text>`;
    return `<g class="hit" data-i="${i}" tabindex="0" role="button" aria-label="${messy ? '記号 ' + 'アイウエオカキク'[i] : name}" style="cursor:pointer"><path d="M${x} ${y}L${lx} ${ly}" stroke="transparent" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="15" fill="var(--night)"/><path transform="translate(${x} ${y})" d="${litPath((deg * Math.PI) / 180, 15)}" fill="var(--moon)"/>${label}</g>`;
  }).join('');
  const legend = messy ? `<g font-size="12">${order.map((k, j) => `<text x="${14 + (j % 4) * 112}" y="${388 + Math.floor(j / 4) * 22}">${'アイウエオカキク'[k]}：${names[k][0]}</text>`).join('')}</g>` : '';
  return `<svg viewBox="0 0 460 ${messy ? 424 : 360}">${stars}<circle cx="230" cy="180" r="112" fill="none" stroke="var(--line)" stroke-width="1.5"/>${rocket}<circle cx="230" cy="180" r="24" fill="var(--ai)"/><text x="230" y="185" text-anchor="middle" font-size="13" style="fill:var(--on-ai)">地球</text>${moons}${legend}</svg>`;
}
define('hd-tidy', class extends Widget {
  protected setup() {
    this.innerHTML = `<style>@keyframes hdtw{50%{opacity:.15}}hd-tidy .tw{animation:hdtw 1.1s infinite}</style><p class="ask">時間をはかります。ボタンを押したら、指定された月をできるだけ早く図の中から選んでください。</p><div class="row"><button type="button" class="btn go">1枚目をはじめる</button></div><div class="fig" style="max-width:34rem;margin:1rem auto 0"></div><p class="say" aria-live="polite"></p>`;
    const go = this.$<HTMLButtonElement>('.go'), fig = this.$('.fig'), say = this.$('.say'), ask = this.$('.ask');
    const rounds = [{ messy: true, target: 4 }, { messy: false, target: 5 }], times: number[] = [];
    let round = 0;
    const start = () => {
      const { messy, target } = rounds[round];
      go.hidden = true; say.textContent = ''; ask.textContent = `「${names[target][0]}」はどれ？`;
      fig.innerHTML = figure(messy);
      const t0 = performance.now(); let misses = 0;
      const choose = (g: Element) => {
        if (+(g as SVGElement).dataset.i! !== target) { misses++; say.textContent = `それは「${names[+(g as SVGElement).dataset.i!][0]}」です。続けて探してください。`; return; }
        times[round] = (performance.now() - t0) / 1000;
        fig.style.pointerEvents = 'none';
        round++; go.hidden = false;
        if (round === 1) { say.textContent = `正解。${times[0].toFixed(1)}秒かかりました${misses ? `（まちがい${misses}回）` : ''}。`; go.textContent = '2枚目をはじめる'; }
        else {
          const [a, b] = times;
          say.innerHTML = `1枚目は <b>${a.toFixed(1)}秒</b>、2枚目は <b>${b.toFixed(1)}秒</b>。${b < a ? `1枚目は${(a / b).toFixed(1)}倍の時間がかかりました。増えたぶんは、内容ではなく「探すこと」に使われていました。` : '今回は差が出ませんでした。目の動きの多さは、くらべてみてどうでしたか。'}<br><span class="note">2枚目には慣れの効果も混ざります。正式な実験ではなく、体験用のくらべっこです。</span>`;
          round = 0; go.textContent = 'もう一度くらべる';
        }
      };
      fig.style.pointerEvents = '';
      fig.querySelectorAll('.hit').forEach((g) => { g.addEventListener('click', () => choose(g)); g.addEventListener('keydown', (e) => { if (['Enter', ' '].includes((e as KeyboardEvent).key)) { e.preventDefault(); choose(g); } }); });
    };
    go.addEventListener('click', start);
  }
});
