import { Widget, define, reduced } from './base.ts';
import { colorAt, colorDwell, colorSegments } from '../lib/strobe.ts';
const LIGHT = 100, SPAN = 4, X = 20, W = 640, SPOT = 340, WL = 214;
const COLORS = [['赤', 'var(--akane)'], ['緑', 'var(--moegi)'], ['青', 'var(--ai)']] as const;
/** 色が順に変わる光で波を照らす。色ごとに波の「写真」が重なり、ずれの分だけ動いていく */
define('hd-wave-color', class extends Widget {
  protected setup() {
    const tasks = [
      { q: '公報の例（100.3Hz、3色）にして、1つの色が何秒続くかを読む', ok: (v: number, n: number) => v === 100.3 && n === 3 },
      { q: '色の順番を、公報の例と逆にする', ok: (v: number, n: number) => v < LIGHT && n === 3 },
      { q: '色が1秒ちょうどで変わるようにする（色の数も変えられます）', ok: (v: number, n: number) => Math.abs(colorDwell(LIGHT, v, n) - 1) < 1e-6 },
    ];
    this.innerHTML = `<p class="ask">光は1秒に100周。波の揺れを少しだけずらすと、色はどうなる？</p>
      <svg viewBox="0 0 680 330" role="img" aria-label="上は色ごとに照らされた波の形、下は1点を見続けたときの色の移り変わり"></svg>
      <label class="range"><span>波の揺れ</span><input type="range" min="99.2" max="100.8" step="0.05" value="100"><output></output></label>
      <div class="row"><button type="button" class="btn play"></button><span role="group" aria-label="光の色の数" class="row" style="margin:0"><button type="button" class="btn" data-n="2">2色</button><button type="button" class="btn" data-n="3">3色</button></span></div>
      <p class="say" aria-live="polite"></p><ul class="tasks" style="list-style:none;padding:0;margin:.5rem 0 0"></ul>`;
    const input = this.$<HTMLInputElement>('input'), play = this.$<HTMLButtonElement>('.play'), svg = this.$('svg'), done = new Set<number>();
    let n = 3, t = 0, playing = false;
    const wave = () => Math.round(+input.value * 100) / 100;
    const paint = () => {
      const v = wave(), now = colorAt(t, LIGHT, v, n), at = (s: number) => X + (W * s) / SPAN;
      // i 番目の色が光る瞬間、波は 1周期の i/n だけ先へ進んでいる
      const curve = (i: number) => 'M' + Array.from({ length: 161 }, (_, k) => { const x = X + (W * k) / 160; return `${x} ${(108 - 44 * Math.cos(2 * Math.PI * ((x - SPOT) / WL - ((v - LIGHT) * t + i / n)))).toFixed(1)}`; }).join('L');
      const segs = colorSegments(SPAN, LIGHT, v, n);
      svg.innerHTML = `<text x="${X}" y="24" font-size="14">水面を横から見たところ（色ごとの波の形）</text>
        ${Array.from({ length: n }, (_, i) => `<path d="${curve(i)}" fill="none" stroke="${COLORS[i][1]}" stroke-width="${i === now ? 6 : 3}" opacity="${i === now ? 1 : 0.55}"/>`).join('')}
        <path d="M${SPOT} 40V176" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 5"/><circle cx="${SPOT}" cy="${(108 - 44 * Math.cos(2 * Math.PI * ((v - LIGHT) * t + now / n))).toFixed(1)}" r="9" fill="${COLORS[now][1]}" stroke="var(--ink)" stroke-width="2"/>
        <text x="${SPOT}" y="200" text-anchor="middle" font-size="14">ここで、頂点にいちばん近い色</text>
        <text x="${X}" y="238" font-size="14">その場所の頂点の色</text>
        ${segs.map((s) => `<rect x="${at(s.from)}" y="250" width="${Math.max(0, at(s.to) - at(s.from) - 2)}" height="36" rx="3" fill="${COLORS[s.color][1]}"/>${at(s.to) - at(s.from) > 44 ? `<text x="${(at(s.from) + at(s.to)) / 2}" y="274" text-anchor="middle" font-size="15" fill="var(--on-ai)">${COLORS[s.color][0]}</text>` : ''}`).join('')}
        <path d="M${at(t)} 244V292" stroke="var(--ink)" stroke-width="3"/>
        ${[0, 1, 2, 3, 4].map((s) => `<text x="${at(s)}" y="314" text-anchor="${s === 0 ? 'start' : s === SPAN ? 'end' : 'middle'}" font-size="14">${s}秒</text>`).join('')}`;
    };
    const label = () => { play.textContent = reduced() ? '0.25秒進める' : playing ? '止める' : t > 0 && t < SPAN ? '続きから動かす' : '4秒間動かす'; };
    const draw = () => {
      const v = wave(), dwell = colorDwell(LIGHT, v, n);
      this.$('output').textContent = `${v.toFixed(2)} Hz`;
      this.$$('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n! === n)));
      const names = COLORS.slice(0, n).map((c) => c[0]), order = v > LIGHT ? [names[0], ...names.slice(1).reverse()] : names;
      this.$('.say').textContent = v === LIGHT ? '周期がぴったり同じです。波の形も色も、止まったまま変わりません。'
        : `ずれは1秒に${Math.abs(v - LIGHT).toFixed(2)}回分。1点の色は、約${dwell.toFixed(1)}秒ごとに変わります。${n > 2 ? `順番は ${order.join('→')} です。` : ''}`;
      tasks.forEach((k, i) => { if (k.ok(v, n)) done.add(i); });
      this.$('.tasks').innerHTML = tasks.map((k, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${k.q}</li>`).join('');
      label(); paint();
    };
    input.addEventListener('input', () => { t = 0; playing = false; draw(); });
    this.$$('[data-n]').forEach((b) => b.addEventListener('click', () => { n = +b.dataset.n!; t = 0; playing = false; draw(); }));
    play.addEventListener('click', () => {
      if (t >= SPAN) t = 0;
      if (reduced()) { t = Math.min(SPAN, t + 0.25); paint(); return; }
      playing = !playing; label();
    });
    this.loop((dt) => { if (!playing) return; t = Math.min(SPAN, t + dt); if (t >= SPAN) { playing = false; label(); } paint(); });
    draw();
  }
});
