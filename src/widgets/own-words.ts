import { Widget, define, load, save } from './base.ts';
define('hd-own-words', class extends Widget {
  protected setup() {
    const ta = this.$<HTMLTextAreaElement>('textarea'), key = 'words-' + this.dataset.id;
    ta.value = load(key) ?? '';
    ta.addEventListener('input', () => save(key, ta.value));
    if (this.dataset.recall) {
      const show = () => { const v = load(this.dataset.recall!); if (v) { this.$('.recall').hidden = false; this.$('.recall').textContent = `最初の予想は「${v}」でした。いまも同じ答えですか？`; } };
      show(); ta.addEventListener('focus', show);
    }
    this.$('.go').addEventListener('click', () => { this.$('.answer').hidden = false; this.$('.go').hidden = true; });
    const boxes = this.$$<HTMLInputElement>('input[type=checkbox]');
    this.$('.answer').addEventListener('change', () => {
      const n = boxes.filter((b) => b.checked).length;
      this.$('.score').textContent = n === boxes.length ? 'すべて入っています。もう人に説明できます。' : `${boxes.length}つのうち${n}つ。抜けていたところが、次に読み返す場所です。`;
    });
  }
});
