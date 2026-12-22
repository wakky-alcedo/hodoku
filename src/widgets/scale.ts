import { Widget, define } from './base.ts';
const fmt = (b: number): string => { const u = ['バイト', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']; let i = 0; while (b >= 1000 && i < u.length - 1) { b /= 1000; i++; } return `${b < 10 && i ? b.toFixed(1) : Math.round(b).toLocaleString('ja-JP')} ${u[i]}`; };
define('hd-scale', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">量子ビットを増やすと、覚えておく矢印の数はどう増える？</p><svg viewBox="0 0 640 170" role="img" aria-label="矢印の数を点の数で表した図"></svg><label class="range"><span>量子ビットの数</span><input type="range" min="1" max="60" value="3"><output></output></label><div class="cols" style="margin-top:1rem"><p>矢印（振幅）の数<br><span class="big n"></span></p><p>ふつうのコンピュータで全部覚えるには<br><span class="big m"></span></p><p>1回測って読み出せるのは<br><span class="big r"></span></p></div><p class="note">1つの振幅を16バイト（複素数を倍精度で表した大きさ）として計算しています。</p>`;
    const input = this.$<HTMLInputElement>('input');
    const draw = () => {
      const n = +input.value, N = 2 ** n, shown = Math.min(N, 1024), cols = shown <= 64 ? 16 : 64, step = 640 / cols, r = shown <= 64 ? 7 : 3.2, rows = Math.ceil(shown / cols), sy = Math.min(step, 160 / rows);
      this.$('svg').innerHTML = Array.from({ length: shown }, (_, i) => `<circle cx="${(i % cols) * step + step / 2}" cy="${Math.floor(i / cols) * sy + sy / 2}" r="${r}" fill="var(--ai)"/>`).join('') + (N > 1024 ? `<rect x="150" y="58" width="340" height="50" rx="8" fill="var(--card)"/><text x="320" y="89" text-anchor="middle" font-size="16">これ以上は点が細かすぎて描けません</text>` : '');
      this.$('output').textContent = `${n} 個`; this.$('.n').textContent = `${N.toLocaleString('ja-JP')} 本`; this.$('.m').textContent = fmt(16 * N); this.$('.r').textContent = `0 か 1 が ${n} 個`;
    };
    input.addEventListener('input', draw); draw();
  }
});
