import { Widget, define } from './base.ts';
type Part = { id: string; name: string; verdict: '採用' | '条件つき' | '見送り'; why: string };
const parts: Part[] = [
  { id: 'deco', name: '楽しい飾りの絵や背景の動き', verdict: '見送り', why: '内容と関係のない飾りは、頭の作業台をふさぎます。にぎやかさは理解の助けになりません。' },
  { id: 'predict', name: '図の前に置く、予想の質問', verdict: '採用', why: 'ただ見た人は見なかった人と変わらず、予想してから見た人は理解が深まりました。いちばん安く作れて、よく効く部品です。' },
  { id: 'map', name: '最初に見せる、全体の道すじ', verdict: '採用', why: '何の話かわからないまま読むと、1文ずつは読めても、全体がつかめません。節ごとの「いまどこか」と組にして使います。' },
  { id: 'scroll', name: 'スクロールに合わせて勝手に進む図', verdict: '見送り', why: '紙芝居のように一段ずつ進む形のほうが、内容の理解はよかったという実験があります。読む速さと図の速さがずれるのも困ります。' },
  { id: 'free', name: 'スライダーを並べた自由な実験場', verdict: '条件つき', why: 'これだけを渡すと「放っておかれた発見」になります。お題と組にしたときだけ置きます。' },
  { id: 'example', name: '数字を入れて解いて見せる手本', verdict: '条件つき', why: '計算や手順がある話では、途中を省かずに1回やって見せると、自分で解けるようになりやすくなります。計算のない話には要りません。' },
  { id: 'task', name: '図につける具体的なお題', verdict: '採用', why: '助けつきの発見は、ほかの教え方を上回りました。何を調べればよいかがわかると、手と頭が一緒に動きます。' },
  { id: 'anim', name: '変化を見せるアニメーション', verdict: '条件つき', why: '平均の効果は小さめです。「どう変わるか」を伝える場所だけで使い、読み手が押したときに動くようにします。' },
  { id: 'fold', name: '折りたたんだ補足', verdict: '採用', why: '初めての人には助けが必要ですが、同じ助けが詳しい人にはじゃまになります。必要な人だけが開けば両立します。' },
  { id: 'recap', name: '全体の道すじに戻るまとめ', verdict: '採用', why: 'とちゅうで見た部品を、最後に1つにつなぎ直します。話題ごとに整理して思い出しやすくなります。' },
  { id: 'words', name: '最後に自分の言葉で書く欄', verdict: '採用', why: '自分で説明することの効果は、今回調べたまとめの中でも大きいものでした。わかったつもりにも自分で気づけます。' },
];
const good = ['map', 'predict', 'free', 'example', 'task', 'anim', 'fold', 'recap', 'words'];
define('hd-site-builder', class extends Widget {
  protected setup() {
    const on = new Set<string>(['deco', 'scroll', 'free']);
    this.innerHTML = `<p class="ask">ありがちな「動く解説ページ」を用意しました。部品を出し入れして、効くページに作りかえてください。</p><div class="cols"><div class="choices">${parts.map((p) => `<button type="button" class="btn" data-p="${p.id}">${p.name}</button>`).join('')}</div><svg viewBox="0 0 300 560" style="max-width:22rem;margin-inline:auto" role="img" aria-label="組み立て中のページの見取り図"></svg></div><p class="say" aria-live="polite">部品を押すと、出し入れできます。</p><div class="row"><button type="button" class="btn go">このページを見てもらう</button></div>`;
    const say = this.$('.say');
    const draw = () => {
      let y = 58; const has = (k: string) => on.has(k), out: string[] = [];
      const lines = (n: number) => { for (let i = 0; i < n; i++) { out.push(`<rect x="30" y="${y}" width="${i === n - 1 ? 150 : 240}" height="6" rx="3" fill="var(--line)"/>`); y += 13; } y += 5; };
      const block = (h: number, label: string, fill: string) => { out.push(`<rect x="30" y="${y}" width="240" height="${h}" rx="7" fill="${fill}"/><text x="150" y="${y + h / 2 + 5}" text-anchor="middle" font-size="13">${label}</text>`); y += h + 9; };
      lines(2);
      if (has('predict')) block(36, '予想：どうなると思う？', 'var(--kihada-soft)');
      if (has('map')) block(32, '道すじ：1 → 2 → 3', 'var(--ai-soft)');
      if (has('free') || has('anim') || has('scroll')) block(82, [has('free') && 'さわれる図', has('anim') && '変化の再生', has('scroll') && '自動で進む図'].filter(Boolean).join('＋'), 'var(--ai-soft)');
      if (has('example')) block(32, '手本：数字で1回解く', 'var(--stage)');
      if (has('task')) block(30, 'お題：〇〇をつくってみよう', 'var(--moegi-soft)');
      lines(3);
      if (has('fold')) block(26, '▸ 前提を補う', 'var(--stage)');
      if (has('recap')) block(32, 'まとめ：1 → 2 → 3', 'var(--ai-soft)');
      if (has('words')) block(50, '自分の言葉で説明する', 'var(--kihada-soft)');
      const deco = has('deco') ? Array.from({ length: 20 }, (_, i) => `<circle cx="${(i * 83) % 290 + 5}" cy="${(i * 131) % 540 + 10}" r="${4 + (i % 4) * 2}" fill="var(--${['akane', 'kihada', 'moegi'][i % 3]})" opacity=".75"/>`).join('') : '';
      this.$('svg').innerHTML = `<rect x="8" y="6" width="284" height="548" rx="10" fill="var(--card)" stroke="var(--line)"/><rect x="30" y="28" width="150" height="13" rx="4" fill="var(--ink)"/>${out.join('')}${deco}`;
      this.$$('[data-p]').forEach((b) => { const s = on.has(b.dataset.p!); b.setAttribute('aria-pressed', String(s)); b.textContent = (s ? '✓ ' : '＋ ') + parts.find((p) => p.id === b.dataset.p)!.name; });
    };
    this.$$('[data-p]').forEach((b) => b.addEventListener('click', () => {
      const p = parts.find((q) => q.id === b.dataset.p)!; on.has(p.id) ? on.delete(p.id) : on.add(p.id);
      say.innerHTML = `<b>${p.name}：このサイトでは${p.verdict}</b><br>${p.why}`; draw();
    }));
    this.$('.go').addEventListener('click', () => {
      const bad = ['deco', 'scroll'].filter((k) => on.has(k)), miss = ['map', 'predict', 'task', 'fold', 'recap', 'words'].filter((k) => !on.has(k)), n = (k: string) => `「${parts.find((p) => p.id === k)!.name}」`;
      say.textContent = bad.length ? `まだ${bad.map(n).join('と')}が残っています。内容から目をそらさせていないか、考えてみてください。`
        : on.has('free') && !on.has('task') ? 'さわれる図はありますが、お題がありません。読み手は何を試せばよいか迷いそうです。'
        : miss.length ? `すっきりしました。あとは${n(miss[0])}があると、読み手の頭がもっと動きます。`
        : good.every((k) => on.has(k)) ? 'これが、いま読んでいるこのページの設計図です。' : '効く部品がそろいました。さわれる図、変化の再生、手本は、話の中身に合わせて足してください。';
    });
    draw();
  }
});
