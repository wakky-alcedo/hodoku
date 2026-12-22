import { Widget, define } from './base.ts';
const R = [58, 112], F = [196, 112], B = [116, 114], S = [96, 58], H = [168, 54];
const line = (...p: number[][]) => `<path d="M${p.map((q) => q.join(' ')).join('L')}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const chain = (a: number[], b: number[]) => `<path d="M${a[0]} ${a[1] - 9}L${b[0]} ${b[1] - 9}M${a[0]} ${a[1] + 9}L${b[0]} ${b[1] + 9}" stroke="var(--akane)" stroke-width="2.5"/><circle cx="${a[0]}" cy="${a[1]}" r="9" fill="none" stroke="var(--akane)" stroke-width="2.5"/><circle cx="${b[0]}" cy="${b[1]}" r="9" fill="none" stroke="var(--akane)" stroke-width="2.5"/>`;
const base = [R, F].map((c) => `<circle cx="${c[0]}" cy="${c[1]}" r="38" fill="none" stroke="var(--sub)" stroke-width="5"/>`).join('')
  + line([84, 56], [108, 56]) + line(H, [165, 40], [182, 38]) + line([B[0], B[1]], [B[0] + 16, B[1] + 18]) + line([B[0] + 9, B[1] + 19], [B[0] + 24, B[1] + 19]);
const frame = line(S, B) + line(S, H) + line(B, H) + line(S, R) + line(B, R) + line(H, F);
const bikes = [
  { art: base + frame + chain(B, F), reply: 'この自転車では、チェーンが前の車輪につながっています。ハンドルを切ると前輪の向きが変わるので、チェーンがねじれて外れてしまいます。' },
  { art: base + line(S, B) + line(S, H) + line(R, F) + line(H, F) + line(S, R) + chain(B, R), reply: 'この自転車では、フレームが前後の車輪の軸を直接つないでいます。前輪が固定されるので、ハンドルを切れません。' },
  { art: base + frame + chain(B, R), ok: true, reply: '正解です。チェーンはペダルと後輪だけをつなぎ、前輪はハンドルと一緒に回れるようになっています。' },
  { art: base + frame + chain(R, F), reply: 'この自転車では、チェーンが前後の車輪をつないでいて、ペダルにつながっていません。こいでも進みません。' },
];
define('hd-bike', class extends Widget {
  protected setup() {
    const scale = (name: string) => `<div class="row" data-scale="${name}">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<button type="button" class="btn" aria-label="7段階の${n}" style="min-width:2.75rem;text-align:center">${n}</button>`).join('')}</div><p class="note">1＝まったく説明できない　7＝仕組みを完全に説明できる</p>`;
    this.innerHTML = `<div data-step="1"><p class="ask">自転車がどんなつくりか、どのくらい説明できますか？</p>${scale('before')}</div>
      <div data-step="2" hidden><p class="ask">では、ちゃんと走れる自転車はどれですか？（赤い線がチェーンです）</p><div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))">${bikes.map((b, i) => `<button type="button" class="btn pick" aria-label="自転車 ${'ABCD'[i]}"><svg viewBox="0 0 254 160" fill="none" aria-hidden="true">${b.art}</svg></button>`).join('')}</div><p class="say" aria-live="polite" hidden></p></div>
      <div data-step="3" hidden><p class="ask">もう一度聞きます。テストを受ける前、あなたは自転車のつくりを本当はどのくらい説明できたと思いますか？</p>${scale('after')}</div>
      <p class="say result" aria-live="polite" hidden></p>`;
    const step = (n: number) => this.$(`[data-step="${n}"]`);
    let before = 0;
    const pick = (name: string, cb: (n: number) => void) => {
      const bs = this.$$<HTMLButtonElement>(`[data-scale="${name}"] .btn`);
      bs.forEach((b, i) => b.addEventListener('click', () => { bs.forEach((x, j) => x.setAttribute('aria-pressed', String(i === j))); cb(i + 1); }));
    };
    pick('before', (n) => { before = n; step(2).hidden = false; });
    const cards = this.$$<HTMLButtonElement>('.pick');
    cards.forEach((c, i) => c.addEventListener('click', () => {
      cards.forEach((x, j) => { x.disabled = true; if (bikes[j].ok) x.classList.add('right'); else if (i === j) x.classList.add('miss'); });
      const say = this.$('[data-step="2"] .say'); say.hidden = false; say.textContent = bikes[i].reply; step(3).hidden = false;
    }));
    pick('after', (n) => {
      const r = this.$('.result'); r.hidden = false;
      r.textContent = n < before ? `${before} から ${n} に下がりました。下がったぶんが「わかったつもり」です。`
        : n === before ? `${before} のまま変わりませんでした。自転車のことは、本当に知っていたようです。冷蔵庫やファスナーでも試してみてください。`
        : `${before} から ${n} に上がりました。思っていたより知っていたようです。冷蔵庫やファスナーでも試してみてください。`;
    });
  }
});
