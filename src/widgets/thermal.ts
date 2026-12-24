import { C, L, T, night, panel, seq, white } from './panel.ts';
/** 上から見て同じ丸い器。温度を見れば、お茶かアイスかが分かる */
panel('thermal', () => ({
  ask: '暗い所で上から見ると、茶碗もアイスの器も同じ丸。どう見分ける？', alt: '左はふつうのカメラ、右は温度のカメラで見た器', h: 330,
  ctl: [{ k: 'in', opts: ['お茶', 'アイス'] }, { k: 'min', label: '出してからの時間', min: 0, max: 10, v: 0, show: (x) => `${x}分` }, { k: 'auto', label: '分け目の温度を自動で直す', on: true }],
  draw: (v) => {
    const room = 24, temp = v.in ? room - 30 * Math.exp(-v.min * 0.16) : room + 44 * Math.exp(-v.min * 0.28), line = v.auto ? 24 : 40, hot = temp > line, right = hot === !v.in, h = Math.max(0, Math.min(1, (temp + 6) / 74)), col = `rgb(${Math.round(90 + h * 165)} ${Math.round(165 - Math.abs(h - 0.45) * 60)} ${Math.round(255 - h * 165)})`;
    return [night(330) + T(150, 34, 'ふつうのカメラ', `${white} text-anchor="middle"`) + C(150, 165, 94, 'none', 'stroke="var(--sub)" stroke-width="10"') + C(150, 165, 86, '#fff', 'opacity=".08"') + T(430, 34, '温度のカメラ', `${white} text-anchor="middle"`) + C(430, 165, 94, 'none', 'stroke="var(--sub)" stroke-width="10"') + C(430, 165, 86, col) + T(430, 172, `${Math.round(temp)}度`, 'fill="#111" text-anchor="middle" font-weight="700"')
      + T(430, 306, `判定：${hot ? 'お茶' : 'アイス'}`, `fill="${right ? 'var(--glow-moegi)' : 'var(--glow-akane)'}" text-anchor="middle"`) + seq(3).map((i) => right ? L(hot ? `M${116 + i * 34} 236q-10 -30 0 -60t0 -60` : `M${110 + i * 40} 120v90M${88 + i * 40} 142l44 44M${132 + i * 40} 142l-44 44`, hot ? 'var(--glow-moegi)' : 'var(--glow-ai)', 4, 'opacity=".9"') : '').join('') + T(150, 306, '映す映像', `${white} text-anchor="middle"`) + L('M560 60V270', 'var(--sub)', 8) + C(560, 270 - h * 210, 9, col) + L(`M546 ${270 - ((line + 6) / 74) * 210}H574`, '#fff', 3) + T(584, 276 - ((line + 6) / 74) * 210, '分け目', white),
      right ? `器の形は同じでも、${hot ? '分け目より温かい' : '分け目より冷たい'}ので${hot ? 'お茶' : 'アイス'}と分かり、それに合う映像を映せます。` + (v.auto ? '時間がたって温度が変わる分は、分け目のほうを直して合わせます。' : '時間を進めても、当たりつづけるでしょうか。') : `冷めてきたお茶が、決めた分け目（${line}度）を下回り、アイスと間違えました。分け目を自動で直す必要があります。`];
  },
}));
