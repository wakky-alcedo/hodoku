import { Widget, define } from './base.ts';
const N = 12;
/** 器を回した向きに、まわりの光が流れる。回転を測れないと、向きは分からない */
define('hd-glass', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">器を回すと、まわりの光はどちらへ流れる？</p><svg viewBox="0 0 680 320" role="img" aria-label="上から見た器と、まわりに並ぶ12個の照明"></svg>
      <div class="row"><button type="button" class="btn go">時計回りに回す</button><button type="button" class="btn go">反時計回りに回す</button></div>
      <div class="row"><label><input type="checkbox" checked> 回る速さ（角速度）も測る</label></div><p class="say" aria-live="polite">どちらかに回してください。</p>`;
    const gyro = this.$<HTMLInputElement>('input'), say = this.$('.say');
    const draw = (turn: number, head: number | null, all: boolean) => {
      this.$('svg').innerHTML = Array.from({ length: N }, (_, i) => {
        const a = (i / N) * 2 * Math.PI - Math.PI / 2; let o = all ? 1 : 0;
        if (head !== null) { const d = Math.abs(((i - head) % N + N * 1.5) % N - N / 2); o = Math.max(0, 1 - d / 3); }
        return `<circle cx="${340 + 235 * Math.cos(a)}" cy="${160 + 130 * Math.sin(a)}" r="17" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><circle cx="${340 + 235 * Math.cos(a)}" cy="${160 + 130 * Math.sin(a)}" r="17" fill="var(--kihada)" opacity="${o}"/>`;
      }).join('') + `<g transform="rotate(${turn} 340 160)"><circle cx="340" cy="160" r="56" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><circle cx="340" cy="160" r="42" fill="var(--ai-soft)"/><path d="M340 160V106" stroke="var(--ai)" stroke-width="7" stroke-linecap="round"/></g>`;
    };
    this.$$('.go').forEach((b, i) => b.addEventListener('click', async () => {
      const dir = i ? -1 : 1, g = gyro.checked;
      say.textContent = g ? `器が${i ? '反時計回り' : '時計回り'}に回ったことを、無線で知らせます。` : '器が動いたことを、無線で知らせます。';
      if (await this.tween(3600, (t) => draw(dir * 360 * t, g ? dir * N * t : null, !g && t > 0.1))) say.textContent = g ? '光は、器を回したのと同じ向きに流れました。速さだけでなく向きが届くので、手の動きに対応させられます。' : '動いたことは分かっても、どちらへ回ったかは届きません。できるのは、つけるか消すかくらいです。';
    }));
    draw(0, null, false);
  }
});
