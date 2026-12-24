import { Widget, define, reduced } from './base.ts';
/** 操作 → 図と説明、の形で書ける部品の共通枠。値はすべて数で持つ（チェックは 0/1、選択は何番目か） */
export type V = Record<string, number>;
export interface Range { k: string; label: string; min: number; max: number; step?: number; v: number; show?: (x: number) => string }
export interface Check { k: string; label: string; on: boolean }
export interface Pick { k: string; opts: string[]; v?: number }
export interface Panel {
  ask: string; alt: string; h: number; ctl?: (Range | Check | Pick)[]; /** 操作以外に覚えておく値 */ state?: V;
  /** 値から図の中身と説明を作る。v.t は動かした秒数 */ draw(v: V): [svg: string, say: string];
  /** tap() を付けた形が押されたとき */ tap?(i: number, v: V): void;
  /** 書くとボタンが出て、押している間だけ v.t が進む */ play?: string; /** v.t の上限。着いたら止まる */ until?: number;
  /** ドラッグやなぞりの位置（viewBox の座標） */ move?(x: number, y: number, v: V): void;
}
export const tap = (i: number, label: string): string => `data-i="${i}" role="button" tabindex="0" aria-label="${label}" style="cursor:pointer"`;
export const T = (x: number, y: number, s: string | number, more = ''): string => `<text x="${x}" y="${y}" font-size="15" ${more}>${s}</text>`;
export const mid = 'text-anchor="middle"', bold = 'font-weight="700"', white = 'fill="#fff"';
export const C = (x: number, y: number, r: number, fill: string, more = ''): string => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(0, r).toFixed(1)}" fill="${fill}" ${more}/>`;
export const R = (x: number, y: number, w: number, h: number, fill: string, more = ''): string => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${fill}" ${more}/>`;
export const L = (d: string, color: string, w = 2, more = ''): string => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const night = (h: number): string => R(0, 0, 680, h, 'var(--night)', 'rx="10"');
export const seq = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
export const HUES = ['var(--akane)', 'var(--moegi)', 'var(--ai)', 'var(--kihada)'], GLOWS = ['var(--glow-akane)', 'var(--glow-moegi)', 'var(--glow-ai)', 'var(--moon)'];

export function panel(name: string, make: (opts: DOMStringMap) => Panel) {
  define(`hd-${name}`, class extends Widget {
    protected setup() {
      const p = make(this.dataset), v: V = { t: 0, ...p.state }; let run = false;
      this.innerHTML = `<p class="ask">${p.ask}</p><svg viewBox="0 0 680 ${p.h}" role="${p.tap || p.move ? 'group' : 'img'}" aria-label="${p.alt}"></svg>
        ${(p.ctl ?? []).map((c) => 'min' in c ? `<label class="range"><span>${c.label}</span><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step ?? 1}" value="${c.v}"><output></output></label>`
          : 'opts' in c ? `<div class="row" role="group">${c.opts.map((o, i) => `<button type="button" class="btn" data-p="${c.k}" data-n="${i}">${o}</button>`).join('')}</div>`
          : `<div class="row"><label><input type="checkbox" data-k="${c.k}"${c.on ? ' checked' : ''}> ${c.label}</label></div>`).join('')}
        ${p.play ? `<div class="row"><button type="button" class="btn go play">${p.play}</button></div>` : ''}<p class="say" aria-live="polite"></p>`;
      const svg = this.$<SVGSVGElement>('svg'), say = this.$('.say'), go = this.querySelector<HTMLButtonElement>('.play');
      for (const c of p.ctl ?? []) v[c.k] = 'opts' in c ? c.v ?? 0 : 'min' in c ? c.v : +c.on;
      const paint = () => {
        const focus = svg.contains(document.activeElement) ? (document.activeElement as SVGElement).dataset.i : undefined, [pic, text] = p.draw(v);
        svg.innerHTML = pic; if (say.textContent !== text) say.textContent = text;
        if (focus !== undefined) svg.querySelector<SVGElement>(`[data-i="${focus}"]`)?.focus({ preventScroll: true });
        for (const c of p.ctl ?? []) if ('min' in c) { const el = this.$<HTMLInputElement>(`[data-k="${c.k}"]`); el.value = String(v[c.k]); el.nextElementSibling!.textContent = c.show ? c.show(v[c.k]) : String(v[c.k]); }
        this.$$('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(v[b.dataset.p!] === +b.dataset.n!)));
      };
      const stop = () => { run = false; if (go) go.textContent = p.play!; };
      this.$$<HTMLInputElement>('input').forEach((i) => i.addEventListener('input', () => { v[i.dataset.k!] = i.type === 'checkbox' ? +i.checked : +i.value; paint(); }));
      this.$$('[data-p]').forEach((b) => b.addEventListener('click', () => { v[b.dataset.p!] = +b.dataset.n!; paint(); }));
      if (p.tap) {
        const hit = (e: Event) => { const el = (e.target as Element).closest<SVGElement>('[data-i]'); if (el) { p.tap!(+el.dataset.i!, v); paint(); } return !!el; };
        svg.addEventListener('click', hit); svg.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && hit(e)) e.preventDefault(); });
      }
      if (p.move) { svg.style.touchAction = 'none'; this.drag(svg, svg, (x, y) => { p.move!(Math.max(0, Math.min(680, x)), Math.max(0, Math.min(p.h, y)), v); paint(); }); }
      if (go) {
        const until = p.until ?? Infinity;
        go.addEventListener('click', () => {
          if (v.t >= until) v.t = 0;
          if (reduced()) { v.t = Math.min(until, v.t + (p.until ? p.until / 4 : 1)); paint(); return; }
          run = !run; go.textContent = run ? '止める' : p.play!; if (run) paint();
        });
        this.loop((dt) => { if (!run) return; v.t += dt; if (v.t >= until) { v.t = until; stop(); } paint(); });
      }
      paint();
    }
  });
}
