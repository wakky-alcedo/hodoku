import { Widget, define } from './base.ts';
import { nextBeat } from '../lib/patent-demos.ts';
const BEAT = 0.75, END = 6, X = 40, W = 600, COLORS = ['var(--ai)', 'var(--akane)', 'var(--moegi)'];
/** ばらばらに動かしても、音は共通の合図にそろう */
define('hd-beat', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">6秒のあいだに、3つのボールをばらばらに押してください。音（♪）はいつ鳴る？</p>
      <svg viewBox="0 0 680 230" role="img" aria-label="上の列は動かした時刻、下の列は音が鳴る時刻"></svg>
      <div class="row"><button type="button" class="btn go">はじめる</button>${[1, 2, 3].map((i) => `<button type="button" class="btn ball" disabled>ボール${i}</button>`).join('')}</div>
      <div class="row"><label><input type="checkbox" checked> 合図にそろえる</label></div>
      <p class="say" aria-live="polite">音は出ません。鳴る時刻を図で確かめます。</p>`;
    const svg = this.$('svg'), go = this.$<HTMLButtonElement>('.go'), balls = this.$$<HTMLButtonElement>('.ball'), sync = this.$<HTMLInputElement>('input'), say = this.$('.say');
    let t = 0, run = false, hits: { t: number; i: number }[] = [];
    const x = (s: number) => X + (W * s) / END;
    const draw = () => {
      svg.innerHTML = `<text x="0" y="24" font-size="15" font-weight="700">ボールが動いた時刻</text><text x="0" y="129" font-size="15" font-weight="700">音が鳴る時刻</text><path d="M${X} 75H${X + W}M${X} 185H${X + W}" stroke="var(--line)" stroke-width="2"/>
        ${sync.checked ? Array.from({ length: END / BEAT + 1 }, (_, k) => `<path d="M${x(k * BEAT)} 145V215" stroke="var(--kihada)" stroke-width="2"/>`).join('') : ''}
        ${hits.map((h) => { const s = sync.checked ? nextBeat(h.t, BEAT) : h.t; return `<circle cx="${x(h.t)}" cy="${55 + h.i * 20}" r="8" fill="${COLORS[h.i]}"/><path d="M${x(h.t)} ${63 + h.i * 20}L${x(s)} ${160 + h.i * 18}" stroke="var(--line)" stroke-width="1.5"/>${s <= t || !run ? `<text x="${x(s)}" y="${172 + h.i * 18}" text-anchor="middle" font-size="20" font-weight="700" fill="${COLORS[h.i]}">♪</text>` : ''}`; }).join('')}
        ${run ? `<path d="M${x(Math.min(t, END))} 40V215" stroke="var(--ink)" stroke-width="2"/>` : ''}`;
    };
    const finish = () => { run = false; go.disabled = false; go.textContent = 'もう一度'; balls.forEach((b) => { b.disabled = true; }); draw(); tell(); };
    const tell = () => { say.textContent = !hits.length ? '1回も押されませんでした。もう一度、途中でボールを押してみてください。' : sync.checked ? `${hits.length}回の動きは、どれも次の合図（縦の線）まで待って鳴りました。印を外すと、待たない場合とくらべられます。` : `${hits.length}回の動きが、その瞬間に鳴りました。間隔はばらばらです。`; };
    go.addEventListener('click', () => { t = 0; hits = []; run = true; go.disabled = true; balls.forEach((b) => { b.disabled = false; }); say.textContent = 'ボールを押してください。'; draw(); });
    balls.forEach((b, i) => b.addEventListener('click', () => { if (run) { hits.push({ t, i }); draw(); } }));
    sync.addEventListener('change', () => { draw(); if (!run && hits.length) tell(); });
    this.loop((dt) => { if (!run) return; t += dt; if (t >= END) finish(); else draw(); });
    draw();
  }
});
