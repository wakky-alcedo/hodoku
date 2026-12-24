import { Widget, define } from './base.ts';
import { changes, fromFloor, record } from '../lib/tumble.ts';
import { BODY } from './righting.ts';
const X = 150, W = 510, SPAN = 2.4, H = 74, TOP = 10;
const ROWS = [
  { name: '強く押す', rec: record(6, 0, SPAN), want: 1 },
  { name: 'ふつうに押す', rec: record(3, 0, SPAN), want: 1 },
  { name: '風で揺れる', rec: record(0, 1.5, 4 + SPAN).filter((s) => s.t >= 4).map((s) => ({ ...s, t: s.t - 4 })), want: 0 },
];
/** 3つの場面の揺れの強さに、同じ判定のルールを当てはめる */
define('hd-two-hits', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">押されたときだけ1回ずつ色が変わり、風では変わらないルールを作ってください。</p>
      <svg viewBox="0 0 680 330" role="img" aria-label="3つの場面での揺れの強さの移り変わりと、色が変わった瞬間"></svg>
      <label class="range"><span>色を変える強さ</span><input class="th" type="range" min="0.2" max="10" step="0.2" value="2"><output></output></label>
      <label class="range"><span>無視する傾き</span><input class="ig" type="range" min="0" max="90" step="5" value="0"><output></output></label>
      <p class="say" aria-live="polite"></p><ul class="tasks" style="list-style:none;padding:0;margin:.5rem 0 0"></ul>`;
    const [th, ig] = this.$$<HTMLInputElement>('input'), [o1, o2] = this.$$('output'), done = new Set<number>(), tried = new Set<string>();
    const pose = (x: number, y: number, tilt: number, fill: string) => `<g transform="translate(${x} ${y}) rotate(${(tilt * 180) / Math.PI}) scale(.16)"><path d="${BODY}" fill="${fill}" stroke="var(--ink)" stroke-width="9"/></g>`;
    const draw = () => {
      const t = +th.value, g = +ig.value, px = (s: number) => X + (W * s) / SPAN;
      let good = 0; const counts: number[] = [];
      this.$('svg').innerHTML = ROWS.map((r, i) => {
        const y0 = TOP + H + i * 100, py = (v: number) => y0 - (H * Math.min(v, 10)) / 10, hits = changes(r.rec, t, g), ok = hits.length === r.want;
        if (ok) good++; counts.push(hits.length);
        // 傾きの条件で無視している時間を塗る
        let bands = '', from = -1;
        r.rec.forEach((s, k) => { const inside = g > 0 && fromFloor(s.tilt) <= g; if (inside && from < 0) from = s.t; if (from >= 0 && (!inside || k === r.rec.length - 1)) { bands += `<rect x="${px(from)}" y="${y0 - H}" width="${px(s.t) - px(from)}" height="${H}" fill="var(--line)"/>`; from = -1; } });
        return `${bands}<text x="0" y="${y0 - 44}" font-size="15" font-weight="700">${r.name}</text><text x="0" y="${y0 - 20}" font-size="14" fill="${ok ? 'var(--moegi-text)' : 'var(--akane-text)'}">${ok ? '✓ ' : ''}${hits.length}回変わる</text>
          <path d="M${X} ${y0}H${X + W}" stroke="var(--line)" stroke-width="1.5"/>
          <path d="M${r.rec.filter((_, k) => k % 5 === 0).map((s) => `${px(s.t).toFixed(1)} ${py(s.shake).toFixed(1)}`).join('L')}" fill="none" stroke="var(--ai)" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M${X} ${py(t)}H${X + W}" stroke="var(--akane)" stroke-width="1.5" stroke-dasharray="6 4"/>
          ${hits.map((s) => `<path d="M${px(s.t)} ${y0 - H}V${y0}" stroke="var(--kihada)" stroke-width="3"/>${pose(px(s.t) + 34, y0 - 30, s.tilt, 'var(--kihada)')}`).join('')}`;
      }).join('') + `<text x="${X}" y="312" font-size="14">0秒</text><text x="${X + W}" y="312" text-anchor="end" font-size="14">${SPAN}秒</text>`;
      o1.textContent = t.toFixed(1); o2.textContent = g ? `床から${g}°まで` : '使わない';
      const all = good === 3, say = this.$('.say');
      if (!g) tried.add(th.value);
      if (!g && counts[0] === 1) done.add(0);
      if (all) done.add(1);
      if (g >= 80 && counts[0] + counts[1] === 0) done.add(2);
      say.textContent = all ? '3つともうまくいきました。床の近くまで倒れているあいだ（灰色）の衝撃は、強くても無視しています。'
        : g >= 80 && !counts[0] ? '無視する範囲が広すぎます。立っているときに押されても、反応しなくなりました。'
        : counts[0] > 1 ? '「強く押す」で2回変わりました。2回目は、倒れて床にぶつかった衝撃です。'
        : counts[2] ? '風でも変わってしまいます。' : counts[1] === 0 ? '「ふつうに押す」に気づけません。' : '';
      if (!all && !g && tried.size > 12) say.textContent += ' 強さだけでは、3つを同時に満たせないようです。もう1つのつまみも使ってみてください。';
      this.$('.tasks').innerHTML = ['強さだけを使い、「強く押す」で変わる回数を1回にする', '3つの場面をすべて✓にする', '無視する傾きを広げすぎると何が起きるか、見つける'].map((q, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${q}</li>`).join('');
    };
    th.addEventListener('input', draw); ig.addEventListener('input', draw); draw();
  }
});
