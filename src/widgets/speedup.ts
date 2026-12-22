import { Widget, define } from './base.ts';
const time = (s: number): string => s < 1e-6 ? '100万分の1秒未満' : s < 1 ? `${Number((s * 1000).toPrecision(2)).toLocaleString('ja-JP')} ミリ秒` : s < 60 ? `${s.toFixed(0)} 秒` : s < 3600 ? `${(s / 60).toFixed(0)} 分` : s < 86400 ? `${(s / 3600).toFixed(0)} 時間` : s < 3.15e7 ? `${(s / 86400).toFixed(0)} 日` : s < 3.15e11 ? `${Math.round(s / 3.15e7).toLocaleString('ja-JP')} 年` : s < 3.15e15 ? `${Math.round(s / 3.15e11).toLocaleString('ja-JP')} 万年` : `${Math.round(s / 3.15e15).toLocaleString('ja-JP')} 億年`;
define('hd-speedup', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">探す場所を増やしていくと、手間はどう変わる？</p><svg viewBox="0 0 640 206" role="img" aria-label="ふつうの探索とグローバーの探索で必要な回数"></svg><label class="range"><span>探す場所の数 2ⁿ</span><input type="range" min="4" max="80" value="20"><output></output></label><p class="note">棒の長さは桁数（対数）です。どちらも1秒に10億回調べられると仮定しています。いまの量子コンピュータの1回は、これよりずっと遅いので、実際に得になるのはさらに大きな問題からです。</p>`;
    const input = this.$<HTMLInputElement>('input');
    const draw = () => {
      const n = +input.value, N = 2 ** n, rows = [['ふつうに1つずつ探す（平均）', N / 2, 'var(--sub)'], ['グローバーの探索', (Math.PI / 4) * Math.sqrt(N), 'var(--ai)']] as const;
      this.$('output').textContent = `n = ${n}`;
      this.$('svg').innerHTML = rows.map(([name, c, col], i) => { const y = 22 + i * 104; return `<text x="0" y="${y}" font-size="15">${name}</text><text x="640" y="${y}" text-anchor="end" font-size="15" font-weight="700">${time(c / 1e9)}</text><rect x="0" y="${y + 10}" width="640" height="24" rx="4" fill="var(--faint)"/><rect x="0" y="${y + 10}" width="${(640 * Math.log10(c)) / 24}" height="24" rx="4" fill="${col}"/><text x="0" y="${y + 58}" font-size="13">${c < 1e6 ? Math.round(c).toLocaleString('ja-JP') : `約10の${Math.round(Math.log10(c))}乗`} 回</text>`; }).join('');
    };
    input.addEventListener('input', draw); draw();
  }
});
