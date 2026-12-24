import { Widget, define } from './base.ts';
import { litFraction, litPath, phaseName, wrap } from '../lib/moon.ts';
const rad = (d: number) => (d * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;
const CX = 170, CY = 160, OR = 112;
const rounds = [
  { at: 180, options: [90, 180, 45, 270], why: '地球から見ると、月の光っている側がまるごとこちらを向いています。太陽、地球、月の順に並んでも、月の通り道は少し傾いているので、ふだんは地球の影に入りません。' },
  { at: 90, options: [270, 180, 90, 45], why: '太陽の光は月の右半分に当たっています。地球から見えるのは手前の半分だけ。重なっている部分は、右側の半月です。' },
  { at: 315, options: [135, 45, 90, 315], why: '月は太陽に近い方向にあるので、光っている側はほとんど向こうを向いています。左の縁だけが細く見えます。' },
];
define('hd-moon', class extends Widget {
  private theta = rad(30); // どのお題の答えにもならない位置から始める
  private shown = true;
  protected setup() {
    const predict = this.dataset.mode === 'predict';
    this.innerHTML = `<p class="ask"></p><div class="cols"><div><svg class="top" viewBox="0 0 400 320" role="img" aria-label="宇宙の上から見た、太陽の光と地球と月の位置"></svg><p class="note" style="margin:0">宇宙から見おろした図（大きさと距離は実際とちがいます）</p></div><div><svg class="view" viewBox="-110 -100 220 200" style="max-height:15rem" role="img" aria-label="地球から見た月"></svg><p class="note" style="margin:0;text-align:center">地球（日本）から見た月</p></div></div>
      ${predict ? '<div class="row opts"></div>' : `<label class="range"><span>月の位置</span><input type="range" min="0" max="359" value="30" aria-label="月の位置（太陽の方向からの角度）"><output></output></label><div class="row"><button type="button" class="btn play">1か月を再生</button></div>`}
      <p class="say" aria-live="polite"></p>${predict ? '<div class="row"><button type="button" class="btn go" hidden>次の位置へ</button></div>' : '<div class="tasks"></div>'}`;
    const top = this.$<SVGSVGElement>('.top');
    top.innerHTML = `<g stroke="var(--kihada)" stroke-width="2" fill="none">${[40, 100, 160, 220, 280].map((y) => `<path d="M396 ${y}H346m9-5l-9 5l9 5"/>`).join('')}</g><text x="396" y="22" text-anchor="end" font-size="14">太陽の光</text>
      <circle cx="${CX}" cy="${CY}" r="${OR}" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 5"/>
      <path class="sight" fill="var(--ai)" opacity=".16"/>
      <circle cx="${CX}" cy="${CY}" r="24" fill="var(--night)"/><path d="M${CX} ${CY - 24}a24 24 0 0 1 0 48z" fill="var(--ai)"/><text x="${CX}" y="${CY + 44}" text-anchor="middle" font-size="14">地球</text>
      <g class="m"><circle r="30" fill="transparent"/><circle r="17" fill="var(--night)"/><path d="M0-17a17 17 0 0 1 0 34z" fill="var(--moon)"/><path class="face" fill="none" stroke="var(--ai)" stroke-width="4" stroke-linecap="round"/></g>`;
    this.paint();
    if (predict) this.quiz(); else this.free();
  }
  private paint() {
    const t = this.theta, x = CX + OR * Math.cos(t), y = CY - OR * Math.sin(t);
    this.$('.m').setAttribute('transform', `translate(${x} ${y})`);
    // 地球を向いている半分を青い弧で示す
    const a = Math.atan2(CY - y, CX - x), p = (k: number) => `${22 * Math.cos(a + k)} ${22 * Math.sin(a + k)}`;
    this.$('.face').setAttribute('d', `M${p(-Math.PI / 2)}A22 22 0 0 1 ${p(Math.PI / 2)}`);
    const q = (s: number) => `${x + 17 * Math.cos(a + s)} ${y + 17 * Math.sin(a + s)}`;
    this.$('.sight').setAttribute('d', `M${CX} ${CY}L${q(-Math.PI / 2)}L${q(Math.PI / 2)}Z`);
    this.$('.view').innerHTML = `<circle r="88" fill="var(--night)"/>` + (this.shown ? `<circle r="72" fill="var(--moon)" opacity=".12"/><path d="${litPath(t, 72)}" fill="var(--moon)"/>` : `<text text-anchor="middle" y="22" font-size="64" style="fill:var(--moon)">？</text>`);
  }
  private quiz() {
    const ask = this.$('.ask'), opts = this.$('.opts'), say = this.$('.say'), next = this.$<HTMLButtonElement>('.go');
    let k = 0, score = 0;
    const show = () => {
      const r = rounds[k]; this.theta = rad(r.at); this.shown = false; this.paint();
      ask.textContent = `${k + 1}/${rounds.length}　月がこの位置にあるとき、地球からはどう見える？`; say.textContent = ''; next.hidden = true;
      opts.innerHTML = r.options.map((o) => `<button type="button" class="btn" aria-label="${phaseName(rad(o))}" data-d="${o}"><svg viewBox="-30 -30 60 60" style="width:4rem"><circle r="26" fill="var(--night)"/><path d="${litPath(rad(o), 26)}" fill="var(--moon)"/></svg></button>`).join('');
      const bs = [...opts.querySelectorAll<HTMLButtonElement>('button')];
      bs.forEach((b) => b.addEventListener('click', async () => {
        const ok = +b.dataset.d! === r.at; if (ok) score++;
        bs.forEach((x) => { x.disabled = true; if (+x.dataset.d! === r.at) x.classList.add('right'); });
        if (!ok) b.classList.add('miss');
        this.shown = true;
        // 答えの位置まで、手前から月を動かして見せる
        await this.tween(1500, (t) => { this.theta = rad(r.at - 70 * (1 - t)); this.paint(); });
        say.textContent = (ok ? '予想どおりです。' : '予想とちがいましたね。') + r.why;
        next.hidden = false; next.textContent = k === rounds.length - 1 ? `${rounds.length}問中${score}問正解。もう一度` : '次の位置へ';
      }));
    };
    next.addEventListener('click', () => { if (++k === rounds.length) { k = 0; score = 0; } show(); });
    show();
  }
  private free() {
    const tasks = [
      { q: '満月をつくる', ok: (d: number) => Math.abs(d - 180) < 6 },
      { q: '左半分だけが光る月をつくる', ok: (d: number) => Math.abs(d - 270) < 6 },
      { q: '光っている面積を、ちょうど4分の1くらいにする（2か所あります）', ok: (d: number) => Math.abs(litFraction(rad(d)) - 0.25) < 0.025 },
    ];
    const done = new Set<number>(), input = this.$<HTMLInputElement>('input'), out = this.$('output'), say = this.$('.say'), play = this.$<HTMLButtonElement>('.play');
    this.$('.ask').textContent = '月をドラッグして、お題の月をつくってみてください。';
    let playing = false;
    const list = () => { this.$('.tasks').innerHTML = `<ul style="list-style:none;padding:0;margin:.5rem 0 0">${tasks.map((t, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${t.q}</li>`).join('')}</ul>`; };
    const set = (t: number, fromInput = false) => {
      this.theta = wrap(t); const d = deg(this.theta);
      if (!fromInput) input.value = String(Math.round(d) % 360);
      out.textContent = `${Math.round(d) % 360}°`; this.paint();
      say.innerHTML = `<b>${phaseName(this.theta)}</b>　光って見える面積は ${Math.round(litFraction(this.theta) * 100)}%`;
      if (!playing) tasks.forEach((k, i) => { if (!done.has(i) && k.ok(d)) { done.add(i); list(); } });
    };
    const halt = () => { playing = false; play.textContent = '1か月を再生'; };
    input.addEventListener('input', () => { halt(); set(rad(+input.value), true); });
    const m = this.$<SVGElement>('.m'); m.classList.add('draggable');
    this.drag(m, this.$<SVGSVGElement>('.top'), (x, y) => { halt(); set(Math.atan2(CY - y, x - CX)); });
    play.addEventListener('click', () => { playing = !playing; play.textContent = playing ? '止める' : '1か月を再生'; });
    this.loop((dt) => { if (playing) set(this.theta + dt * 0.8); });
    list(); set(this.theta);
  }
});
