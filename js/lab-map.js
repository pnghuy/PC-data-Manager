/*
 * Phần "Phòng Lab" ở đầu trang chủ (nằm trên bảng xếp hạng):
 * - Bản đồ hiệu năng 2 trục: mỗi chấm là một máy Tinh tế đã test
 * - Máy mới test nhất
 * - Kỷ lục phòng Lab (chỉ tính số Tinh tế tự đo)
 * Chấm rỗng là máy có ít nhất một trong hai điểm lấy từ nguồn ngoài ("ref_scores" trong laptops.json).
 * LAB.renderLabMap(el, ctx): ctx là các hàm dùng chung của js/app.js.
 */
(function () {
  'use strict';
  const LAB = window.LAB;
  const U = LAB.util;
  const esc = U.esc;
  const t = LAB.i18n ? LAB.i18n.t : (k) => k;

  const PRESETS = [
    { id: 'cpu-gpu', label: () => t('labPresetCpuGpu'), x: 'geekbench-6.da-nhan', y: '3dmark-time-spy.score' },
    { id: 'gb6', label: () => 'Geekbench 6', x: 'geekbench-6.don-nhan', y: 'geekbench-6.da-nhan' },
    { id: 'cb24', label: () => 'Cinebench 2024', x: 'cinebench-2024.don-nhan', y: 'cinebench-2024.da-nhan' },
    { id: '3dmark', label: () => '3DMark', x: '3dmark-fire-strike.score', y: '3dmark-time-spy.score' },
    { id: 'display', label: () => t('catDisplay'), x: 'display_srgb', y: 'display_brightness' },
  ];

  // Tối đa 3 màu để người mù màu vẫn phân biệt được các chấm nằm lẫn nhau
  const GPU_KINDS = [
    { id: 'rtx50', label: () => 'GeForce RTX 50', groups: ['rtx-50'] },
    { id: 'dgpu', label: () => t('labGpuOther'), groups: ['rtx-40', 'rtx-30', 'dgpu-other'] },
    { id: 'igpu', label: () => t('labGpuIgpu'), groups: null },
  ];

  const RECORDS = [
    { key: 'cinebench-2024.da-nhan', label: () => 'CPU' },
    { key: '3dmark-time-spy.score', label: () => t('catGpu') },
    { key: 'procyon-battery.score', label: () => t('catBattery') },
  ];

  // Thứ tự ưu tiên khi chọn 3 điểm của máy mới test; thiếu bài nào thì lấy bài kế tiếp máy đó có số đo
  const SPOT_TESTS = ['cinebench-2024', '3dmark-time-spy', '3dmark-steel-nomad', 'geekbench-6', 'geekbench-7', 'cinebench-2026', 'procyon-office', 'procyon-battery'];

  const state = { preset: PRESETS[0].id, kind: 'all', selected: null };
  let resizeObs = null;

  function niceTicks(min, max, count) {
    const raw = (max - min) / count || 1;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) || raw;
    const out = [];
    for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-6; v += step) out.push(Math.round(v * 1000) / 1000);
    return out;
  }

  function median(vals) {
    const s = vals.slice().sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  LAB.renderLabMap = function (el, ctx) {
    const { DB } = ctx;
    if (resizeObs) { resizeObs.disconnect(); resizeObs = null; }

    const kindOf = (l) => {
      const g = ctx.gpuGroupOf(l.raw.gpu);
      const k = GPU_KINDS.find((x) => x.groups && x.groups.indexOf(g) >= 0);
      return k ? k.id : 'igpu';
    };
    // Điểm tự đo nằm trong l.v, điểm tham khảo của riêng một cột nằm trong l.vRef
    const valOf = (l, key) => (l.v[key] != null ? l.v[key] : l.vRef[key]);
    const pointsOf = (p) => DB.laptops
      .filter((l) => l.measured && valOf(l, p.x) != null && valOf(l, p.y) != null)
      .map((l) => ({ l, x: valOf(l, p.x), y: valOf(l, p.y), kind: kindOf(l), refX: l.v[p.x] == null, refY: l.v[p.y] == null }));
    const presets = PRESETS.map((p) => Object.assign({ pts: pointsOf(p) }, p)).filter((p) => p.pts.length >= 3);

    const fmt = (key, v) => U.fmtNumber(v, (DB.metrics[key] || {}).decimals);
    const unitOf = (key) => ctx.tUnit((DB.metrics[key] || {}).unit || '');
    const labelOf = (key) => ctx.metricFullLabel(DB.metrics[key]);
    const chips = (l) => [l.raw.cpu, l.raw.gpu].filter(Boolean).join(' · ');
    const href = (l) => '#/may/' + encodeURIComponent(l.id);

    /* ---------- Máy mới test ---------- */

    const ownCharts = (l) => l.charts.filter((c) => !c.ref && !c.mainRef);
    const newest = DB.laptops
      .filter((l) => l.measured && l.date && ownCharts(l).length)
      .sort((a, b) => b.date - a.date || ownCharts(b).length - ownCharts(a).length)[0];

    function spotHtml(l) {
      if (!l) return '';
      const order = (c) => { const i = SPOT_TESTS.indexOf(c.testKey); return i < 0 ? SPOT_TESTS.length : i; };
      const own = ownCharts(l);
      const stats = own.slice().sort((a, b) => order(a) - order(b) || a.title.length - b.title.length).slice(0, 3).map((c) => {
        const i = c.series.length - 1;
        const v = c.items.find((it) => it.highlight).values[i];
        const serie = c.series.length > 1 ? ' ' + ctx.tSeries(c.series[i].key, c.series[i].label) : '';
        return '<div><dt>' + esc(c.title + serie) + '</dt><dd><b>' + esc(U.fmtNumber(v, c.decimals)) + '</b> <small>' + esc(ctx.tUnit(c.unit)) + '</small></dd></div>';
      }).join('');
      return (
        '<section class="lab-spot">' +
        ctx.thumb(l, 'lab-spot-img') +
        '<div class="lab-spot-body">' +
        '<div class="lab-kicker">' + esc(t('labNewest')) + ' · ' + esc(l.dateLabel) + ' · ' + esc(t('testsCount', { n: own.length })) + '</div>' +
        '<h2><a href="' + href(l) + '">' + esc(ctx.dispName(l)) + '</a></h2>' +
        '<div class="lab-sub">' + esc(chips(l)) + '</div>' +
        '<dl class="lab-stats">' + stats + '</dl>' +
        '</div></section>'
      );
    }

    /* ---------- Kỷ lục ---------- */

    function recordsHtml() {
      const rows = RECORDS.map((r) => {
        const m = DB.metrics[r.key];
        const all = DB.laptops.filter((l) => l.measured && l.v[r.key] != null);
        if (!m || all.length < 2) return '';
        const top = all.reduce((a, b) => ((m.lowerBetter ? b.v[r.key] < a.v[r.key] : b.v[r.key] > a.v[r.key]) ? b : a));
        return (
          '<a class="lab-rec" href="' + href(top) + '">' +
          '<span class="lab-rec-info"><small>' + esc(r.label()) + ' · ' + esc(labelOf(r.key)) + '</small>' +
          '<b>' + esc(ctx.dispName(top)) + '</b></span>' +
          '<span class="lab-rec-val"><b>' + esc(fmt(r.key, top.v[r.key])) + '</b> <small>' + esc(unitOf(r.key)) + '</small>' +
          '<small class="lab-rec-n">' + esc(t('labOfN', { n: all.length })) + '</small></span></a>'
        );
      }).join('');
      return rows ? '<section class="lab-recs"><h2>' + esc(t('labRecords')) + '</h2>' + rows + '</section>' : '';
    }

    /* ---------- Bản đồ ---------- */

    const aside = spotHtml(newest) + recordsHtml();
    if (!presets.length) {
      el.innerHTML = aside ? '<div class="lab-aside lab-aside-only">' + aside + '</div>' : '';
      return;
    }

    el.innerHTML =
      '<section class="lab-map" aria-label="' + esc(t('labMapTitle')) + '">' +
      '<div class="lab-map-head"><div><div class="lab-kicker">' + esc(t('labMapTitle')) + '</div><h2 id="labAxes"></h2></div>' +
      '<div class="lab-presets" role="group" aria-label="' + esc(t('labPresetAria')) + '"></div></div>' +
      '<div class="lab-legend" role="group" aria-label="' + esc(t('gpuFilterAria')) + '"></div>' +
      '<div class="lab-plot"></div>' +
      '<div class="lab-dock"></div>' +
      '</section>' +
      '<div class="lab-aside">' + aside + '</div>';

    const plot = el.querySelector('.lab-plot');
    const dock = el.querySelector('.lab-dock');
    let P = null; // preset đang xem
    let placed = []; // các chấm kèm toạ độ trên màn hình
    let shownId = null;
    let imgTimer;

    const visible = () => P.pts.filter((p) => state.kind === 'all' || p.kind === state.kind);

    function pickDefault() {
      const pts = visible();
      if (pts.some((p) => p.l.id === state.selected)) return;
      const own = pts.filter((p) => !p.refX && !p.refY);
      const best = (own.length ? own : pts).slice().sort((a, b) => b.y - a.y)[0];
      state.selected = best ? best.l.id : null;
    }

    function drawControls() {
      el.querySelector('#labAxes').textContent = labelOf(P.y) + ' × ' + labelOf(P.x);
      el.querySelector('.lab-presets').innerHTML = presets
        .map((p) => '<button type="button" data-preset="' + p.id + '" aria-pressed="' + (p === P) + '">' + esc(p.label()) + '</button>')
        .join('');
      const kinds = GPU_KINDS.map((k) => ({ k, n: P.pts.filter((p) => p.kind === k.id).length })).filter((x) => x.n);
      el.querySelector('.lab-legend').innerHTML =
        '<button type="button" data-kind="all" aria-pressed="' + (state.kind === 'all') + '">' + esc(t('tabAll')) + ' <i>' + P.pts.length + '</i></button>' +
        kinds.map(({ k, n }) => '<button type="button" data-kind="' + k.id + '" aria-pressed="' + (state.kind === k.id) + '"><span class="lab-dot k-' + k.id + '"></span>' + esc(k.label()) + ' <i>' + n + '</i></button>').join('') +
        (P.pts.some((p) => p.refX || p.refY) ? '<span class="lab-legend-ref"><span class="lab-dot is-ref"></span>' + esc(t('labHasRef')) + '</span>' : '');
      el.querySelectorAll('[data-preset]').forEach((b) => {
        b.onclick = () => { state.preset = b.dataset.preset; state.kind = 'all'; update(); refocus('[data-preset="' + b.dataset.preset + '"]'); };
      });
      el.querySelectorAll('[data-kind]').forEach((b) => {
        b.onclick = () => { state.kind = b.dataset.kind; update(); refocus('[data-kind="' + b.dataset.kind + '"]'); };
      });
    }

    // Nút vừa bấm bị vẽ lại, trả tiêu điểm về cho người dùng bàn phím
    function refocus(sel) {
      const b = el.querySelector(sel);
      if (b) b.focus({ preventScroll: true });
    }

    function drawPlot() {
      const W = Math.max(280, Math.round(plot.clientWidth));
      const small = W < 520;
      const H = small ? 314 : 414;
      const L = 58, R = 18, T = 32, B = 46;
      const pw = W - L - R, ph = H - T - B;
      const xs = P.pts.map((p) => p.x), ys = P.pts.map((p) => p.y);
      const range = (vals) => {
        const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo || hi || 1) * 0.08;
        return [Math.max(0, lo - pad), hi + pad];
      };
      const [x0, x1] = range(xs), [y0, y1] = range(ys);
      const sx = (v) => L + ((v - x0) / (x1 - x0)) * pw;
      const sy = (v) => T + ph - ((v - y0) / (y1 - y0)) * ph;
      const mx = sx(median(xs)).toFixed(1), my = sy(median(ys)).toFixed(1);

      const grid =
        niceTicks(x0, x1, small ? 3 : 5).map((v) => '<line x1="' + sx(v) + '" y1="' + T + '" x2="' + sx(v) + '" y2="' + (T + ph) + '"/><text x="' + sx(v) + '" y="' + (T + ph + 16) + '" text-anchor="middle">' + esc(U.fmtNumber(v)) + '</text>').join('') +
        niceTicks(y0, y1, 5).map((v) => '<line x1="' + L + '" y1="' + sy(v) + '" x2="' + (L + pw) + '" y2="' + sy(v) + '"/><text x="' + (L - 8) + '" y="' + (sy(v) + 4) + '" text-anchor="end">' + esc(U.fmtNumber(v)) + '</text>').join('');

      placed = P.pts.map((p) => Object.assign({ cx: sx(p.x), cy: sy(p.y), on: state.kind === 'all' || p.kind === state.kind }, p));
      const dots = placed
        .map((p) => {
          const aria = ctx.dispName(p.l) + ': ' + labelOf(P.x) + ' ' + fmt(P.x, p.x) + (p.refX ? ' (' + t('refShort') + ')' : '') + ', ' + labelOf(P.y) + ' ' + fmt(P.y, p.y) + (p.refY ? ' (' + t('refShort') + ')' : '');
          return '<circle class="lab-pt k-' + p.kind + (p.refX || p.refY ? ' is-ref' : '') + (p.on ? '' : ' off') + '" data-pt="' + esc(p.l.id) + '" cx="' + p.cx.toFixed(1) + '" cy="' + p.cy.toFixed(1) + '" r="6"' +
            (p.on ? ' tabindex="0" role="button" aria-label="' + esc(aria) + '"' : ' aria-hidden="true"') + '/>';
        })
        .join('');

      plot.innerHTML =
        '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(labelOf(P.y) + ' × ' + labelOf(P.x)) + '">' +
        '<g class="lab-grid">' + grid + '</g>' +
        '<g class="lab-med"><line x1="' + mx + '" y1="' + T + '" x2="' + mx + '" y2="' + (T + ph) + '"/><line x1="' + L + '" y1="' + my + '" x2="' + (L + pw) + '" y2="' + my + '"/></g>' +
        '<text class="lab-axis" x="' + (L + pw) + '" y="' + (H - 8) + '" text-anchor="end">' + esc(labelOf(P.x)) + ' →</text>' +
        '<text class="lab-axis" x="0" y="14">↑ ' + esc(labelOf(P.y)) + '</text>' +
        '<g class="lab-pts">' + dots + '</g>' +
        '<text class="lab-tag"></text></svg>' +
        '<p class="lab-hint">' + esc(t('labHint')) + '</p>';

      const svg = plot.querySelector('svg');
      // Bắt chấm gần con trỏ nhất, khỏi phải trỏ trúng chấm nhỏ
      const nearest = (e) => {
        const r = svg.getBoundingClientRect();
        const px = e.clientX - r.left, py = e.clientY - r.top;
        let best = null, bd = 32 * 32;
        placed.forEach((p) => {
          if (!p.on) return;
          const d = (p.cx - px) * (p.cx - px) + (p.cy - py) * (p.cy - py);
          if (d < bd) { bd = d; best = p; }
        });
        return best;
      };
      const select = (id) => { state.selected = id; show(id); };
      svg.onpointermove = (e) => {
        if (e.pointerType === 'touch') return;
        const p = nearest(e);
        svg.style.cursor = p ? 'pointer' : '';
        show(p ? p.l.id : state.selected);
      };
      svg.onpointerleave = () => show(state.selected);
      svg.onclick = (e) => { const p = nearest(e); if (p) select(p.l.id); };
      svg.querySelectorAll('[data-pt][tabindex]').forEach((c) => {
        c.onfocus = () => show(c.dataset.pt);
        c.onkeydown = (e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          select(c.dataset.pt);
        };
      });
      shownId = null;
      show(state.selected);
    }

    // Đổi máy đang soi: chỉ cập nhật chấm, nhãn và khung thông tin, không vẽ lại bản đồ
    function show(id) {
      if (id === shownId) return;
      shownId = id;
      const p = placed.find((x) => x.l.id === id);
      const tag = plot.querySelector('.lab-tag');
      plot.querySelectorAll('.lab-pt').forEach((c) => {
        const on = c.dataset.pt === id;
        c.classList.toggle('active', on);
        c.setAttribute('r', on ? 9 : 6);
      });
      clearTimeout(imgTimer);
      if (!p) { tag.textContent = ''; dock.innerHTML = ''; return; }

      const W = plot.querySelector('svg').clientWidth;
      const name = ctx.fullName(p.l);
      tag.textContent = name;
      let len = tag.getComputedTextLength();
      if (len > W - 80) { tag.textContent = name.slice(0, 28) + '…'; len = tag.getComputedTextLength(); }
      // Thử bên phải, trái, trên, dưới chấm; chọn chỗ không bị cắt và ít đè lên chấm khác nhất
      const midX = Math.max(60, Math.min(W - len - 4, p.cx - len / 2));
      const spots = [
        { x: p.cx + 16, y: p.cy + 4, a: 'start', x0: p.cx + 16 },
        { x: p.cx - 16, y: p.cy + 4, a: 'end', x0: p.cx - 16 - len },
        { x: midX, y: p.cy - 17, a: 'start', x0: midX },
        { x: midX, y: p.cy + 27, a: 'start', x0: midX },
      ].filter((s) => s.x0 >= 56 && s.x0 + len <= W - 2 && s.y > 30);
      const covers = (s) => placed.filter((q) => q !== p && q.cx > s.x0 - 7 && q.cx < s.x0 + len + 7 && q.cy > s.y - 18 && q.cy < s.y + 10).length;
      const spot = spots.reduce((a, b) => (covers(b) < covers(a) ? b : a));
      tag.setAttribute('x', spot.x);
      tag.setAttribute('y', spot.y);
      tag.setAttribute('text-anchor', spot.a);

      const cell = (key, v, isRef) => {
        const rk = isRef ? null : LAB.rankOf(DB, key, v);
        const u = unitOf(key);
        return '<div><dt>' + esc(labelOf(key)) + '</dt><dd><b>' + esc(fmt(key, v)) + '</b>' + (u ? ' <small>' + esc(u) + '</small>' : '') +
          (isRef ? ' <span class="ref-tag">' + esc(t('refShort')) + '</span>' : rk ? ' <span class="lab-rank">#' + rk.rank + '/' + rk.total + '</span>' : '') + '</dd></div>';
      };
      dock.innerHTML =
        '<div class="lab-dock-img"></div>' +
        '<div class="lab-dock-main"><a class="lab-dock-name" href="' + href(p.l) + '">' + esc(ctx.dispName(p.l)) + '</a>' +
        '<div class="lab-sub">' + esc(chips(p.l)) + '</div>' +
        '<dl>' + cell(P.x, p.x, p.refX) + cell(P.y, p.y, p.refY) + '</dl></div>' +
        '<div class="lab-dock-act"><a class="btn btn-primary" href="' + href(p.l) + '">' + esc(t('labOpen')) + '</a>' + ctx.cmpButton(p.l.id, 'cmp-toggle') + '</div>';
      dock.querySelector('.cmp-toggle').onclick = () => ctx.toggleCompare(p.l.id);
      // Ảnh gốc khá nặng, chỉ tải khi người dùng dừng ở một máy
      imgTimer = setTimeout(() => {
        const box = dock.querySelector('.lab-dock-img');
        if (box) box.innerHTML = ctx.thumb(p.l, 'lab-dock-pic');
      }, 220);
    }

    function update() {
      P = presets.find((p) => p.id === state.preset) || presets[0];
      if (state.kind !== 'all' && !P.pts.some((p) => p.kind === state.kind)) state.kind = 'all';
      pickDefault();
      drawControls();
      drawPlot();
    }

    update();
    if (window.ResizeObserver) {
      let lastW = plot.clientWidth;
      resizeObs = new ResizeObserver(() => {
        const w = plot.clientWidth;
        if (!w || w === lastW) return;
        lastW = w;
        drawPlot();
      });
      resizeObs.observe(plot);
    }
  };
})();
