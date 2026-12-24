import { C, L, R, T, night, panel, white } from './panel.ts';
/** 壁をなぞるレーザーと、床まで写すカメラ。2つを合わせて、触れた場所と色を決める */
panel('touchpen', () => ({
  ask: 'ペンで一瞬だけ「点」を打つと、読み落とされがち。何で補う？', alt: '描く壁と、その前の床。レーザーとカメラが見る範囲', h: 340,
  ctl: [{ k: 'cam', opts: ['壁だけ写すカメラ', '手前の床まで写すカメラ'] }, { k: 'd', label: 'ペンと壁の間', min: 0, max: 10, v: 7, show: (x) => (x ? `${x * 5}cm` : '触れた') }],
  draw: (v) => {
    const py = 170, wall = 150, tip = wall + v.d * 34, seen = v.cam || v.d <= 1, hit = v.d === 0;
    return [night(340) + R(wall - 16, 40, 16, 250, '#fff') + R(wall - 16, 290, 500, 12, 'var(--sub)') + `<path d="M430 34L${wall} 60V286L${v.cam ? 620 : wall + 36} 288Z" fill="var(--glow-ai)" opacity=".22"/>` + R(414, 18, 34, 22, 'var(--glow-ai)', 'rx="4"') + T(456, 38, 'カメラ', white) + L(`M${wall + 12} 40V286`, 'var(--glow-akane)', 3, 'stroke-dasharray="7 5"') + T(wall + 22, 66, 'レーザー', 'fill="var(--glow-akane)"')
      + L(`M${tip + 6} ${py}H${tip + 90}`, '#fff', 12) + C(tip + 6, py, 9, 'var(--glow-moegi)', seen ? 'stroke="#fff" stroke-width="3"' : 'opacity=".5"') + (hit ? C(wall - 8, py, 14, 'var(--glow-moegi)') : '') + T(100, 180, '壁', `${white} text-anchor="middle"`) + T(560, 326, '床', white),
      hit ? (v.cam ? '触れた場所はレーザーで、ペンの色は、近づいてくる間に見ておいたカメラで分かります。短い点でも、色を間違えません。' : '触れた場所は分かりました。でも、カメラがペンの色を見る時間が短すぎて、色が決まらないことがあります。') : seen ? 'まだ触れていませんが、カメラはもうペンの色と動きを追っています。壁まで近づけてみてください。' : 'カメラの範囲の外なので、ペンが来ることをまだ知りません。'];
  },
}));
