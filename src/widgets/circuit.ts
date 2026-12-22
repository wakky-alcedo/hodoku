import { Widget, define, lerp } from './base.ts';
import { apply, probs, zero, type Gate, type State } from '../lib/quantum.ts';
type Tool = 'H' | 'X' | 'Z' | 'CX' | 'erase';
const SLOTS = 6;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
define('hd-circuit', class extends Widget {
  protected setup() {
    const tools: [Tool, string][] = [['H', 'H　重ね合わせ'], ['X', 'X　0と1を入れかえ'], ['Z', 'Z　1の符号を反転'], ['CX', 'CNOT　上が1なら下を反転'], ['erase', '消す']];
    const tasks: { q: string; ok: (s: State, g: Gate[]) => boolean }[] = [
      { q: '上の量子ビットが、50%ずつで 0 と 1 になる', ok: (s) => { const p = probs(s); return near(p[0] + p[1], 0.5); } },
      { q: 'X を使わずに、上の量子ビットを必ず 1 にする', ok: (s, g) => { const p = probs(s); return near(p[2] + p[3], 1) && g.every((x) => x.kind !== 'X'); } },
      { q: '00 と 11 だけが半分ずつ出る（もつれ）', ok: (s) => { const p = probs(s); return near(p[0], 0.5) && near(p[3], 0.5); } },
      { q: '01 と 10 だけが半分ずつ出る', ok: (s) => { const p = probs(s); return near(p[1], 0.5) && near(p[2], 0.5); } },
    ];
    this.innerHTML = `<p class="ask">部品を選んでから、線の上のマスを押して置いてください。</p><div class="row" style="margin-top:0" role="group" aria-label="部品">${tools.map(([t, l]) => `<button type="button" class="btn" data-t="${t}">${l}</button>`).join('')}</div>
      <svg class="c" viewBox="0 0 640 170" style="margin-top:1rem" role="group" aria-label="量子回路"></svg><svg class="s" viewBox="0 0 640 210" role="img" aria-label="4つの結果それぞれの振幅と確率"></svg><div class="row"><button type="button" class="btn clear">全部消す</button></div><p class="say" aria-live="polite"></p><div class="tasks"></div>`;
    let tool: Tool = 'H', cur = zero(2);
    const grid: (Gate | null)[][] = [Array(SLOTS).fill(null), Array(SLOTS).fill(null)], done = new Set<number>();
    const gates = () => Array.from({ length: SLOTS }, (_, i) => [grid[0][i], grid[1][i]].filter((g): g is Gate => !!g)).flat();
    const x = (i: number) => 100 + i * 92, y = (q: number) => 45 + q * 80;
    const bars = (s: State) => {
      this.$('.s').innerHTML = `<path d="M20 100H620" stroke="var(--sub)" stroke-width="1.5"/>` + s.map((a, i) => { const cx = 95 + i * 150, h = Math.abs(a) * 78; return `<rect x="${cx - 32}" y="${a >= 0 ? 100 - h : 100}" width="64" height="${h}" rx="4" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/><text x="${cx + 40}" y="${a >= 0 ? 92 : 117}" font-size="14">${Math.abs(a) < 0.005 ? '0' : a.toFixed(2).replace('-', '−')}</text><text x="${cx}" y="203" text-anchor="middle" font-size="16"><tspan font-weight="700">${i.toString(2).padStart(2, '0')}</tspan>　${Math.round(a * a * 100)}%</text>`; }).join('');
    };
    const draw = () => {
      const box = (i: number, q: number, t: string) => `<rect x="${x(i) - 23}" y="${y(q) - 23}" width="46" height="46" rx="6" fill="var(--ai)"/><text x="${x(i)}" y="${y(q) + 7}" text-anchor="middle" font-size="20" font-weight="700" style="fill:var(--on-ai)">${t}</text>`;
      this.$('.c').innerHTML = [0, 1].map((q) => `<path d="M60 ${y(q)}H620" stroke="var(--sub)" stroke-width="2"/><text x="0" y="${y(q) + 6}" font-size="15">${q ? '下 0' : '上 0'}</text>`).join('') + Array.from({ length: SLOTS }, (_, i) => [0, 1].map((q) => {
        const g = grid[q][i], cx = grid[0][i]?.kind === 'CX';
        const art = cx ? (q ? '' : `<path d="M${x(i)} ${y(0)}V${y(1)}" stroke="var(--ai)" stroke-width="3"/><circle cx="${x(i)}" cy="${y(0)}" r="9" fill="var(--ai)"/><circle cx="${x(i)}" cy="${y(1)}" r="18" fill="var(--stage)" stroke="var(--ai)" stroke-width="3"/><path d="M${x(i) - 18} ${y(1)}h36M${x(i)} ${y(1) - 18}v36" stroke="var(--ai)" stroke-width="3"/>`) : g ? box(i, q, g.kind) : `<rect x="${x(i) - 23}" y="${y(q) - 23}" width="46" height="46" rx="6" fill="var(--card)" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
        return art;
      }).join('')).join('') + Array.from({ length: SLOTS }, (_, i) => [0, 1].map((q) => `<rect class="slot" data-i="${i}" data-q="${q}" x="${x(i) - 36}" y="${y(q) - 34}" width="72" height="68" fill="transparent" tabindex="0" role="button" aria-label="${q ? '下' : '上'}の線の${i + 1}番目：${grid[0][i]?.kind === 'CX' ? 'CNOT' : grid[q][i]?.kind ?? '空'}" style="cursor:pointer"/>`).join('')).join('');
      this.$$('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === tool)));
    };
    const list = () => { this.$('.tasks').innerHTML = `<p style="margin-bottom:0"><b>お題</b></p><ul style="list-style:none;padding:0;margin:.25rem 0 0">${tasks.map((t, i) => `<li>${done.has(i) ? '<b style="color:var(--moegi-text)">✓ できた</b>' : '○'}　${t.q}</li>`).join('')}</ul>`; };
    const update = () => {
      const g = gates(), to = g.reduce(apply, zero(2)), from = cur; cur = to;
      draw(); void this.tween(450, (t) => bars(from.map((a, i) => lerp(a, to[i], t))));
      const fresh = tasks.findIndex((t, i) => g.length > 0 && !done.has(i) && t.ok(to, g));
      tasks.forEach((t, i) => { if (g.length && t.ok(to, g)) done.add(i); });
      this.$('.say').textContent = done.size === tasks.length && fresh >= 0 ? 'お題を全部クリアしました。' : fresh >= 0 ? `できました：${tasks[fresh].q}` : '';
      list();
    };
    const place = (i: number, q: number) => {
      if (grid[0][i]?.kind === 'CX') grid[0][i] = null;
      if (tool === 'erase') grid[q][i] = null;
      else if (tool === 'CX') { grid[0][i] = { kind: 'CX', c: 0, t: 1 }; grid[1][i] = null; }
      else grid[q][i] = { kind: tool, q };
      update();
    };
    const c = this.$('.c'), hit = (e: Event) => (e.target as Element).closest<SVGElement>('.slot');
    c.addEventListener('click', (e) => { const s = hit(e); if (s) place(+s.dataset.i!, +s.dataset.q!); });
    c.addEventListener('keydown', (e) => { const s = hit(e); if (s && ['Enter', ' '].includes((e as KeyboardEvent).key)) { e.preventDefault(); const { i, q } = s.dataset; place(+i!, +q!); this.$<SVGElement>(`.slot[data-i="${i}"][data-q="${q}"]`).focus(); } });
    this.$$('[data-t]').forEach((b) => b.addEventListener('click', () => { tool = b.dataset.t as Tool; draw(); }));
    this.$('.clear').addEventListener('click', () => { grid.forEach((r) => r.fill(null)); update(); });
    draw(); bars(cur); list();
  }
});
