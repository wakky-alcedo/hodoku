import { Widget, define, reduced } from './base.ts';
import { within } from '../lib/patent-demos.ts';
const P: [number, number][] = [[90, 90], [180, 170], [80, 230], [320, 90], [400, 190], [560, 100], [610, 230]];
const PERIOD = [2.4, 3.1, 2.8, 3.5, 2.6, 3.3, 2.9], COLORS = ['var(--ai)', 'var(--akane)', 'var(--moegi)'];
/** 1つの照明を押すと、初期の光り方に戻り、近くの照明とリズムがそろう */
define('hd-neighbors', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">照明を1つ押すと、どの照明のリズムがそろう？</p>
      <svg viewBox="0 0 680 310"></svg>
      <label class="range"><span>そろえる範囲</span><input type="range" min="60" max="560" step="20" value="200"><output></output></label>
      <p class="say" aria-live="polite">どれかの照明を押してください。それぞれ別のリズムで、ゆっくり明るくなったり暗くなったりします。</p>`;
    const svg = this.$('svg'), input = this.$<HTMLInputElement>('input'), say = this.$('.say');
    const st = P.map((_, i) => ({ period: PERIOD[i], start: 0, color: 'var(--kihada)' }));
    let t = 0, on = false, turn = 0, picked = -1;
    svg.innerHTML = `<circle class="area" r="0" fill="var(--ai-soft)"/>${P.map(([x, y], i) => `<g class="lamp" role="button" tabindex="0" aria-label="照明${i + 1}を押す" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="28" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><circle class="c" cx="${x}" cy="${y}" r="20"/><text x="${x}" y="${y + 50}" text-anchor="middle" font-size="14">${i + 1}</text></g>`).join('')}`;
    const lamps = this.$$<SVGElement>('.lamp'), area = this.$('.area');
    const paint = () => {
      this.$('output').textContent = (+input.value / 100).toFixed(1) + ' m';
      if (picked >= 0) { area.setAttribute('cx', String(P[picked][0])); area.setAttribute('cy', String(P[picked][1])); area.setAttribute('r', input.value); }
      lamps.forEach((l, i) => { const s = st[i], v = on && !reduced() ? 0.5 + 0.5 * Math.cos(((t - s.start) / s.period) * 2 * Math.PI) : 0.8, c = l.querySelector('.c')!; c.setAttribute('fill', s.color); c.setAttribute('opacity', String(0.15 + 0.85 * v)); });
    };
    const press = (i: number) => {
      on = true; picked = i; const near = within(P, i, +input.value), color = COLORS[turn++ % COLORS.length];
      near.forEach((k) => Object.assign(st[k], { period: 2.5, start: t, color })); paint();
      say.textContent = `照明${i + 1}は、動かされたので最初の光り方に戻り、管理装置へ知らせます。管理装置は位置を見て目標を送り直し、${near.length > 1 ? `範囲の中の${near.length}個が同じリズムになりました` : '範囲の中にほかの照明が無いので、この照明だけが変わりました'}。`;
    };
    lamps.forEach((l, i) => { l.addEventListener('click', () => press(i)); l.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(i); } }); });
    input.addEventListener('input', paint);
    this.loop((dt) => { if (on) { t += dt; paint(); } });
    paint();
  }
});
