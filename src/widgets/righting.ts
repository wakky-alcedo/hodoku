import { Widget, define, reduced } from './base.ts';
import { MAX_TILT, massHeight, step, type State } from '../lib/tumble.ts';
const R = 72, FLOOR = 290, CX = 340;
/** 底の円の中心を原点にした形。円の弧が終わる70°から先は、まっすぐな胴が続く */
const s70 = Math.sin(MAX_TILT) * R, c70 = Math.cos(MAX_TILT) * R, sx = s70 + 27, sy = c70 - 75;
export const BODY = `M${-s70} ${c70}A${R} ${R} 0 0 0 ${s70} ${c70}L${sx} ${sy}C${sx + 16} ${sy - 44} 52 -158 0 -158C-52 -158 ${-sx - 16} ${sy - 44} ${-sx} ${sy}Z`;
define('hd-righting', class extends Widget {
  protected setup() {
    const tasks = ['傾けて手を離し、起き上がらせる', '倒れたまま、戻らないようにする', 'どこで離しても、そのまま止まるようにする'];
    this.innerHTML = `<p class="ask">胴をつかんで傾け、手を離してみてください。重心の高さで、どう変わる？</p>
      <svg viewBox="0 0 680 330" role="img" aria-label="底の丸い照明を横から見た図。丸印が重心"></svg>
      <label class="range"><span>重心の高さ</span><input type="range" min="0.3" max="1.4" step="0.05" value="1.2"><output></output></label>
      <div class="row"><button type="button" class="btn go">右へ傾けて離す</button></div>
      <p class="say" aria-live="polite"></p><ul class="tasks" style="list-style:none;padding:0;margin:.5rem 0 0"></ul>`;
    const svg = this.$<SVGSVGElement>('svg'), input = this.$<HTMLInputElement>('input'), say = this.$('.say'), done = new Set<number>();
    svg.innerHTML = `<path d="M40 ${FLOOR}H640" stroke="var(--line)" stroke-width="2"/><g class="b draggable"><path d="${BODY}" fill="var(--ai-soft)" stroke="var(--ai)" stroke-width="3"/><path d="M0 ${R}V-158" stroke="var(--ai)" stroke-width="1" stroke-dasharray="4 6"/><circle r="4" fill="var(--sub)"/></g><g class="f" pointer-events="none"></g>`;
    let s: State = { tilt: 0, speed: 0 }, held = false, moving = false, from = 0, wait = 0;
    const h = () => +input.value;
    const paint = () => {
      const x = CX + R * s.tilt, y = FLOOR - R, gx = x - Math.sin(s.tilt) * R * (1 - h()), gy = FLOOR - R * massHeight(s.tilt, h());
      this.$('.b').setAttribute('transform', `translate(${x} ${y}) rotate(${(s.tilt * 180) / Math.PI})`);
      this.$('.f').innerHTML = `<path d="M${x} ${FLOOR}V${y}" stroke="var(--sub)" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M${x - 7} ${FLOOR + 14}l7-12l7 12z" fill="var(--sub)"/><path d="M${gx} ${gy}V${FLOOR}" stroke="var(--akane)" stroke-width="2"/><circle cx="${gx}" cy="${gy}" r="9" fill="var(--akane)" stroke="var(--paper)" stroke-width="2"/><text x="${gx + (gx < x ? -16 : 16)}" y="${gy + 5}" text-anchor="${gx < x ? 'end' : 'start'}" font-size="15">重心</text><text x="${x}" y="${FLOOR + 32}" text-anchor="middle" font-size="14">支える点</text>`;
    };
    const list = () => { this.$('.tasks').innerHTML = tasks.map((q, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${q}</li>`).join(''); };
    const settle = () => {
      if (Math.abs(from) < 0.15) return;
      const kind = h() < 0.99 ? 0 : h() > 1.01 ? 1 : 2;
      done.add(kind); list();
      say.textContent = ['傾けると重心は上がります。下がろうとする向きは、起きる向きです。', '傾けるほど重心が下がります。だから、倒れるほうへ進んで戻りません。', '傾けても重心の高さが変わりません。戻す力も、倒す力もはたらきません。'][kind];
    };
    const release = () => {
      from = s.tilt; wait = 0; s = { tilt: s.tilt, speed: 0 }; moving = true; say.textContent = '';
      if (reduced()) { for (let k = 0; k < 5000; k++) s = step(s, h(), 0.002); moving = false; paint(); settle(); }
    };
    const label = () => { this.$('output').textContent = h() < 0.99 ? `丸みの中心より下` : h() > 1.01 ? '丸みの中心より上' : '丸みの中心と同じ'; };
    input.addEventListener('input', () => { s = { tilt: 0, speed: 0 }; moving = false; say.textContent = ''; label(); paint(); });
    this.drag(this.$<SVGElement>('.b'), svg, (x, y) => { held = true; moving = false; s = { tilt: Math.max(-MAX_TILT, Math.min(MAX_TILT, Math.atan2(x - CX, Math.max(1, FLOOR - R - y + 40)))), speed: 0 }; paint(); });
    for (const e of ['pointerup', 'pointercancel']) this.$('.b').addEventListener(e, () => { if (held) { held = false; release(); } });
    this.$('.go').addEventListener('click', () => { s = { tilt: 0.9, speed: 0 }; paint(); release(); });
    this.loop((dt) => {
      if (!moving) return;
      for (let k = 0; k < 8; k++) s = step(s, h(), Math.min(dt, 0.05) / 8);
      paint(); wait += dt;
      // 直立を通りこした、倒れきった、または動かないとわかったところで説明を出す
      if (from && (s.tilt * from < 0 || Math.abs(s.tilt) === MAX_TILT || (Math.abs(h() - 1) < 0.01 && wait > 0.8))) { settle(); from = 0; }
      if (!from && Math.abs(s.speed) < 0.01 && Math.abs(s.tilt) < 0.01) moving = false;
    });
    label(); list(); paint();
  }
});
