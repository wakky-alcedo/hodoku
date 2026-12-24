import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 暗い通路を歩くうちに目が慣れる。慣れ方は説明用の簡単な式 */
panel('passage', () => ({
  ask: '暗い作品の前に、どれだけ歩いてもらえば目が慣れる？', alt: '上は通路、下は作品がどれだけ見えるか', h: 330,
  ctl: [{ k: 'm', label: '通路の長さ', min: 0, max: 160, step: 10, v: 10, show: (x) => `${x}m` }, { k: 'col', opts: ['白い照明', '色のついた照明'] }],
  draw: (v) => {
    const sec = v.m / 1.3, see = 1 - Math.exp(-sec / 45), w = 20 + v.m * 2.6, hue = v.col ? 'var(--glow-akane)' : '#fff';
    return [night(330) + R(20, 50, w, 80, '#000', 'opacity=".5"') + seq(Math.floor(v.m / 10)).map((i) => C(36 + i * 26, 62, 5, hue) + C(36 + i * 26, 62, 15, hue, 'opacity=".18"')).join('') + C(20 + w - 14, 96, 8, '#fff') + L(`M${20 + w - 14} 105V122`, '#fff', 5)
      + L(`M${28 + w} 44V136`, 'var(--moon)', 3) + T(Math.min(w + 40, 520), 100, '作品の部屋', 'fill="var(--moon)"')
      + T(20, 176, '部屋に入ったときの見え方', white) + R(20, 190, 640, 120, '#000') + seq(60).map((i) => { const f = ((i * 37) % 60) / 60; return C(40 + ((i * 211) % 601), 204 + ((i * i * 31) % 95), 2.5 + (i % 3), i % 2 ? 'var(--glow-moegi)' : 'var(--glow-ai)', `opacity="${Math.max(0, Math.min(1, (see - f * 0.8) * 2.4)).toFixed(2)}"`); }).join(''),
      `歩くのに約${Math.round(sec)}秒。` + (v.m >= 80 ? '待たされる感じを出さずに、暗さに慣れる時間が取れました。' : '部屋に入った直後は、弱い光がまだ見えません。') + (v.col ? '通路の光に色がついているので、目はその色にも慣れます。' : '白い光では、暗さには慣れても、色への慣れは起きません。') + '公報の条件は、80m以上の通路と、白に分類されない色の光です。'];
  },
}));
