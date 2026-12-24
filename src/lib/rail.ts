/** 1本の道を回る走行装置の計算。それぞれが、前の装置との近さと自分の場所だけで止まるか進むかを決める */
export interface Car { x: number; /** 止まっているか */ stop: boolean; /** 止まるつもりの場所 */ goal?: number; /** 止まっている残り秒数 */ wait: number; /** 停止ポイントを通りすぎる番 */ tail: boolean; done: boolean }
export const LOOP = 120, GAP = 6, SPEED = 9;
/** 止まってよい区間の [始まり, 終わり] */
export const AREAS: readonly (readonly [number, number])[] = [[22, 42], [82, 102]];
/** 群れを作る停止ポイントと、その手前の区間の長さ */
export const POINT = 60, ZONE = 20, REST = 4;
const fwd = (from: number, to: number) => (((to - from) % LOOP) + LOOP) % LOOP;
/** goal=合図のあと、区間に入った装置だけが終点を目指して止まる。head=先頭だけが止まり、すぐ後ろは通りすぎる */
export function run(mode: 'goal' | 'head', n: number, seconds: number, signalAt = 0): Car[] {
  const cars: Car[] = Array.from({ length: n }, (_, i) => ({ x: (i * 9.3 + (i % 3) * 2.1) % LOOP, stop: false, wait: 0, tail: false, done: false })), dt = 0.05;
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    const at = cars.map((c) => c.x);
    cars.forEach((c, i) => {
      const ahead = Math.min(...at.flatMap((x, j) => (j === i ? [] : [fwd(at[i], x)]))), near = ahead < GAP;
      if (mode === 'goal' && c.done) return;
      if (mode === 'head' && c.wait > 0) { c.wait -= dt; c.stop = c.wait > 0; if (c.stop) return; }
      if (near) { if (mode === 'head' && !c.stop && !c.done) c.tail = fwd(c.x, POINT) <= ZONE; c.stop = true; return; }
      c.stop = false;
      const from = c.x, step = SPEED * dt; c.x = (c.x + step) % LOOP;
      if (mode === 'goal') {
        if (t >= signalAt) for (const [a, b] of AREAS) if (fwd(from, a) <= step) c.goal = b;
        if (c.goal !== undefined && fwd(from, c.goal) <= step) { c.stop = c.done = true; }
      } else {
        if (fwd(from, POINT) <= step) { if (!c.tail) { c.wait = REST; c.stop = true; } c.tail = false; c.done = true; }
        else if (fwd(POINT, c.x) > ZONE && fwd(POINT, c.x) < LOOP - ZONE) c.done = false;
      }
    });
  }
  return cars;
}
/** 指定点から数えた順番で決まるグループ。1つの区間に per 台入る */
export const group = (order: number, per: number): number => Math.floor(order / per);
