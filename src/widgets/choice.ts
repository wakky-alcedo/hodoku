import { Widget, define, save } from './base.ts';
type Option = { text: string; reply: string; ok?: boolean };
define('hd-choice', class extends Widget {
  protected setup() {
    const opts: Option[] = JSON.parse(this.dataset.options!);
    const hold = 'hold' in this.dataset; // 答えをまだ明かさない（記事の後半で回収する）
    const btns = this.$$<HTMLButtonElement>('.btn'), say = this.$('.say');
    btns.forEach((b, i) => b.addEventListener('click', () => {
      save(this.dataset.id!, opts[i].text);
      say.hidden = false; say.textContent = opts[i].reply;
      btns.forEach((x, j) => {
        x.setAttribute('aria-pressed', String(i === j));
        if (hold) return;
        x.disabled = true;
        if (opts[j].ok) { x.classList.add('right'); x.textContent = '✓ ' + opts[j].text; }
        else if (i === j) x.classList.add('miss');
      });
    }));
  }
});
