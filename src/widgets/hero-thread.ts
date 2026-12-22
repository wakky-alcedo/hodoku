import { Widget, clamp, define, reduced } from './base.ts';
import { smooth, threadPath } from '../lib/thread.ts';
define('hd-hero-thread', class extends Widget {
  protected setup() {
    this.innerHTML = `<svg viewBox="0 0 1200 320" preserveAspectRatio="none" role="slider" tabindex="0" aria-label="糸をほどく" aria-valuemin="0" aria-valuemax="100"><path fill="none" stroke="var(--akane)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><g class="knob draggable"><circle r="40" fill="transparent"/><circle r="15" fill="var(--akane)"/><path d="M-5-5l-5 5l5 5M5-5l5 5l-5 5" stroke="var(--paper)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
    const svg = this.$<SVGSVGElement>('svg'), path = this.$('path'), knob = this.$<SVGElement>('.knob');
    let p = 0.12, touched = false, time = 0, W = 1200;
    const H = 320, turns = () => W / 62;
    const draw = () => {
      const k = clamp(p, 0.03, 0.97);
      path.setAttribute('d', threadPath(W, 180, Math.min(54, W / 14), turns(), (u) => smooth((u - k) / 0.18) * smooth((1.02 - u) / 0.1), time));
      knob.setAttribute('transform', `translate(${k * W} 180)`);
      svg.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    };
    const fit = () => { W = Math.max(320, this.clientWidth); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); draw(); };
    new ResizeObserver(fit).observe(this);
    const set = (v: number) => { touched = true; p = clamp(v, 0, 1); draw(); };
    this.drag(knob, svg, (x) => set(x / W));
    svg.addEventListener('keydown', (e) => { const s = { ArrowRight: 0.05, ArrowLeft: -0.05 }[e.key]; if (s) { e.preventDefault(); set(p + s); } });
    if (!reduced()) this.loop((dt) => { time += dt * 0.5; if (!touched && p < 0.42) p += dt * 0.12; draw(); });
    fit();
  }
});
