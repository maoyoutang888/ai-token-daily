/* AI Token 优惠日报 — 站点脚本（无依赖） */
(function () {
  'use strict';

  var DATA = window.__AI_TOKEN_DATA__;
  if (!DATA || !Array.isArray(DATA.episodes)) {
    document.getElementById('app').innerHTML =
      '<div class="noscript">没有读到数据：请先运行 <code>node build-site.mjs</code> 生成 data.js，或通过本地服务器打开。</div>';
    return;
  }

  var $ = function (id) { return document.getElementById(id); };
  var app = $('app');
  var state = { data: DATA, query: '' };

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function safeUrl(u) {
    var s = String(u == null ? '' : u);
    return /^https?:\/\//i.test(s) ? s : '#';
  }

  function shortUrl(u) {
    return String(u || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }

  function fmtDateTime(iso) {
    if (!iso) return '未知';
    var m = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})/.exec(String(iso));
    if (m) return m[1] + ' ' + m[2];
    return String(iso).slice(0, 16);
  }

  function dayDiff(dateStr) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
    if (!m) return null;
    var target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }

  function countdown(dateStr) {
    if (!dateStr) return { label: '未公布', tone: 'muted' };
    var d = dayDiff(dateStr);
    if (d === null) return { label: String(dateStr), tone: 'muted' };
    if (d < 0) return { label: '已过期 ' + (-d) + ' 天', tone: 'muted' };
    if (d === 0) return { label: '今天到期', tone: 'danger' };
    if (d === 1) return { label: '明天到期', tone: 'danger' };
    if (d <= 3) return { label: '还剩 ' + d + ' 天', tone: 'danger' };
    if (d <= 10) return { label: '还剩 ' + d + ' 天', tone: 'warn' };
    return { label: '还剩 ' + d + ' 天', tone: 'ok' };
  }

  function link(u, text) {
    return '<a class="src-link" href="' + esc(safeUrl(u)) + '" target="_blank" rel="noopener noreferrer">' + esc(text || '来源') + '</a>';
  }

  function addDays(a, b) {
    var da = dayDiff(a), db = dayDiff(b);
    if (da === null && db === null) return 0;
    if (da === null) return 1;
    if (db === null) return -1;
    return da - db;
  }

  /* ── Stats & hero ─────────────────────────────────── */
  function nearestDeadline(deadlines) {
    var best = null;
    (deadlines || []).forEach(function (d) {
      var c = dayDiff(d.date);
      if (c === null || c < 0) return;
      if (!best || c < best.diff) best = { diff: c, item: d.item, date: d.date };
    });
    return best;
  }

  function renderHero() {
    var d = state.data;
    var eps = (d.episodes || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var latest = eps[0];
    $('hero-meta').innerHTML =
      '最近更新 <b>' + esc(fmtDateTime(d.updatedAt)) + '</b> · 共 ' + eps.length + ' 期' +
      (latest ? ' · 最新一期 ' + esc(latest.date) : '') +
      ' · 数据来自每日实测与官方口径';

    var near = nearestDeadline(d.deadlines);
    var nearLabel = '—', nearNote = '暂无未来截止项';
    if (near) {
      nearLabel = near.diff === 0 ? '今天到期' : near.diff === 1 ? '明天到期' : '还剩 ' + near.diff + ' 天';
      nearNote = near.item;
    }
    $('stats').innerHTML =
      '<div class="stat"><span class="stat-label">当前有效</span><span class="stat-value">' + (d.active || []).length + '</span><span class="stat-note">个渠道 / 优惠</span></div>' +
      '<div class="stat"><span class="stat-label">近期截止</span><span class="stat-value">' + (d.deadlines || []).length + '</span><span class="stat-note">个时间节点</span></div>' +
      '<div class="stat"><span class="stat-label">最近截止</span><span class="stat-value">' + esc(nearLabel) + '</span><span class="stat-note" title="' + esc(nearNote) + '">' + esc(nearNote) + '</span></div>' +
      '<div class="stat"><span class="stat-label">历史日报</span><span class="stat-value">' + eps.length + '</span><span class="stat-note">' + (latest ? '最新 ' + esc(fmtDateTime(latest.generatedAt || latest.date)) : '') + '</span></div>';

    $('footer-updated').textContent = '数据更新于 ' + fmtDateTime(d.updatedAt) + ' · 共 ' + eps.length + ' 期';
  }

  /* ── Active offers ────────────────────────────────── */
  function renderOffers() {
    var active = state.data.active || [];
    $('active-count').textContent = active.length + ' 项';
    $('offers').innerHTML = active.map(function (o, i) {
      var hay = [o.name, o.quota, o.terms, o.note, o.source].join(' ').toLowerCase();
      return (
        '<article class="offer-card" data-search="' + esc(hay) + '">' +
          '<div class="offer-head"><h3>' + esc(o.name || '未命名渠道') + '</h3><span class="offer-index">#' + (i + 1) + '</span></div>' +
          (o.quota ? '<p class="offer-quota">' + esc(o.quota) + '</p>' : '') +
          (o.terms ? '<p class="offer-terms">' + esc(o.terms) + '</p>' : '') +
          (o.note ? '<p class="offer-note">' + esc(o.note) + '</p>' : '') +
          '<div class="offer-foot"><span class="src-note">' + esc(o.note && o.note.indexOf('待核实') >= 0 ? '口径待核实' : '官方口径 / 实测') + '</span>' + link(o.source) + '</div>' +
        '</article>'
      );
    }).join('');
    applySearch();
  }

  function applySearch() {
    var q = state.query.trim().toLowerCase();
    var cards = Array.prototype.slice.call(document.querySelectorAll('#offers .offer-card'));
    var shown = 0;
    cards.forEach(function (card) {
      var hit = !q || (card.getAttribute('data-search') || '').indexOf(q) >= 0;
      card.hidden = !hit;
      if (hit) shown++;
    });
    $('offers-empty').hidden = shown !== 0;
    $('search-hint').textContent = q ? ('显示 ' + shown + ' / ' + cards.length + ' 项') : '';
  }

  /* ── Deadlines ────────────────────────────────────── */
  function renderDeadlines() {
    var list = (state.data.deadlines || []).slice().sort(function (a, b) {
      var ca = dayDiff(a.date), cb = dayDiff(b.date);
      var pa = ca === null || ca < 0 ? 1 : 0, pb = cb === null || cb < 0 ? 1 : 0;
      if (pa !== pb) return pa - pb;
      return addDays(a.date, b.date);
    });
    $('deadline-count').textContent = list.length + ' 个';
    $('deadlines-list').innerHTML = list.map(function (d) {
      var c = countdown(d.date);
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d.date || ''));
      var md = m ? m[2] + '-' + m[3] : (d.date || '—');
      var year = m ? m[1] : '';
      return (
        '<li class="deadline-row tone-' + c.tone + '">' +
          '<div class="dl-date"><span class="dl-md">' + esc(md) + '</span><span class="dl-year">' + esc(year) + '</span></div>' +
          '<div class="dl-main"><div class="dl-item">' + esc(d.item || '') + '</div>' + (d.note ? '<div class="dl-note">' + esc(d.note) + '</div>' : '') + '</div>' +
          '<span class="dl-tag tone-' + c.tone + '">' + esc(c.label) + '</span>' +
          link(d.source) +
        '</li>'
      );
    }).join('');
  }

  /* ── History ──────────────────────────────────────── */
  function epSources(ep) {
    var srcs = Array.isArray(ep.sources) ? ep.sources.filter(Boolean) : [];
    if (!srcs.length) return '';
    return '<div class="ep-sources"><span>来源：</span>' + srcs.map(function (u) {
      return '<a href="' + esc(safeUrl(u)) + '" target="_blank" rel="noopener noreferrer" title="' + esc(u) + '">' + esc(shortUrl(u)) + '</a>';
    }).join('') + '</div>';
  }

  function renderHistory() {
    var eps = (state.data.episodes || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    $('history-count').textContent = eps.length + ' 期';
    $('history-list').innerHTML = eps.map(function (ep, idx) {
      var expiring = (ep.expiring || []).slice().sort(function (a, b) { return addDays(a.deadline, b.deadline); });
      var deals = ep.newDeals || [];
      var shrink = ep.shrink || [];
      var expHtml = expiring.length ? expiring.map(function (x) {
        var c = countdown(x.deadline);
        return '<li><span class="li-main">' + esc(x.item || '') + '</span>' +
          '<span class="li-meta"><span class="mini-tag ' + c.tone + '">' + esc(c.label) + '</span>' +
          (x.deadline ? '<span>' + esc(x.deadline) + '</span>' : '') + '</span>' +
          (x.note ? '<span class="li-note">' + esc(x.note) + '</span>' : '') +
          (x.source ? '<a href="' + esc(safeUrl(x.source)) + '" target="_blank" rel="noopener noreferrer">来源 ↗</a>' : '') +
        '</li>';
      }).join('') : '<li class="ep-empty">本期无临近到期项</li>';
      var dealHtml = deals.length ? deals.map(function (x) {
        return '<li><span class="li-main">' + esc(x.name || '') + '</span>' +
          (x.quota ? '<span class="li-note">' + esc(x.quota) + '</span>' : '') +
          '<span class="li-meta">' + (x.gate ? '<span class="mini-tag brand">' + esc(x.gate) + '</span>' : '') +
          (x.validity ? '<span class="mini-tag muted">' + esc(x.validity) + '</span>' : '') + '</span>' +
          (x.note ? '<span class="li-note">' + esc(x.note) + '</span>' : '') +
          (x.source ? '<a href="' + esc(safeUrl(x.source)) + '" target="_blank" rel="noopener noreferrer">来源 ↗</a>' : '') +
        '</li>';
      }).join('') : '<li class="ep-empty">本期无新增优惠</li>';
      var shrinkHtml = shrink.length ? shrink.map(function (x) {
        return '<li><span class="li-main">' + esc(x.item || '') + '</span>' +
          (x.detail ? '<span class="li-note">' + esc(x.detail) + '</span>' : '') +
          (x.source ? '<a href="' + esc(safeUrl(x.source)) + '" target="_blank" rel="noopener noreferrer">来源 ↗</a>' : '') +
        '</li>';
      }).join('') : '<li class="ep-empty">本期无缩水 / 下线</li>';

      return (
        '<details class="episode" id="ep-' + esc(ep.date) + '"' + (idx === 0 ? ' open' : '') + '>' +
          '<summary>' +
            '<div class="ep-date"><b>' + esc(String(ep.date || '').slice(5)) + '</b><span>' + esc(String(ep.date || '').slice(0, 4)) + '</span></div>' +
            '<div class="ep-title">' + (idx === 0 ? '<span class="ep-tag">最新</span>' : '') + '<strong>' + esc(ep.date) + ' 日报</strong>' +
              '<span class="ep-counts"><span>到 <b>' + expiring.length + '</b></span><span>新增 <b>' + deals.length + '</b></span><span>缩水 <b>' + shrink.length + '</b></span></span>' +
            '</div>' +
            '<span class="ep-chev" aria-hidden="true">▾</span>' +
          '</summary>' +
          '<div class="ep-body">' +
            (ep.action ? '<div class="action-box"><span class="action-label">今日建议</span><p>' + esc(ep.action) + '</p></div>' : '') +
            '<div class="ep-grid">' +
              '<section class="ep-col"><h4>🔴 临近到期 <span class="col-count">' + expiring.length + '</span></h4><ul>' + expHtml + '</ul></section>' +
              '<section class="ep-col"><h4>🆕 新增优惠 <span class="col-count">' + deals.length + '</span></h4><ul>' + dealHtml + '</ul></section>' +
              '<section class="ep-col"><h4>📉 缩水 / 下线 <span class="col-count">' + shrink.length + '</span></h4><ul>' + shrinkHtml + '</ul></section>' +
            '</div>' +
            epSources(ep) +
          '</div>' +
        '</details>'
      );
    }).join('');
  }

  /* ── Toast & polling ──────────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    requestAnimationFrame(function () { el.classList.add('show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { el.hidden = true; }, 240);
    }, 2600);
  }

  function renderAll() {
    renderHero();
    renderOffers();
    renderDeadlines();
    renderHistory();
  }

  var servedOverHttp = location.protocol === 'http:' || location.protocol === 'https:';
  var lastStamp = JSON.stringify(state.data);
  function poll() {
    if (!servedOverHttp || !window.fetch) return;
    fetch('./data.json?ts=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (next) {
        if (!next || !Array.isArray(next.episodes)) return;
        var stamp = JSON.stringify(next);
        if (stamp === lastStamp) return;
        lastStamp = stamp;
        state.data = next;
        renderAll();
        toast('数据已更新 · ' + fmtDateTime(next.updatedAt));
      })
      .catch(function () { /* 离线或 file://，下次再试 */ });
  }
  if (servedOverHttp) setInterval(poll, 25000);

  /* ── Events ───────────────────────────────────────── */
  $('search').addEventListener('input', function (e) {
    state.query = e.target.value || '';
    applySearch();
  });

  $('reload').addEventListener('click', function () {
    if (servedOverHttp) { poll(); toast('已检查更新'); }
    else location.reload();
  });

  renderAll();
})();
