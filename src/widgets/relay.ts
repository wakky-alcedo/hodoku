import { Widget, define, reduced } from './base.ts';
import { hops, type Point } from '../lib/relay.ts';
const P: Point[] = [[50, 90], [110, 210], [160, 80], [215, 165], [250, 270], [300, 70], [340, 190], [400, 110], [420, 260], [490, 180], [545, 80], [570, 265], [630, 160]];
const STEP = 0.35;
/** 照明を1つ押すと、近くの照明から順に色が伝わる */
define('hd-relay', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">照明を1つ押すと、電波の届く相手へ色を伝えます。受けた照明も、次へ伝えます。</p>
      <svg viewBox="0 0 680 330"></svg>
      <label class="range"><span>電波の届く距離</span><input type="range" min="60" max="260" step="5" value="110"><output></output></label>
      <p class="say" aria-live="polite">どれかの照明を押してください。</p><ul class="tasks" style="list-style:none;padding:0;margin:.5rem 0 0"></ul>`;
    const input = this.$<HTMLInputElement>('input'), svg = this.$('svg'), say = this.$('.say'), done = new Set<number>();
    svg.innerHTML = `<g class="links"></g>${P.map(([x, y], i) => `<g class="lamp" role="button" tabindex="0" aria-label="照明${i + 1}を押す" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle class="c" cx="${x}" cy="${y}" r="18" stroke="var(--ai)" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14"></text></g>`).join('')}`;
    const lamps = this.$$<SVGElement>('.lamp');
    let start = -1, t = 0, got: number[] = [], playing = false;
    const paint = () => {
      const r = +input.value;
      this.$('.links').innerHTML = P.flatMap((a, i) => P.slice(i + 1).filter((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= r).map((b) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="var(--line)" stroke-width="2"/>`)).join('');
      this.$('output').textContent = (r / 50).toFixed(1) + ' m';
      lamps.forEach((l, i) => { const on = start >= 0 && got[i] * STEP <= t; l.querySelector('.c')!.setAttribute('fill', on ? 'var(--kihada-soft)' : 'var(--card)'); l.querySelector('.c')!.setAttribute('stroke', on ? 'var(--kihada)' : 'var(--ai)'); l.querySelector('text')!.textContent = on ? String(got[i]) : ''; });
    };
    const list = () => { this.$('.tasks').innerHTML = ['全部の照明に色を届ける', '届く距離をできるだけ短くして、全部に届ける', '左端の照明から、4回以内の伝言で全部に届ける'].map((q, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${q}</li>`).join(''); };
    /** 全部に届く、いちばん短い距離（つまみの刻みで） */
    let least = 60; while (hops(P, least, 0).includes(Infinity)) least += 5;
    const finish = () => {
      playing = false;
      const far = Math.max(...got.filter(Number.isFinite)), miss = got.filter((x) => x === Infinity).length;
      if (!miss) { done.add(0); if (+input.value === least) done.add(1); if (start === 0 && far <= 4) done.add(2); }
      say.textContent = miss ? `${miss}個には届きませんでした。間が離れていて、伝言が切れています。` : `全部に届きました。いちばん遠い照明までは、${far}回の伝言です。数字は、何回目に届いたかを表します。`;
      list();
    };
    const press = (i: number) => { start = i; got = hops(P, +input.value, i); t = 0; playing = true; say.textContent = ''; if (reduced()) { t = 99; finish(); } paint(); };
    lamps.forEach((l, i) => { l.addEventListener('click', () => press(i)); l.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(i); } }); });
    input.addEventListener('input', () => { start = -1; playing = false; say.textContent = 'どれかの照明を押してください。'; paint(); });
    this.loop((dt) => { if (!playing) return; t += dt; paint(); if (t > (Math.max(...got.filter(Number.isFinite)) + 0.5) * STEP) finish(); });
    list(); paint();
  }
});
