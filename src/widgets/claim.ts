import { Widget, define } from './base.ts';
import { coversAll, mistakes, type Case, type Claim } from '../lib/claim.ts';
/** どの特許にも使う。請求項と品物は ClaimReader.astro から受け取る */
define('hd-claim', class extends Widget {
  protected setup() {
    const claim: Claim = JSON.parse(this.dataset.claim!), cases: Case[] = JSON.parse(this.dataset.cases!);
    const title = this.$('.ask').textContent!;
    this.innerHTML = `<p class="ask"></p><div class="row" style="margin-top:0" role="group" aria-label="くらべる品物"></div><p class="desc"></p><ul></ul><div class="row"><button type="button" class="btn go">答え合わせ</button></div><p class="say" aria-live="polite"></p>`;
    this.$('.ask').textContent = title;
    const tabs = this.$('.row'), list = this.$('ul'), say = this.$('.say'), go = this.$<HTMLButtonElement>('.go');
    const marked = new Set<string>(), solved = new Set<number>();
    let k = 0, open = false;
    const el = (tag: string, text: string, cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
    const buttons = cases.map((c, i) => {
      const b = el('button', c.name, 'btn') as HTMLButtonElement; b.type = 'button';
      b.addEventListener('click', () => { k = i; open = false; marked.clear(); draw(); });
      tabs.append(b); return b;
    });
    const draw = () => {
      const c = cases[k];
      buttons.forEach((b, i) => { b.setAttribute('aria-pressed', String(i === k)); b.textContent = (solved.has(i) ? '✓ ' : '') + cases[i].name; });
      this.$('.desc').textContent = c.desc;
      list.replaceChildren(...claim.parts.map((p) => {
        const li = el('li', ''), off = marked.has(p.id), lacks = p.id in c.lacks;
        const b = el('button', off ? 'ない' : 'ある', 'btn') as HTMLButtonElement;
        b.type = 'button'; b.disabled = open; b.setAttribute('aria-label', `${p.id} ${p.plain}：${off ? 'ない' : 'ある'}`);
        if (open) b.classList.add(off === lacks ? 'right' : 'miss');
        b.addEventListener('click', () => { if (off) marked.delete(p.id); else marked.add(p.id); draw(); list.querySelectorAll<HTMLButtonElement>('.btn')[claim.parts.indexOf(p)].focus(); });
        li.append(el('b', p.id), el('span', p.plain), b, el('small', `原文：${p.text}`));
        if (open && (lacks || off)) li.append(el('p', lacks ? `ない。${c.lacks[p.id]}` : 'これは、そろっています。', 'why'));
        return li;
      }));
      go.hidden = open;
      if (!open) { say.textContent = '品物に無い要素を「ない」に変えてから、答え合わせをしてください。'; return; }
      const miss = mistakes(claim, c.lacks, marked).length;
      say.textContent = (miss ? `${miss}か所ちがいました。` : 'すべて合っています。') + (coversAll(claim, c.lacks)
        ? `要素が全部そろっているので、文言どおりに読めば請求項${claim.n}に当てはまります。`
        : `欠けている要素があるので、文言どおりに読めば請求項${claim.n}には当てはまりません。`);
    };
    go.addEventListener('click', () => { open = true; solved.add(k); draw(); });
    draw();
  }
});
