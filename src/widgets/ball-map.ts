import { Widget, define, lerp } from './base.ts';
import { mapColor, type MapShape } from '../lib/patent-demos.ts';
const COLORS = ['var(--akane)', 'var(--moegi)', 'var(--ai)'], NAMES = ['赤', '緑', '青'], N = 36;
const MAPS: [MapShape, string][] = [['stripes', '左右で分ける'], ['layers', '上下で分ける'], ['ring', '輪にする']];
/** 重なりにくいよう、升目の中で少しずらして置く */
const scatter = (): [number, number][] => Array.from({ length: N }, (_, i) => [((i % 9) + 0.25 + Math.random() * 0.5) / 9, (Math.floor(i / 9) + 0.25 + Math.random() * 0.5) / 4] as [number, number]).sort(() => Math.random() - 0.5);
/** ボールが動いても、場所ごとの色は保たれる */
define('hd-ball-map', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">ボールをかきまぜると、全体の模様はくずれる？</p><svg viewBox="0 0 680 320" role="img" aria-label="空間に浮かぶ36個のボール。黒い輪の付いたボールが目印"></svg>
      <div class="row"><button type="button" class="btn go mix">ボールをかきまぜる</button>${MAPS.map(([, t]) => `<button type="button" class="btn map">${t}</button>`).join('')}</div>
      <p class="say" aria-live="polite">黒い輪の付いた1個に注目して、かきまぜてください。</p>`;
    const svg = this.$('svg'), say = this.$('.say'), maps = this.$$('.map'); let at = scatter(), shape: MapShape = 'stripes';
    const draw = (p = at) => { svg.innerHTML = `<rect x="2" y="2" width="676" height="316" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>` + p.map(([x, y], i) => `<circle cx="${20 + x * 640}" cy="${15 + y * 290}" r="21" fill="${COLORS[mapColor(shape, x, y)]}" ${i ? '' : 'stroke="var(--ink)" stroke-width="6"'}/>`).join(''); };
    const mark = () => NAMES[mapColor(shape, ...at[0])];
    this.$('.mix').addEventListener('click', async () => {
      const from = at, to = scatter(), was = mark(); at = to;
      if (await this.tween(1600, (t) => draw(from.map(([x, y], i) => [lerp(x, to[i][0], t), lerp(y, to[i][1], t)])))) say.textContent = `目印のボールは${was === mark() ? `${was}のままです` : `${was}から${mark()}に変わりました`}。全体の模様は同じです。色はボールではなく、場所に付いています。`;
    });
    const pick = (i: number, talk: boolean) => { shape = MAPS[i][0]; maps.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); this.stop(); draw(); if (talk) say.textContent = '色の地図を差し替えました。ボールは動いていませんが、自分のいる場所の新しい色に変わります。'; };
    maps.forEach((b, i) => b.addEventListener('click', () => pick(i, true))); pick(0, false);
  }
});
