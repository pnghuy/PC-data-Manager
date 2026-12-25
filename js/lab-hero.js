/*
 * Đầu trang chủ:
 * - LAB.renderLabHero(el, ctx): ảnh lớn của máy vừa test kèm 3 điểm tự đo, dải 6 máy mới nhất để đổi máy
 * - LAB.renderLabNeeds(el, ctx): "Anh em cần laptop để làm gì?", mỗi nhu cầu ứng với một bài test, hiện 3 máy đứng đầu
 * Cả hai chỉ dùng số Tinh tế tự đo. ctx là các hàm dùng chung của js/app.js.
 */
(function () {
  'use strict';
  const LAB = window.LAB;
  const U = LAB.util;
  const esc = U.esc;
  const t = LAB.i18n ? LAB.i18n.t : (k) => k;

  const FILM_MAX = 6;

  // Thứ tự ưu tiên khi chọn 3 điểm của máy mới test; thiếu bài nào thì lấy bài kế tiếp máy đó có số đo
  const SPOT_TESTS = ['cinebench-2024', '3dmark-time-spy', '3dmark-steel-nomad', 'geekbench-6', 'geekbench-7', 'cinebench-2026', 'procyon-office', 'procyon-battery'];

  const NEEDS = [
    { key: 'procyon-battery.score', label: () => t('needBattery') },
    { key: '3dmark-time-spy.score', label: () => t('needGame') },
    { key: 'cinebench-2024.da-nhan', label: () => t('needRender') },
    { key: 'display_brightness', label: () => t('needScreen') },
  ];
  let pickedNeed = NEEDS[0].key;

  const chips = (l) => [...new Set([l.raw.cpu, l.raw.gpu])].filter(Boolean).join(' · ');
  const href = (l) => '#/may/' + encodeURIComponent(l.id);
  const ownCharts = (l) => l.charts.filter((c) => !c.ref && !c.mainRef);

  /* ---------- Ảnh lớn: máy vừa test ---------- */

  // Máy mới nhất có ảnh Tinh tế chụp; các máy dùng chung một ảnh chỉ lấy một
  function newestWithPhoto(DB) {
    const seen = {};
    return DB.laptops
      .filter((l) => l.measured && l.date && l.image && !l.imageNote && ownCharts(l).length)
      .sort((a, b) => b.date - a.date || ownCharts(b).length - ownCharts(a).length)
      .filter((l) => !seen[l.image] && (seen[l.image] = true))
      .slice(0, FILM_MAX);
  }

  function statsHtml(l, ctx) {
    const order = (c) => { const i = SPOT_TESTS.indexOf(c.testKey); return i < 0 ? SPOT_TESTS.length : i; };
    return ownCharts(l)
      .sort((a, b) => order(a) - order(b) || a.title.length - b.title.length)
      .slice(0, 3)
      .map((c) => {
        const i = c.series.length - 1;
        const v = c.items.find((it) => it.highlight).values[i];
        const serie = c.series.length > 1 ? ' ' + ctx.tSeries(c.series[i].key, c.series[i].label) : '';
        return '<div><dt>' + esc(c.title + serie) + '</dt><dd><b>' + esc(U.fmtNumber(v, c.decimals)) + '</b> <small>' + esc(ctx.tUnit(c.unit)) + '</small></dd></div>';
      })
      .join('');
  }

  // Trả về true nếu có máy để hiện
  LAB.renderLabHero = function (el, ctx) {
    const list = newestWithPhoto(ctx.DB);
    if (!list.length) { el.innerHTML = ''; return false; }

    el.innerHTML =
      '<img class="hero-pic" alt="" fetchpriority="high">' +
      '<div class="container hero-in">' +
      '<div class="hero-row"><div class="hero-main"></div><dl class="hero-stats"></dl></div>' +
      (list.length > 1
        ? '<div class="hero-film" role="group" aria-label="' + esc(t('heroFilmAria')) + '">' +
          list.map((l, i) => '<button type="button" data-i="' + i + '"><img src="' + esc(l.image) + '" alt="" loading="lazy"><span>' + esc(ctx.fullName(l)) + '</span></button>').join('') +
          '</div>'
        : '') +
      '</div>';

    const pic = el.querySelector('.hero-pic');
    pic.onerror = () => { pic.style.visibility = 'hidden'; };
    pic.onload = () => { pic.style.visibility = ''; };
    const show = (i) => {
      const l = list[i];
      pic.src = l.image;
      el.querySelector('.hero-main').innerHTML =
        '<div class="hero-kicker">' + esc(t('labNewest')) + ' · ' + esc(l.dateLabel) + ' · ' + esc(t('testsCount', { n: ownCharts(l).length })) + '</div>' +
        '<h2><a href="' + href(l) + '">' + esc(ctx.dispName(l)) + '</a></h2>' +
        '<div class="hero-sub">' + esc(chips(l)) + '</div>';
      el.querySelector('.hero-stats').innerHTML = statsHtml(l, ctx);
      el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.i === String(i)));
    };
    el.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => show(Number(b.dataset.i)); });
    show(0);
    return true;
  };

  /* ---------- Chọn theo nhu cầu ---------- */

  LAB.renderLabNeeds = function (el, ctx) {
    const { DB } = ctx;
    const needs = NEEDS.map((n) => {
      const m = DB.metrics[n.key];
      const top = m ? DB.laptops.filter((l) => l.measured && l.v[n.key] != null).sort((a, b) => b.v[n.key] - a.v[n.key]) : [];
      return { key: n.key, label: n.label(), m, top };
    }).filter((n) => n.top.length >= 3);
    if (!needs.length) { el.innerHTML = ''; return; }

    const value = (n, v) => {
      if (n.m.unit !== 'phút') return esc(U.fmtNumber(v, n.m.decimals)) + ' <small>' + esc(ctx.tUnit(n.m.unit)) + '</small>';
      const h = Math.floor(v / 60);
      return esc(t('durHm', { h, m: String(Math.round(v - h * 60)).padStart(2, '0') }));
    };

    el.innerHTML =
      '<div class="need-list" role="group" aria-label="' + esc(t('needTitle')) + '">' +
      needs.map((n) => '<button type="button" data-need="' + n.key + '"><b>' + esc(n.label) + '</b><small>' + esc(t('needBy', { t: ctx.metricFullLabel(n.m), n: n.top.length })) + '</small></button>').join('') +
      '</div><div class="need-top" aria-live="polite"></div>';

    const show = (key) => {
      const n = needs.find((x) => x.key === key) || needs[0];
      pickedNeed = n.key;
      el.querySelectorAll('[data-need]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.need === n.key));
      const box = el.querySelector('.need-top');
      box.innerHTML =
        n.top.slice(0, 3).map((l) =>
          '<a class="need-card" href="' + href(l) + '">' +
          '<span class="need-pic"><span>' + esc(t('noPhoto')) + '</span>' + (l.image ? '<img src="' + esc(l.image) + '" alt="" loading="lazy">' : '') + ctx.picNote(l) + '</span>' +
          '<span class="need-info"><span><b>' + esc(ctx.fullName(l)) + '</b><small>' + esc(chips(l)) + '</small></span>' +
          '<span class="need-val">' + value(n, l.v[n.key]) + '</span></span></a>').join('') +
        '<button type="button" class="btn need-all">' + esc(t('needAll', { n: n.top.length })) + '</button>';
      box.querySelectorAll('img').forEach((im) => { im.onerror = () => im.remove(); });
      box.querySelector('.need-all').onclick = () => ctx.openRank(n.key);
    };
    el.querySelectorAll('[data-need]').forEach((b) => { b.onclick = () => show(b.dataset.need); });
    show(pickedNeed);
  };
})();
