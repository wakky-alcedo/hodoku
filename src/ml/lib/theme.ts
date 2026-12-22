// 図の配色。実際の色は ml.css の変数にあり、Canvas はここを通して読む（SVG や HTML は var() で直接使う）。
import { useEffect, useState } from "react";

export type RGB = [number, number, number];

const QUERY = "(prefers-color-scheme: dark)";

/** いまダークモードか。切り替わると再描画される。Canvas を描く effect の依存に入れて使う。 */
export function useDark(): boolean {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setDark(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return dark;
}

/** el の位置で有効な CSS 変数の値を読む関数を返す。例: figColors(canvas)("--fig-blue") */
export function figColors(el: Element): (name: string) => string {
  const style = getComputedStyle(el);
  return (name) => style.getPropertyValue(name).trim();
}

/** #rgb / #rrggbb を数値にする。 */
export function toRGB(hex: string): RGB {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`色を読めません: "${hex}"`);
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB;
}

export function mix(a: RGB, b: RGB, t: number): RGB {
  return [0, 1, 2].map((i) => Math.round(a[i]! + (b[i]! - a[i]!) * t)) as RGB;
}

/** 確率 p を「low 側の色 ← 中間の地の色 → high 側の色」に対応させる。strength は両端の濃さ。 */
export function diverging(p: number, low: RGB, mid: RGB, high: RGB, strength: number): RGB {
  return p >= 0.5 ? mix(mid, high, (p - 0.5) * 2 * strength) : mix(mid, low, (0.5 - p) * 2 * strength);
}
