import { describe, expect, it } from "vitest";
import { diverging, mix, toRGB, type RGB } from "../../src/ml/lib/theme.ts";

const LOW: RGB = [200, 0, 0], MID: RGB = [100, 100, 100], HIGH: RGB = [0, 0, 200];

describe("図の配色", () => {
  it("3桁と6桁の色を読む", () => {
    expect(toRGB("#fff")).toEqual([255, 255, 255]);
    expect(toRGB("#2563eb")).toEqual([37, 99, 235]);
  });
  it("読めない色は黙って黒にせず、エラーにする", () => {
    expect(() => toRGB("")).toThrow();
    expect(() => toRGB("var(--x)")).toThrow();
  });
  it("混ぜる割合の両端は元の色", () => {
    expect(mix(LOW, HIGH, 0)).toEqual(LOW);
    expect(mix(LOW, HIGH, 1)).toEqual(HIGH);
  });
  it("確率 0.5 は地の色、0 と 1 は両端の色", () => {
    expect(diverging(0.5, LOW, MID, HIGH, 1)).toEqual(MID);
    expect(diverging(0, LOW, MID, HIGH, 1)).toEqual(LOW);
    expect(diverging(1, LOW, MID, HIGH, 1)).toEqual(HIGH);
  });
});
