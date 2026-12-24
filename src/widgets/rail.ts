import { AREAS, LOOP, POINT, ZONE, group, run } from '../lib/rail.ts';
import { GLOWS, L, R, T, night, panel, seq, white } from './panel.ts';
/** 道の上の場所（0〜LOOP）を、角の丸い道の座標にする */
const at = (x: number): [number, number] => {
  const p = (((x % LOOP) + LOOP) % LOOP) / LOOP, a = p * 2 * Math.PI - Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
  return [340 + 280 * Math.sign(c) * Math.abs(c) ** 0.75, 160 + 116 * Math.sign(s) * Math.abs(s) ** 0.75];
};
const arc = (a: number, b: number, color: string, w: number, more = '') => L('M' + seq(41).map((i) => at(a + ((b - a) * i) / 40).map((n) => n.toFixed(1)).join(' ')).join('L'), color, w, more);
const car = (x: number, color: string, stop: boolean) => { const [cx, cy] = at(x); return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="${color}"${stop ? ' stroke="#fff" stroke-width="3"' : ''}/>`; };
/** data-mode：group=指定点で並んで順番から行き先を決める、goal=合図で区間の終点を目指す、head=先頭だけ止まって群れを作る */
panel('rail', ({ mode = 'group' }) => mode === 'group' ? {
  ask: '司令塔なしで、装置を3か所の停車エリアに分けて止めるには？', alt: '1本の道に並ぶ装置と、3つの停車エリア', h: 330,
  ctl: [{ k: 's', opts: ['指定点で詰まる', '順番を知る', '分かれて止まる'] }, { k: 'n', label: '装置の数', min: 3, max: 9, v: 7, show: (x) => `${x}台` }],
  draw: (v) => {
    const per = 3, cars = seq(v.n).map((i) => { const g = group(i, per), k = i % per; return v.s < 2 ? [214 - i * 24, 90, g] : [640 - g * 150 - k * 28, 230, g]; });
    return [night(330) + L('M10 90H640', 'var(--sub)', 10) + L('M640 90Q672 90 672 160T640 230H250', 'var(--sub)', 10) + seq(3).map((g) => R(570 - g * 150, 212, 88, 36, 'none', `rx="8" stroke="${GLOWS[g]}" stroke-width="3"`) + T(614 - g * 150, 282, ['1つ目', '2つ目', '3つ目'][g], `fill="${GLOWS[g]}" text-anchor="middle"`)).join('')
      + L('M232 60V120', '#fff', 4) + T(242, 66, '指定点', white) + cars.map(([x, y, g], i) => `<circle cx="${x}" cy="${y}" r="11" fill="${v.s ? GLOWS[g] : '#fff'}"/>` + (v.s === 1 ? T(x, y + (i % 2 ? 48 : 34), i + 1, `${white} text-anchor="middle"`) : '')).join(''),
      ['先頭が指定点で止まると、後ろは前との近さを感じて順に止まります。', `指定点までの距離が分かれば、自分が前から何番目かが分かります。3台ずつなら、${v.n}台は${Math.ceil(v.n / per)}つのグループになります。`, '走りだしたあと、グループの番号から決まる数だけ停車エリアを通りすぎ、その次で止まります。この図では、先頭のグループを1つ目に割り当てました。'][v.s]];
  },
} : {
  ask: mode === 'goal' ? '「止まれ」と合図したあと、どの装置がどこで止まる？' : '先頭だけを休ませると、ばらばらの装置はどうなる？', alt: '輪になった道を走る装置', h: 330, play: '走らせる', until: mode === 'goal' ? 16 : 60,
  ctl: [{ k: 'n', label: '装置の数', min: 3, max: 9, v: 7, show: (x) => `${x}台` }],
  draw: (v) => {
    const goal = mode === 'goal', cars = run(goal ? 'goal' : 'head', v.n, v.t, 2), inA = (x: number) => AREAS.some(([a, b]) => x >= a && x <= b + 0.5), ok = cars.filter((c) => c.stop && inA(c.x)).length;
    const base = arc(0, LOOP, 'var(--sub)', 8);
    return [night(330) + base + (goal ? AREAS.map(([a, b]) => arc(a, b, 'var(--glow-moegi)', 14, 'opacity=".5"')).join('') : arc(POINT - ZONE, POINT, 'var(--glow-ai)', 14, 'opacity=".5"') + ((p) => R(p[0] - 3, p[1] - 22, 6, 44, '#fff'))(at(POINT))) + cars.map((c) => car(c.x, goal ? (c.goal !== undefined ? 'var(--moon)' : 'var(--glow-ai)') : c.tail ? 'var(--moon)' : c.wait > 0 ? 'var(--glow-akane)' : 'var(--glow-ai)', c.stop)).join('')
      + (goal ? T(340, 150, v.t >= 2 ? '合図：止まれ' : '合図の前', `${white} text-anchor="middle"`) + T(340, 180, '緑：停車エリア', 'fill="var(--glow-moegi)" text-anchor="middle"') : T(340, 130, '赤：休む先頭', 'fill="var(--glow-akane)" text-anchor="middle"') + T(340, 165, '黄：続く後ろ', 'fill="var(--moon)" text-anchor="middle"')),
      goal ? (v.t < 2 ? '走らせて2秒たつと、全員に「止まれ」の合図が届きます。白い縁は、止まっている印です。' : cars.every((c) => c.stop) ? `全員が止まりました。${ok}台が停車エリアの中です。${ok < v.n ? 'はみ出した装置は、もう一度走らせて合図を送りなおせます。' : ''}` : '合図のあとにエリアへ入った装置（黄）だけが、エリアの終点を目指します。前が近ければ、どこでもいったん止まります。')
        : v.t < 6 ? '先頭は停止ポイント（白い線）で少し休みます。そのすぐ手前で前に追いついた装置は、「後ろの番」になります。' : '後ろの番になった装置（黄）は、前が動いたら停止ポイントを止まらずに抜けます。だから先頭と一緒に、群れで走りだします。'];
  },
});
