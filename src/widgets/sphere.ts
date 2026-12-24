import { C, L, R, T, night, panel, seq, white } from './panel.ts';
/** 球の中のどこに立つか。床と支えが隠す映像の割合を角度で数える */
panel('sphere', () => ({
  ask: '球の内側ぜんぶに映像を映します。人をどう支えれば、足もとまで見える？', alt: '横から見た球形のスクリーンと、中で人を支えるもの', h: 350,
  ctl: [{ k: 'how', opts: ['床と柱', 'ガラスの台', '張った網'] }],
  draw: (v) => {
    const hide = [150, 62, 14][v.how], a = (d: number) => (d * Math.PI) / 180, p = (d: number, r: number) => `${(340 + r * Math.sin(a(d))).toFixed(1)} ${(180 + r * Math.cos(a(d))).toFixed(1)}`;
    const floor = v.how === 0 ? R(200, 226, 280, 14, 'var(--sub)') + R(325, 240, 30, 90, 'var(--sub)') : v.how === 1 ? R(215, 226, 250, 14, '#fff', 'opacity=".35"') + L('M230 240L250 300M450 240L430 300M340 240V326', 'var(--sub)', 8) : L('M202 226H478', '#fff', 2) + seq(24).map((i) => C(206 + i * 11.7, 226, 1.8, '#fff')).join('');
    return [night(350) + C(340, 180, 150, 'none', 'stroke="var(--glow-ai)" stroke-width="12"') + seq(40).map((i) => { const d = i * 9; const h = Math.min(d, 360 - d) < hide / 2; return C(340 + 150 * Math.sin(a(d)), 180 + 150 * Math.cos(a(d)), 4, h ? 'var(--sub)' : 'var(--moon)'); }).join('')
      + `<path d="M340 200L${p(-hide / 2, 144)}A144 144 0 0 0 ${p(hide / 2, 144)}Z" fill="#000" opacity=".45"/>` + floor + C(340, 176, 11, '#fff') + L('M340 188V212L328 226M340 212L352 226M340 196L324 206M340 196L356 206', '#fff', 5) + T(510, 50, '球形の画面', white) + T(20, 330, `隠れる幅 およそ${hide}度`, white),
      ['下の映像は、床と柱にさえぎられます。', '透けていても、大勢を支えるには厚いガラスと頑丈な支えが要り、それが映像の前に入ります。', '網を球の中にぴんと張ると、支えの柱が要りません。目のあいだから、足もとの映像まで見えます。'][v.how] + '角度は、この図の形で数えた目安です。'];
  },
}));
