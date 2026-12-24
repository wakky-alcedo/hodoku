import { Widget, define } from './base.ts';
/** 題名がないと全体がつかめない文章（Bransford & Johnson 1972 の実験をもとに、文章は新しく書いた） */
const text = 'まず、日を選びます。条件が悪いと、いくらがんばってもまとまりません。はじめは小さくてかまいません。向きを変えながら進めると、あとは自然に大きくなります。ただし、欲ばりすぎると動かせなくなるので、手前でやめるのがこつです。同じことをもう一度、今度はひかえめに行います。2つの順番をまちがえると、長くはもちません。仕上げには、身のまわりのものを使います。どんなにうまくいっても、いつかは消えてしまいますが、それでかまいません。';
define('hd-title-first', class extends Widget {
  protected setup() {
    const scale = (name: string, ask: string) => `<p class="ask" style="margin-top:1.5rem">${ask}</p><div class="row" data-scale="${name}">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<button type="button" class="btn" aria-label="7段階の${n}" style="min-width:2.75rem;text-align:center">${n}</button>`).join('')}</div><p class="note">1＝何の話かわからない　7＝場面がはっきり浮かぶ</p>`;
    this.innerHTML = `<p class="ask">次の文章を、1回だけふつうに読んでください。</p><p class="big title" aria-live="polite" hidden>雪だるまの作り方</p><p style="line-height:2">${text}</p>
      <div>${scale('before', '何の話か、どのくらいわかりましたか？')}</div><div class="row"><button type="button" class="btn go" hidden>題名を見る</button></div>
      <div class="second" hidden>${scale('after', '題名を頭に置いて、もう一度読んでください。今度はどうですか？')}</div><p class="say" aria-live="polite" hidden></p>`;
    const go = this.$('.go'), say = this.$('.say');
    let before = 0;
    const pick = (name: string, cb: (n: number) => void) => {
      const bs = this.$$<HTMLButtonElement>(`[data-scale="${name}"] .btn`);
      bs.forEach((b, i) => b.addEventListener('click', () => { bs.forEach((x, j) => x.setAttribute('aria-pressed', String(i === j))); cb(i + 1); }));
    };
    pick('before', (n) => { before = n; if (this.$('.second').hidden) go.hidden = false; });
    go.addEventListener('click', () => {
      go.hidden = true; this.$('.title').hidden = false; this.$('.second').hidden = false;
      this.$$<HTMLButtonElement>('[data-scale="before"] .btn').forEach((b) => { b.disabled = true; });
      this.$('.title').scrollIntoView({ block: 'center' });
    });
    pick('after', (n) => {
      say.hidden = false;
      say.textContent = (n > before ? `${before} から ${n} に上がりました。文章は1文字も変えていません。` : n === before ? `${before} のままでした。題名なしでも、何の話か見当がついていたのかもしれません。` : `${before} から ${n} に下がりました。思っていた場面と、題名がちがっていたのかもしれません。`)
        + '題名があると、「動かせなくなる」のは大きくなりすぎた雪玉、「2つの順番」は胴体と頭、というように、1文ずつの置き場所が決まります。';
    });
  }
});
