import { L, R, T, night, panel, white } from './panel.ts';
/** 小さい車輪と太いモーター。軸を傾けると、歯車なしで車輪が床に届く */
panel('drive', () => ({
  ask: '太いモーターに小さい車輪。歯車を使わずに、車輪を床に届かせるには？', alt: '走る装置を正面から見た図。モーターの傾きと車輪、床', h: 330,
  ctl: [{ k: 'deg', label: '軸の傾き', min: 0, max: 80, step: 5, v: 0, show: (x) => `${x}度` }],
  draw: (v) => {
    const a = (v.deg * Math.PI) / 180, MR = 62, WR = 34, len = 96, low = Math.max(len * Math.sin(a) + WR * Math.cos(a), 0), body = Math.max(MR * Math.cos(a) + 34 * Math.sin(a), 0), base = 288, cy = base - Math.max(low, body), touch = low >= body - 0.5;
    const half = (s: number) => `<g transform="translate(${340 + s * 40} ${cy}) scale(${s} 1) rotate(${v.deg})">` + R(-34, -MR, 68, MR * 2, 'var(--glow-ai)', 'rx="8"') + R(34, -5, len - 34, 10, 'var(--sub)') + R(len - 12, -WR, 24, WR * 2, 'var(--moon)', 'rx="7"') + '</g>';
    return [night(330) + L(`M40 ${base}H640`, '#fff', 3) + R(250, cy - MR - 20, 180, 14, 'var(--sub)', 'rx="6"') + half(1) + half(-1) + T(340, 316, '床', `${white} text-anchor="middle"`) + T(20, 34, 'モーター', 'fill="var(--glow-ai)"') + T(150, 34, '車輪', 'fill="var(--moon)"'),
      touch ? '車輪が床に届き、モーターは浮きました。軸の先に車輪を直接付けられるので、歯車の音がしません。公報は、床と軸の角度は45〜60度が特によいとしています。' : 'モーターのほうが車輪より太いので、本体が床につかえて走れません。歯車を足せば届きますが、回る音が出ます。'];
  },
}));
