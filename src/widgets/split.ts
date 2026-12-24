import { Widget, define } from './base.ts';
import { assign } from '../lib/patent-demos.ts';
const COLORS = ['var(--akane)', 'var(--moegi)', 'var(--ai)'], NAMES = ['赤', '緑', '青'];
/** 届くのは1色だけ。照明の中で3色に分け、素子に順番に割り当てる */
define('hd-split', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">1つずつの色を変えながら、照明全体の色を変えずにいるには？</p><svg viewBox="0 0 680 270" role="img" aria-label="管理装置から白という指定が届き、照明の中で3つの素子の色が決まる"></svg>
      <label class="range"><span>時間を進める</span><input type="range" min="0" max="8" value="0"><output></output></label>
      <div class="row"><button type="button" class="btn">順番にずらす</button><button type="button" class="btn">3つとも同じ色にする</button></div><p class="say" aria-live="polite"></p>`;
    const input = this.$<HTMLInputElement>('input'), bs = this.$$('.btn'); let together = false;
    const draw = () => {
      const step = +input.value, c = [0, 1, 2].map((i) => assign(i, step, 3, together)); this.$('output').textContent = `${step + 1}番目`;
      this.$('svg').innerHTML = `<rect x="2" y="85" width="150" height="80" rx="8" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="77" y="118" text-anchor="middle" font-size="15">管理装置</text><text x="77" y="145" text-anchor="middle" font-size="15" font-weight="700">「白」</text>
        <path d="M160 125H226m-12 -9l12 9l-12 9" stroke="var(--ink)" stroke-width="2.5" fill="none"/><rect x="240" y="25" width="438" height="200" rx="14" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><text x="262" y="58" font-size="15" font-weight="700">照明の中</text>
        ${c.map((k, i) => `<circle cx="${325 + i * 135}" cy="125" r="42" fill="${COLORS[k]}"/><text x="${325 + i * 135}" y="200" text-anchor="middle" font-size="15">素子${i + 1}：${NAMES[k]}</text>`).join('')}
        <text x="459" y="258" text-anchor="middle" font-size="15" font-weight="700">全体を混ぜると：${together ? NAMES[c[0]] : '白'}</text>`;
      bs.forEach((b, i) => b.setAttribute('aria-pressed', String(together === (i === 1))));
      this.$('.say').textContent = together ? '3つが同じ色になるので、全体の色も赤、緑、青と変わってしまいます。' : 'どの時刻にも赤、緑、青が1つずつあります。素子の色は入れかわっても、全体は白のままです。届いた情報は「白」だけです。';
    };
    bs.forEach((b, i) => b.addEventListener('click', () => { together = i === 1; draw(); })); input.addEventListener('input', draw); draw();
  }
});
