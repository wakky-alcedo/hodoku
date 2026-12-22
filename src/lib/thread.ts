/** もつれた糸。u は 0..1 の位置、loose(u) は 0（ほどけた）〜1（もつれた） */
export function threadPath(w: number, y: number, amp: number, turns: number, loose: (u: number) => number, wobble = 0): string {
  const steps = Math.max(120, Math.round(turns * 26));
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, a = loose(u) * amp, k = u * turns * Math.PI * 2;
    const irregular = 1 + 0.55 * Math.sin(k * 0.37 + 1) + 0.3 * Math.sin(k * 0.71 + wobble);
    const px = u * w + a * 1.35 * irregular * Math.sin(k);
    const py = y + a * irregular * Math.cos(k + 0.5 * Math.sin(k * 0.23 + wobble)) - a * 0.6;
    d += `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`;
  }
  return d;
}
export const smooth = (x: number): number => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
