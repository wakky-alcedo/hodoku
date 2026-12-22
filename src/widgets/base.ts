/** 部品の共通処理。各部品はカスタム要素で、1ページに何個でも置ける */
export const reduced = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (x: number, a: number, b: number): number => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const ease = (t: number): number => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export const load = (k: string): string | null => { try { return localStorage.getItem('hodoku:' + k); } catch { return null; } };
export const save = (k: string, v: string): void => { try { localStorage.setItem('hodoku:' + k, v); } catch { /* 保存できなくても動く */ } };

export abstract class Widget extends HTMLElement {
  private ready = false;
  private token = 0;
  connectedCallback() { if (!this.ready) { this.ready = true; this.setup(); } }
  protected abstract setup(): void;
  protected $<T extends Element = HTMLElement>(sel: string): T { return this.querySelector<T>(sel)!; }
  protected $$<T extends Element = HTMLElement>(sel: string): T[] { return [...this.querySelectorAll<T>(sel)]; }

  /** 0→1 のアニメーション。新しく始めると前のものは止まり、false を返す */
  protected tween(ms: number, step: (t: number) => void): Promise<boolean> {
    const id = ++this.token;
    if (reduced()) { step(1); return Promise.resolve(true); }
    return new Promise((done) => {
      const t0 = performance.now();
      const tick = (now: number) => {
        if (id !== this.token) return done(false);
        const t = clamp((now - t0) / ms, 0, 1);
        step(ease(t));
        if (t < 1) requestAnimationFrame(tick); else done(true);
      };
      requestAnimationFrame(tick);
    });
  }
  protected stop() { this.token++; }

  /** 画面に入っている間だけ毎フレーム呼ぶ */
  protected loop(step: (dt: number) => void) {
    let visible = false, last = 0;
    const tick = (now: number) => { if (!visible) return; step(Math.min(0.05, (now - last) / 1000)); last = now; requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => {
      const v = e.isIntersecting;
      if (v && !visible) { visible = true; last = performance.now(); requestAnimationFrame(tick); } else visible = v;
    }).observe(this);
  }

  /** SVG 内のドラッグ。座標は viewBox 基準 */
  protected drag(target: SVGElement, svg: SVGSVGElement, move: (x: number, y: number) => void) {
    const at = (e: PointerEvent) => {
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
      move(p.x, p.y);
    };
    target.addEventListener('pointerdown', (e) => { target.setPointerCapture(e.pointerId); at(e); e.preventDefault(); });
    target.addEventListener('pointermove', (e) => { if (target.hasPointerCapture(e.pointerId)) at(e); });
  }
}
export const define = (name: string, cls: CustomElementConstructor) => { if (!customElements.get(name)) customElements.define(name, cls); };
export const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 4): string => {
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1.5) return `<circle cx="${x1}" cy="${y1}" r="3" fill="${color}"/>`;
  const h = Math.min(w * 2.8, L * 0.6), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * h, by = y2 - uy * h, s = h * 0.55;
  return `<path d="M${x1} ${y1}L${bx} ${by}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${bx - uy * s} ${by + ux * s}L${bx + uy * s} ${by - ux * s}Z" fill="${color}"/>`;
};
