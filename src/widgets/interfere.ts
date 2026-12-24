import { Widget, define } from './base.ts';
/** 0 から出発して H を2回。出口ごとに、2本の道の分を足し算で見せる。flip は途中で 1 の符号を逆にする */
type Mode = 'coin' | 'q' | 'flip';
const info: Record<Mode, { name: string; ask: string; say: string }> = {
  coin: { name: '硬貨を2回投げる', ask: '硬貨：道ごとの確率を足す', say: 'どの道の確率も、2分の1を2回かけて25%。出口には道が2本ずつ着くので、どちらも50%です。確率はマイナスにならないので、道が増えれば必ず増えます。' },
  q: { name: '量子ビットに H を2回', ask: '量子ビット：道ごとの振幅を足してから、2乗する', say: '出口 1 では、0.5 と −0.5 が打ち消し合って 0 になりました。必ず 0 が出ます。' },
  flip: { name: 'H のあいだで、1 の符号を逆にする', ask: '途中で 1 の振幅の符号を逆にしてから、2回目の H をかける', say: '下の道の分だけ、符号が逆になりました。今度は出口 0 で打ち消し合い、必ず 1 が出ます。' },
};
define('hd-interfere', class extends Widget {
  protected setup() {
    const modes = Object.keys(info) as Mode[];
    this.innerHTML = `<p class="ask"></p><div class="row" style="margin-top:0" role="group" aria-label="くらべるもの">${modes.map((m) => `<button type="button" class="btn" data-m="${m}">${info[m].name}</button>`).join('')}</div>
      <svg viewBox="0 0 460 416" style="max-width:36rem;margin:1rem auto 0" role="img" aria-label="0から出発し、途中で0か1を通り、最後に0か1に着く2本の道と、出口ごとの足し算"></svg><p class="say" aria-live="polite"></p>`;
    const node = (x: number, y: number, t: string) => `<circle cx="${x}" cy="${y}" r="19" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17">${t}</text>`;
    const num = (v: number, coin: boolean) => coin ? `${Math.round(v * 100)}%` : String(v).replace('-', '−');
    const draw = (m: Mode) => {
      const coin = m === 'coin', low = m === 'flip' ? -1 : 1, Z = 320, K = 78, c = coin ? 'var(--sub)' : 'var(--ai)';
      const exits = coin ? [[0.25, 0.25], [0.25, 0.25]] : [[0.5, 0.5 * low], [0.5, -0.5 * low]];
      const panel = (v: number[], e: number) => {
        const x0 = 8 + e * 232, sum = v[0] + v[1], p = coin ? sum : sum * sum;
        return `<text x="${x0}" y="206" font-size="15" font-weight="700">出口 ${e}：確率 ${Math.round(p * 100)}%</text><path d="M${x0} ${Z}h212" stroke="var(--sub)" stroke-width="1.5"/>${[...v, sum].map((a, i) => { const x = x0 + 34 + i * 72, h = Math.abs(a) * K; return `<rect x="${x - 22}" y="${a >= 0 ? Z - h : Z}" width="44" height="${h}" rx="4" fill="${a < 0 ? 'var(--akane)' : 'var(--ai)'}"/><text x="${x}" y="${a >= 0 ? Z - h - 8 : Z + h + 19}" text-anchor="middle" font-size="15" font-weight="700">${num(a, coin)}</text><text x="${x}" y="406" text-anchor="middle" font-size="14">${['上の道', '下の道', '足すと'][i]}</text>`; }).join('')}`;
      };
      this.$('svg').innerHTML = `<g fill="none" stroke-width="4" stroke="${c}"><path d="M40 90L200 38H420M200 38L420 142"/><g stroke-dasharray="9 6"><path d="M40 90L200 142L420 38"/><path d="M200 142H420" stroke="${coin ? c : 'var(--akane)'}"/></g></g>
        ${node(40, 90, '0')}${node(200, 38, '0')}${node(200, 142, '1')}${node(420, 38, '0')}${node(420, 142, '1')}
        ${coin ? '' : '<text x="310" y="168" text-anchor="middle" font-size="14">ここだけマイナス</text>'}${m === 'flip' ? '<text x="172" y="168" text-anchor="end" font-size="14">符号を逆に</text>' : ''}
        ${exits.map(panel).join('')}`;
      this.$('.ask').textContent = info[m].ask; this.$('.say').textContent = info[m].say;
      this.$$('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
    };
    this.$$('[data-m]').forEach((b) => b.addEventListener('click', () => draw(b.dataset.m as Mode)));
    draw('coin');
  }
});
