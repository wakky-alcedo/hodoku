import { Widget, define } from './base.ts';
import { onBeam } from '../lib/patent-demos.ts';
const OX = 60, OY = 280, R = 24;
/** 光の向きと人の位置を別々に調べ、重なったら演出を始める */
define('hd-beam', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">光の向きか人の位置を動かして、光に触れさせてください。</p><svg viewBox="0 0 680 320" role="img" aria-label="上から見た会場。左下から光の筋がのび、右下の装置が人の位置を調べている"></svg>
      <label class="range"><span>光の向き</span><input type="range" min="5" max="75" value="60"><output></output></label>
      <label class="range"><span>人の位置（左右）</span><input type="range" min="200" max="620" step="5" value="430"><output></output></label>
      <label class="range"><span>人の位置（前後）</span><input type="range" min="40" max="240" step="5" value="150"><output></output></label><p class="say" aria-live="polite"></p>`;
    const [a, px, py] = this.$$<HTMLInputElement>('input'), out = this.$$('output');
    const draw = () => {
      const ang = (-+a.value * Math.PI) / 180, x = +px.value, y = +py.value, hit = onBeam(ang, x - OX, y - OY, R);
      const x2 = OX + 760 * Math.cos(ang), y2 = OY + 760 * Math.sin(ang), line = `M${OX} ${OY}L${x2} ${y2}`;
      out[0].textContent = a.value + '°'; out[1].textContent = ((x - OX) / 100).toFixed(1) + ' m'; out[2].textContent = ((OY - y) / 100).toFixed(1) + ' m';
      this.$('svg').innerHTML = `<path d="${line}" stroke="var(--akane)" stroke-width="${hit ? 14 : 5}" opacity="${hit ? 1 : 0.7}"/><path d="M640 280L${x} ${y}" stroke="var(--moegi)" stroke-width="2" stroke-dasharray="5 6"/>
        <circle cx="${x}" cy="${y}" r="${R}" fill="${hit ? 'var(--kihada)' : 'var(--card)'}" stroke="var(--ink)" stroke-width="3"/><rect x="38" y="264" width="44" height="32" rx="6" fill="var(--ink)"/><text x="92" y="312" font-size="14">光を出す照明</text><rect x="620" y="264" width="44" height="32" rx="6" fill="var(--moegi)"/><text x="606" y="312" text-anchor="end" font-size="14">人を見つける装置</text>`;
      this.$('.say').textContent = hit ? '光の向きと人の位置が重なりました。決めておいた演出（ここでは光の筋を太くする）を始めます。' : '人の位置は分かっていますが、光の向きと重なっていないので、何も起きません。';
    };
    [a, px, py].forEach((i) => i.addEventListener('input', draw)); draw();
  }
});
