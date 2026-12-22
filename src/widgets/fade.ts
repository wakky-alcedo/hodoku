import { Widget, clamp, define } from './base.ts';
import { litFraction, litPath } from '../lib/moon.ts';
const stages = [
  { name: '具体', text: '暗い部屋で、電球を1つつけ、ボールを手に持って自分のまわりを回します。ボールの明るい部分の形が変わって見えます。家で本当に試せます。' },
  { name: '図', text: '部屋を消して、関係だけを残しました。自分の頭が地球、ボールが月、電球が太陽です。「電球の側が光る」と「手前の半分しか見えない」の2つだけが残っています。' },
  { name: '式', text: '図も消して、角度だけにしました。光って見える割合は (1 − cos θ) ÷ 2。月だけでなく、金星の満ち欠けにも、同じ考え方が使えます。' },
];
define('hd-fade', class extends Widget {
  private a = 1.2; private s = 0;
  protected setup() {
    this.innerHTML = `<div class="row" role="group" aria-label="説明の段階" style="margin-top:0">${stages.map((s, i) => `<button type="button" class="btn" data-s="${i}">${i + 1}　${s.name}</button>`).join('')}</div>
      <svg viewBox="0 0 640 300" style="margin-top:1rem" role="img" aria-label="同じ現象を、部屋の中の実験、図、グラフの3通りで表したもの"></svg>
      <label class="range"><span>回る角度 θ</span><input type="range" min="0" max="360" value="69"><output></output></label><p class="say" aria-live="polite"></p>`;
    this.$('svg').innerHTML = `
      <g class="room"><rect width="640" height="300" rx="10" fill="var(--night)"/><rect y="238" width="640" height="62" rx="10" fill="#6b4f37"/><circle cx="560" cy="130" r="150" fill="var(--moon)" opacity=".13"/><circle cx="560" cy="130" r="80" fill="var(--moon)" opacity=".2"/><path d="M560 0V96" stroke="#8b93a5" stroke-width="3"/><rect x="549" y="92" width="22" height="16" rx="3" fill="#8b93a5"/><circle cx="560" cy="130" r="24" fill="var(--moon)"/>
        <path d="M176 262v-34q0-30 44-30t44 30v34z" fill="#4a6fb5"/><path class="arm" stroke="#e3b08c" stroke-width="13" stroke-linecap="round"/><circle cx="220" cy="150" r="36" fill="#e3b08c"/><path d="M184 146a36 36 0 0 1 72 0q-36-20-72 0z" fill="#3a2c26"/></g>
      <g class="diag"><g stroke="var(--kihada)" stroke-width="2" fill="none">${[70, 150, 230].map((y) => `<path d="M610 ${y}H560m9-5l-9 5l9 5"/>`).join('')}</g><text x="610" y="50" text-anchor="end" font-size="15">光</text><circle cx="220" cy="150" r="105" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 5"/><circle cx="220" cy="150" r="20" fill="var(--ai)"/><text x="220" y="190" text-anchor="middle" font-size="14">見ている人</text></g>
      <g class="ball"><circle r="22" fill="#3b4663"/><path d="M0-22a22 22 0 0 1 0 44z" fill="var(--moon)"/></g>
      <g class="look"><rect x="405" y="156" width="130" height="138" rx="10" fill="var(--card)"/><circle cx="470" cy="215" r="46" fill="var(--night)" stroke="var(--line)"/><path class="seen" transform="translate(470 215)" fill="var(--moon)"/><text x="470" y="284" text-anchor="middle" font-size="14">見える形</text></g>
      <g class="math"><path d="M70 40V240H590" fill="none" stroke="var(--line)" stroke-width="1.5"/><path d="M70 40H590" stroke="var(--line)" stroke-dasharray="3 5"/><g font-size="14"><text x="60" y="45" text-anchor="end">1</text><text x="60" y="245" text-anchor="end">0</text>${[0, 90, 180, 270, 360].map((d) => `<text x="${70 + (d / 360) * 520}" y="264" text-anchor="middle">${d}°</text>`).join('')}<text x="78" y="28">光って見える割合</text><text x="590" y="286" text-anchor="end">θ</text></g>
        <path d="${Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${70 + (i / 120) * 520} ${240 - 200 * litFraction((i / 60) * Math.PI)}`).join('')}" fill="none" stroke="var(--ai)" stroke-width="2.5"/><path class="drop" stroke="var(--sub)" stroke-dasharray="3 4"/><circle class="dot" r="8" fill="var(--ai)" stroke="var(--stage)" stroke-width="2"/></g>`;
    const go = (to: number) => {
      const from = this.s; this.$('.say').textContent = stages[to].text;
      this.$$('[data-s]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === to)));
      void this.tween(900, (t) => { this.s = from + (to - from) * t; this.paint(); });
    };
    this.$$('[data-s]').forEach((b, i) => b.addEventListener('click', () => go(i)));
    const input = this.$<HTMLInputElement>('input');
    input.addEventListener('input', () => { this.a = (+input.value * Math.PI) / 180; this.paint(); });
    go(0);
  }
  private paint() {
    const { a, s } = this, op = (sel: string, v: number) => { this.$(sel).style.opacity = String(clamp(v, 0, 1)); };
    op('.room', 1 - s); op('.diag', 1 - Math.abs(s - 1)); op('.ball', 2 - s); op('.look', Math.min(1, 2 - s)); op('.math', s - 1);
    const x = 220 + 105 * Math.cos(a), y = 150 - 105 * Math.sin(a);
    this.$('.ball').setAttribute('transform', `translate(${x} ${y})`);
    this.$('.arm').setAttribute('d', `M${x > 220 ? 252 : 188} 218L${x} ${y + (y < 200 ? 18 : -8)}`);
    this.$('.seen').setAttribute('d', litPath(a, 40));
    const k = litFraction(a), gx = 70 + (a / (2 * Math.PI)) * 520, gy = 240 - 200 * k;
    this.$('.dot').setAttribute('cx', String(gx)); this.$('.dot').setAttribute('cy', String(gy));
    this.$('.drop').setAttribute('d', `M${gx} ${gy}V240`);
    this.$('output').textContent = `${Math.round((a * 180) / Math.PI)}°`;
  }
});
