import { L, R, T, night, panel, seq, white } from './panel.ts';
/** 凧から伸びる吹流しが、くるくる回れるか。回る金具と、長さをそろえない分かれ紐 */
panel('kite', () => ({
  ask: '吹流しを、紐をからませずに回しつづけるには？', alt: '凧に紐でつないだ筒形の吹流し', h: 320, play: '風を受ける',
  ctl: [{ k: 'swivel', label: '回る金具でつなぐ', on: false }, { k: 'odd', label: '分かれ紐の長さを変える', on: false }],
  draw: (v) => {
    const turn = v.odd ? v.t * 3 : 0, stuck = !v.swivel, a = stuck ? Math.min(turn, 2.4) : turn, twist = stuck ? Math.min(1, turn / 2.4) : 0, off = v.odd ? 16 : 0, cy = 170 + Math.sin(a) * off;
    const cords = seq(4).map((i) => `M330 ${170}Q${365} ${170 + (i - 1.5) * 10 * (1 - twist * 1.7)} 400 ${cy + (i - 1.5) * 22}`).join('');
    return [night(320) + `<path d="M60 170L120 90L180 170L120 250Z" fill="var(--glow-ai)"/>` + L('M180 170H330', '#fff', 2) + (v.swivel ? R(204, 160, 26, 20, 'var(--moon)', 'rx="6"') + T(217, 208, '回る金具', `${white} text-anchor="middle"`) : '') + L(cords, '#fff', 2)
      + `<ellipse cx="400" cy="${cy}" rx="14" ry="42" fill="none" stroke="var(--glow-akane)" stroke-width="4"/>` + seq(6).map((i) => { const p = ((a / (2 * Math.PI) + i / 6) % 1) * 84 - 42; return `<path d="M400 ${cy + p}Q500 ${cy + p * 0.9 + Math.sin(v.t * 4 + i) * 6} 610 ${cy + p * 0.8 + Math.sin(v.t * 4 + 1) * 10}" fill="none" stroke="${i % 2 ? 'var(--glow-akane)' : 'var(--moon)'}" stroke-width="5" opacity=".85"/>`; }).join('') + T(120, 285, '凧', `${white} text-anchor="middle"`) + T(500, 285, '吹流し', `${white} text-anchor="middle"`),
      v.t === 0 ? '条件を選んでから、風を受けてみてください。' : !v.odd ? '紐の長さがそろっているので、口はまっすぐ風を向きます。なびくだけで、回りません。' : stuck ? '口が中心からずれて回りはじめましたが、紐が一緒に回れず、ねじれて止まりました。' : '口の中心がずれているので、風を受けて回ります。回る金具がねじれを逃がすので、止まりません。'];
  },
}));
