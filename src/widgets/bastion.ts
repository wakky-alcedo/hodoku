import { L, R, T, night, panel, white } from './panel.ts';
/** 個人情報などに触れる入口と、ふだんの入口を分ける */
panel('bastion', () => ({
  ask: '守るべきデータへの出入りを、権限の設定ミスがあっても見張れる形にするには？', alt: '利用者から2つの入口を通って、2種類のデータへ進む道', h: 340,
  ctl: [{ k: 'role', label: '管理者が専用の役割を渡す', on: false }, { k: 'to', opts: ['ふつうのデータへ', '特定データへ'] }],
  draw: (v) => {
    const ok = v.to === 0 || v.role, path = v.role ? 'M110 170Q180 100 262 92H400' : 'M110 170Q180 240 262 252H400', end = v.to ? (ok ? 'Q460 92 520 92' : 'L450 220') : v.role ? 'Q470 110 520 240' : 'Q460 252 520 252', box = (x: number, y: number, w: number, s: string, c: string, on: number | boolean) => R(x, y, w, 64, c, `rx="8" opacity="${on ? 1 : 0.35}"`) + T(x + w / 2, y + 40, s, 'fill="#111" text-anchor="middle"');
    return [night(340) + L(path + end, ok ? 'var(--glow-moegi)' : 'var(--glow-akane)', 5) + box(20, 138, 100, '利用者', '#fff', 1) + box(250, 60, 160, '特定用の入口', 'var(--moon)', v.role) + box(250, 220, 160, 'ふだんの入口', 'var(--glow-ai)', !v.role) + box(510, 60, 150, '特定データ', 'var(--moon)', v.to) + box(510, 220, 150, 'ふつう', 'var(--glow-ai)', !v.to) + (ok ? '' : L('M438 196l28 28M466 196l-28 28', 'var(--glow-akane)', 6)) + T(20, 34, '入口＝踏み台サーバ', white),
      ok ? (v.role ? '専用の役割をもらった人だけが、特定用の入口につながります。ここを通った記録を見れば、だれが触れたかを追えます。' : 'ふだんの入口からは、個人の情報などを含まないデータにだけ届きます。') : '専用の役割がないので、つながるのは「ふだんの入口」だけ。そこから特定データへ行く道は、はじめから用意されていません。'];
  },
}));
