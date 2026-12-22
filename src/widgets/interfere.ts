import { Widget, arrow, define } from './base.ts';
import { interfere0 } from '../lib/quantum.ts';
/** H → 位相 φ → H。0 と 1 それぞれの出口で、2つの道の矢印を足す */
define('hd-interfere', class extends Widget {
  protected setup() {
    this.innerHTML = `<p class="ask"></p><div class="row" style="margin-top:0" role="group" aria-label="くらべるもの"><button type="button" class="btn" data-m="coin">ふつうの硬貨</button><button type="button" class="btn" data-m="q">量子ビット</button></div>
      <svg viewBox="0 0 680 330" style="margin-top:1rem" role="img" aria-label="0から出発し、まんなかで0か1を通り、最後に0か1に着く道すじ"></svg>
      <label class="range"><span>下の道で矢印を回す角度</span><input type="range" min="0" max="360" step="5" value="0"><output></output></label><p class="say" aria-live="polite"></p>`;
    const input = this.$<HTMLInputElement>('input'), svg = this.$('svg'), modes = this.$$('[data-m]');
    let coin = this.dataset.start === 'coin';
    const node = (x: number, y: number, t: string) => `<circle cx="${x}" cy="${y}" r="21" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18">${t}</text>`;
    const draw = () => {
      const phi = coin ? 0 : (+input.value * Math.PI) / 180, p0 = coin ? 0.5 : interfere0(phi), U = 58;
      // 出口ごとの2本の矢印。上の道はいつも右向き、下の道は φ だけ回り、出口1ではさらに反転する
      const exit = (cx: number, cy: number, sign: number, p: number, name: string) => {
        const x0 = cx, y0 = cy, x1 = x0 + U, dx = U * Math.cos(phi) * sign, dy = -U * Math.sin(phi) * sign;
        const arrows = coin
          ? `<rect x="${x0}" y="${y0 - 9}" width="${U}" height="18" fill="var(--ai)"/><rect x="${x0 + U + 2}" y="${y0 - 9}" width="${U}" height="18" fill="var(--akane)"/>`
          : `${arrow(x0, y0, x1, y0, 'var(--ai)', 4)}${arrow(x1, y0, x1 + dx, y0 + dy, 'var(--akane)', 4)}${Math.hypot(U + dx, dy) > 3 ? `<path d="M${x0} ${y0}L${x1 + dx} ${y0 + dy}" stroke="var(--kihada)" stroke-width="9" opacity=".45" stroke-linecap="round"/>` : ''}`;
        return `${node(410, cy, name)}${arrows}<text x="672" y="${cy - 4}" text-anchor="end" font-size="24" font-weight="700">${Math.round(p * 100)}%</text><text x="672" y="${cy + 23}" text-anchor="end" font-size="13">${name} の確率</text>`;
      };
      svg.innerHTML = `<g fill="none" stroke-width="4"><path d="M50 165L215 80L410 80M215 80L410 250" stroke="var(--ai)"/><path d="M50 165L215 250L410 250M215 250L410 80" stroke="var(--akane)"/></g>${node(50, 165, '0')}${node(215, 80, '0')}${node(215, 250, '1')}
        ${coin ? '' : `<g transform="translate(215 292)">${arrow(0, 0, 24 * Math.cos(phi), -24 * Math.sin(phi), 'var(--akane)', 3)}</g>`}
        ${exit(456, 80, 1, p0, '0')}${exit(456, 250, -1, 1 - p0, '1')}<g font-size="13"><text x="100" y="103" text-anchor="middle">${coin ? '1回目' : '1回目の H'}</text><text x="312" y="60" text-anchor="middle">${coin ? '2回目' : '2回目の H'}</text></g>`;
      input.disabled = coin; this.$('output').textContent = coin ? '—' : `${input.value}°`;
      modes.forEach((m) => m.setAttribute('aria-pressed', String((m.dataset.m === 'coin') === coin)));
      this.$('.ask').textContent = coin ? '硬貨を2回投げる：道ごとの確率を足すだけ' : '量子ビットに H を2回：道ごとの矢印を、つなげて足す';
      const d = +input.value;
      this.$('.say').textContent = coin ? '0 に着く道も 1 に着く道も2本ずつ。1本の道の確率は4分の1なので、どちらも50%です。確率は足すと必ず増えます。'
        : d === 0 || d === 360 ? '出口 0 では2本が同じ向きで強め合い、出口 1 では逆向きで打ち消し合います。必ず 0 が出ます。'
        : d === 180 ? '半回転で、強め合う出口と打ち消し合う出口が入れかわりました。必ず 1 が出ます。'
        : '2本の矢印をつないだ先までの長さ（黄色い帯）が、その出口の振幅です。長さの2乗が確率になります。';
    };
    modes.forEach((m) => m.addEventListener('click', () => { coin = m.dataset.m === 'coin'; draw(); }));
    input.addEventListener('input', draw); draw();
  }
});
