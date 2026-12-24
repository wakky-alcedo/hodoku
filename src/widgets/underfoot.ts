import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 水の中の照明の上を歩く。柱と格子の蓋が重さを受け、光は格子を抜ける */
panel('underfoot', () => ({
  ask: '水の中の照明の上を、人が歩けるようにするには？', alt: '横から見た水中の照明。ふたと柱と、上に乗る人', h: 340,
  ctl: [{ k: 'lid', opts: ['ガラスのふた', '格子のふたと柱'] }, { k: 'n', label: '乗る人', min: 0, max: 3, v: 1, show: (x) => `${x}人` }],
  draw: (v) => {
    const broke = !v.lid && v.n > 0, top = 190;
    return [night(340) + R(0, 176, 680, 164, 'var(--glow-ai)', 'opacity=".3"') + L('M0 176H680', 'var(--glow-ai)', 2) + T(14, 168, '水面', white) + R(120, 306, 440, 12, 'var(--sub)') + seq(3).map((i) => { const x = 200 + i * 140; return `<path d="M${x - 14} 288L${x - 60} ${v.lid ? 90 : top}H${x + 60}L${x + 14} 288Z" fill="var(--moon)" opacity=".28"/>` + R(x - 18, 286, 36, 18, 'var(--moon)', 'rx="4"'); }).join('')
      + (v.lid ? seq(4).map((i) => R(124 + i * 140, top, 12, 116, '#fff')).join('') + seq(31).map((i) => R(126 + i * 14, top - 4, 6, 12, '#fff')).join('') + L(`M126 ${top - 4}H552`, '#fff', 3) : L(broke ? `M124 ${top}L320 ${top + 16}M360 ${top + 26}L552 ${top}` : `M124 ${top}H552`, '#fff', 6, 'opacity=".55"') + R(124, top, 8, 116, '#fff', 'opacity=".5"') + R(546, top, 8, 116, '#fff', 'opacity=".5"'))
      + seq(v.n).map((i) => { const x = 270 + i * 74, y = broke ? 24 : 0; return C(x, 92 + y, 13, 'var(--glow-akane)') + L(`M${x} ${106 + y}V${150 + y}L${x - 10} ${184 + y}M${x} ${150 + y}L${x + 10} ${184 + y}`, 'var(--glow-akane)', 8); }).join(''),
      v.lid ? '人の重さは、格子のふたから柱を通って底へ伝わります。光は格子の目を抜けるので、足もとから明るくなります。並べれば、水の上の道になります。' : broke ? 'ガラスのふたは、人の重さで割れるおそれがあります。' : '光はよく通ります。人が乗るとどうなるでしょうか。'];
  },
}));
