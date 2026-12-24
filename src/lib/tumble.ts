/** 底が丸く、底に重りのある物の揺れ。角度は直立からの傾き（ラジアン）、長さは底の丸みの半径を1とする */

/** 胴の横が床につく傾き。これより先へは倒れない */
export const MAX_TILT = (70 * Math.PI) / 180;
const GRAVITY = 20, DAMP = 1.2, BOUNCE = 0.3;
/** 押したとき・ぶつかったときに力がかかる時間（秒） */
const PUSH_TIME = 0.12, HIT_TIME = 0.1;

/** 傾けたときの重心の高さ。h は直立したときの重心の高さ */
export const massHeight = (tilt: number, h: number): number => 1 - (1 - h) * Math.cos(tilt);
/** 起こそうとする強さ。負なら直立へ戻す向き */
export const turning = (tilt: number, h: number): number => -GRAVITY * (1 - h) * Math.sin(tilt);

export interface State { tilt: number; speed: number }
/** dt 秒だけ進める。床にぶつかったら、変わった速さ（>0）を hit に返す */
export function step(s: State, h: number, dt: number, push = 0): State & { hit: number } {
  const speed = s.speed + (turning(s.tilt, h) - DAMP * s.speed + push) * dt;
  const tilt = s.tilt + speed * dt;
  if (Math.abs(tilt) < MAX_TILT) return { tilt, speed, hit: 0 };
  const back = Math.abs(speed) < 0.4 ? 0 : -BOUNCE * speed;
  return { tilt: Math.sign(tilt) * MAX_TILT, speed: back, hit: Math.abs(speed - back) };
}

export interface Sample { t: number; tilt: number; /** 揺れの強さ（説明用の目盛り。0〜10ほど） */ shake: number }
const DT = 0.002, pulse = (t: number, len: number) => (t >= 0 && t < len ? (Math.PI / (2 * len)) * Math.sin((Math.PI * t) / len) : 0);
/** 0.3秒に speed だけ勢いをつけて押す。wind があれば、押すかわりに弱い力で揺らしつづける */
export function record(speed: number, wind = 0, span = 4, h = 0.4): Sample[] {
  let s: State = { tilt: 0, speed: 0 }, hitAt = -1, hit = 0;
  const out: Sample[] = [];
  for (let k = 0; k * DT <= span; k++) {
    const t = k * DT, push = speed * pulse(t - 0.3, PUSH_TIME) + wind * Math.sin(3.4 * t);
    const n = step(s, h, DT, push), smooth = n.hit ? 0 : (n.speed - s.speed) / DT;
    if (n.hit > 0.5) { hitAt = t; hit = n.hit; }
    out.push({ t, tilt: n.tilt, shake: Math.max(Math.abs(smooth), hitAt < 0 ? 0 : hit * pulse(t - hitAt, HIT_TIME)) / 10 });
    s = n;
  }
  return out;
}
/** 床から測った傾き（度）。直立が90 */
export const fromFloor = (tilt: number): number => 90 - (Math.abs(tilt) * 180) / Math.PI;
/** 色が変わる時刻。強さが threshold を超えても、床からの傾きが ignore 度以下なら変えない */
export function changes(rec: readonly Sample[], threshold: number, ignore: number): Sample[] {
  let on = false;
  return rec.filter((x) => { const was = on; on = x.shake > threshold && fromFloor(x.tilt) > ignore; return on && !was; });
}
