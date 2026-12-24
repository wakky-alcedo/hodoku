import { spot, wordGap } from '../lib/patent-demos.ts';
import { Widget, define } from './base.ts';
import { GLOWS, L, T, night, white } from './panel.ts';
const WORDS = ['ひまわり', 'ひまつり', 'まわりみち', 'ひるま', 'かみなり', 'ひだまり', 'あさがお', 'ともだち'];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
/** 打ちまちがえた言葉に近い言葉を、文字の並ぶ位置だけで探す */
define('hd-distance', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask">打ちまちがえた言葉に近いものを探します。書きかえて試してみて。</p><label class="range"><span>言葉</span><input type="text" value="ひわまり" maxlength="8" lang="ja" style="min-width:0;padding:.4rem .6rem;border:1.5px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit"></label><svg style="margin-top:1rem" viewBox="0 0 680 230" role="img" aria-label="入力した言葉と、いちばん近い言葉の、文字の位置"></svg><p class="say" aria-live="polite"></p><ol class="rank"></ol>`;
    const input = this.$<HTMLInputElement>('input'), svg = this.$('svg'), draw = () => {
      const w = input.value.trim() || 'ひ', rank = WORDS.map((x) => [x, wordGap(w, x)] as const).sort((a, b) => a[1] - b[1]), best = rank[0][0], a = [...w], b = [...best], x = (i: number, n: number) => 90 + spot(i, n) * 500;
      svg.innerHTML = night(230) + L('M90 60H590M90 170H590', 'var(--sub)', 2) + a.map((c, i) => { const js = b.flatMap((y, j) => (y === c ? [j] : [])).sort((p, q) => Math.abs(spot(p, b.length) - spot(i, a.length)) - Math.abs(spot(q, b.length) - spot(i, a.length))); return js.length ? L(`M${x(i, a.length)} 74L${x(js[0], b.length)} 146`, GLOWS[i % 4], 3) : T(x(i, a.length), 104, '無い', 'fill="var(--glow-akane)" text-anchor="middle"'); }).join('')
        + a.map((c, i) => T(x(i, a.length), 52, esc(c), `${white} text-anchor="middle" font-weight="700"`)).join('') + b.map((c, i) => T(x(i, b.length), 200, c, `${white} text-anchor="middle" font-weight="700"`)).join('');
      this.$('.rank').innerHTML = rank.slice(0, 4).map(([t, d]) => `<li>${t}　${d.toFixed(2)}</li>`).join('');
      this.$('.say').textContent = `いちばん近いのは「${best}」です。先頭を0、末尾を1として文字の位置を数にし、同じ文字どうしのずれを2乗して足しました。相手に無い文字は1と数えます。`;
    };
    input.addEventListener('input', draw); draw();
  }
});
