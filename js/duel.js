/*
 * Đấu tay đôi: phần đầu trang So sánh khi chọn đúng 2 máy.
 * - LAB.duel.build(a, b): các bài test cả hai máy đều có điểm và tỉ số
 * - LAB.duel.rival(l, others): máy có điểm sát nhất, dùng cho nút "Đấu với…" ở trang máy
 * - LAB.duel.html(a, b, duel, ctx): khung đối đầu và các thanh đối xứng
 * Mỗi bài test tính một lần theo điểm chính (Cinebench, Geekbench lấy Đa nhân).
 * Chênh dưới 1% coi là hoà vì nằm trong sai số giữa các lần chạy.
 * Bài có điểm tham khảo vẫn hiện nhưng không tính vào tỉ số. ctx là các hàm dùng chung của js/app.js.
 */
(function () {
  'use strict';
  const LAB = window.LAB;
  const U = LAB.util;
  const esc = U.esc;
  const t = LAB.i18n ? LAB.i18n.t : (k) => k;

  const TIE_PCT = 1;

  // Điểm chính của máy ở một bài test, ưu tiên số tự đo
  function scoreOf(l, testKey) {
    const ch = l.charts.find((c) => c.testKey === testKey && !c.ref) || l.charts.find((c) => c.testKey === testKey);
    if (!ch) return null;
    const own = ch.items.find((i) => i.highlight);
    const i = ch.series.length - 1;
    if (!own || own.values[i] == null) return null;
    return { ch, v: own.values[i], ref: !!(ch.ref || (own.refVals && own.refVals[i])) };
  }

  function build(a, b) {
    const seen = {};
    const rows = [];
    a.charts.forEach((c) => {
      if (seen[c.testKey]) return;
      seen[c.testKey] = true;
      const x = scoreOf(a, c.testKey), y = scoreOf(b, c.testKey);
      if (!x || !y) return;
      const ch = x.ch;
      const ref = x.ref || y.ref;
      const lower = !!ch.lowerBetter;
      const hi = Math.max(x.v, y.v), lo = Math.min(x.v, y.v);
      const len = (v) => Math.max(2, Math.min(100, lower ? (v > 0 ? (lo / v) * 100 : 100) : hi > 0 ? (v / hi) * 100 : 0));
      const pct = lo > 0 ? (hi / lo - 1) * 100 : null;
      const tie = !ref && (hi === lo || (pct != null && pct < TIE_PCT));
      const win = ref || tie ? 0 : (x.v > y.v) !== lower ? 1 : 2;
      rows.push({
        ch, ref, refA: x.ref, refB: y.ref, lower, tie, win, a: x.v, b: y.v, lenA: len(x.v), lenB: len(y.v),
        diff: win && pct != null ? '+' + U.fmtNumber(pct, pct < 10 ? 1 : 0) + '%' : '',
      });
    });
    const cat = (r) => { const i = LAB.SECTION_ORDER.indexOf(r.ch.category); return i < 0 ? 99 : i; };
    rows.sort((p, q) => p.ref - q.ref || cat(p) - cat(q) || p.ch.title.localeCompare(q.ch.title, 'vi'));
    const own = rows.filter((r) => !r.ref);
    return { rows, n: own.length, winA: own.filter((r) => r.win === 1).length, winB: own.filter((r) => r.win === 2).length };
  }

  /*
   * Đối thủ gợi ý cho trang máy: máy có điểm sát nhất, tính trung bình độ lệch trên mọi bài Tinh tế đo chung.
   * Ưu tiên máy có từ 2 bài chung trở lên, để một bài trùng điểm không ghép nhầm hai dòng máy khác hẳn nhau.
   */
  function rival(l, others) {
    const list = others.map((x) => {
      const own = build(l, x).rows.filter((r) => !r.ref && r.a > 0 && r.b > 0);
      return { x, n: own.length, gap: own.reduce((sum, r) => sum + Math.abs(Math.log(r.a / r.b)), 0) / (own.length || 1) };
    }).filter((p) => p.n);
    const enough = list.filter((p) => p.n >= 2);
    const best = (enough.length ? enough : list).sort((p, q) => p.gap - q.gap || q.n - p.n)[0];
    return best ? best.x : null;
  }

  // Tên bài kèm cột điểm và đơn vị, dùng chung cho trang và ảnh PNG
  function rowLabel(r, ctx) {
    const s = r.ch.series[r.ch.series.length - 1];
    return {
      title: r.ch.title + (r.ch.series.length > 1 ? ' ' + ctx.tSeries(s.key, s.label) : ''),
      note: [ctx.tUnit(r.ch.unit), r.lower ? t('lowerBetter') : '', r.tie ? t('duelTie') : ''].filter(Boolean).join(', '),
    };
  }

  function sideHtml(l, side, options, ctx) {
    return (
      '<div class="duel-side duel-' + side + '">' +
      '<a class="duel-pic" href="#/may/' + encodeURIComponent(l.id) + '" tabindex="-1" aria-hidden="true"><span>' + esc(t('noPhoto')) + '</span>' +
      (l.image ? '<img src="' + esc(l.image) + '" alt="" onerror="this.remove()">' : '') + ctx.picNote(l) + '</a>' +
      '<h2><a href="#/may/' + encodeURIComponent(l.id) + '">' + esc(ctx.fullName(l)) + '</a></h2>' +
      '<div class="cmp-chip">' + esc([...new Set([l.raw.cpu, l.raw.gpu])].filter(Boolean).join(' · ')) + '</div>' +
      (l.measured ? '' : '<div><span class="ref-tag duel-ref">' + esc(t('refLabel')) + '</span></div>') +
      '<select class="hw-sel duel-swap" data-swap="' + esc(l.id) + '" aria-label="' + esc(t('duelSwap') + ': ' + ctx.fullName(l)) + '"><option value="">' + esc(t('duelSwap')) + '…</option>' + options + '</select>' +
      '</div>'
    );
  }

  function html(a, b, duel, ctx) {
    const options = ctx.DB.laptops
      .filter((l) => l !== a && l !== b)
      .map((l) => ({ id: l.id, name: ctx.dispName(l) }))
      .sort((x, y) => x.name.localeCompare(y.name, 'vi'))
      .map((o) => '<option value="' + esc(o.id) + '">' + esc(o.name) + '</option>')
      .join('');
    const num = (v, r, side) => {
      const on = r.win === side;
      return '<div class="duel-num' + (on ? ' win' : '') + '"><b>' + esc(U.fmtNumber(v, r.ch.decimals)) + '</b>' +
        (on && r.diff ? '<small>' + esc(r.diff) + '</small>' : '') +
        ((side === 1 ? r.refA : r.refB) ? '<small>' + esc(t('refShort')) + '</small>' : '') + '</div>';
    };
    const bar = (len, on) => '<span class="duel-bar"><i' + (on ? ' class="win"' : '') + ' style="width:' + len.toFixed(1) + '%"></i></span>';
    const rows = duel.rows.map((r) => {
      const lb = rowLabel(r, ctx);
      return (
        '<li><div class="duel-test">' + esc(lb.title) + (lb.note ? ' <small>' + esc(lb.note) + '</small>' : '') + '</div>' +
        num(r.a, r, 1) + '<div class="duel-bars">' + bar(r.lenA, r.win === 1) + bar(r.lenB, r.win === 2) + '</div>' + num(r.b, r, 2) + '</li>'
      );
    }).join('');
    return (
      '<section class="duel" id="sec-duel"><div class="duel-head">' +
      sideHtml(a, 'a', options, ctx) +
      '<div class="duel-score">' +
      (duel.n
        ? '<div class="duel-pts" role="img" aria-label="' + esc(ctx.fullName(a) + ' ' + duel.winA + ', ' + ctx.fullName(b) + ' ' + duel.winB) + '"><b' + (duel.winA > duel.winB ? ' class="win"' : '') + '>' + duel.winA + '</b><span>:</span><b' + (duel.winB > duel.winA ? ' class="win"' : '') + '>' + duel.winB + '</b></div>'
        : '') +
      '<p>' + esc(duel.n ? t('duelBasis', { n: duel.n }) : t('duelNone')) + '</p></div>' +
      sideHtml(b, 'b', options, ctx) +
      '</div>' + (rows ? '<ul class="duel-rows">' + rows + '</ul>' : '') + '</section>'
    );
  }

  LAB.duel = { build, rival, html, rowLabel };
})();
