import { Widget, define } from './base.ts';
/** YouTube の公式動画。押すまで何も読み込まず、画像も複製しない */
define('hd-video', class extends Widget {
  protected setup() {
    const { id = '', title = '' } = this.dataset, link = this.innerHTML;
    this.innerHTML = `<button type="button" class="film"><span aria-hidden="true">▶</span>公式動画を再生する</button>${link}`;
    this.$('.film').addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      f.title = title; f.className = 'film'; f.allowFullscreen = true;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube は参照元が無いと再生を断る
      this.$('.film').replaceWith(f); f.focus();
    });
  }
});
