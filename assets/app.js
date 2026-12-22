/* Daily Token Show — progressive enhancement only.
   All core content is pre-rendered at build time; this script adds:
   - live countdowns (refreshed from the visitor's local date)
   - offer search on the home page
   - automatic reload when a newer report is deployed
   - legacy ?lang= redirects to /zh/ or /
*/
(function () {
  'use strict';

  var lang = document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';

  var LABELS = {
    en: {
      ended: 'Ended',
      endedYesterday: 'Ended yesterday',
      endedAgo: 'Ended {n} days ago',
      today: 'Ends today',
      tomorrow: 'Ends tomorrow',
      endsIn: 'Ends in {n} days',
      inDays: 'In {n} days',
      anytime: 'Could go offline anytime',
      tbd: 'TBA',
      hint: 'Showing {shown} of {total}',
    },
    zh: {
      ended: '已过期',
      endedYesterday: '昨天已过期',
      endedAgo: '已过期 {n} 天',
      today: '今天到期',
      tomorrow: '明天到期',
      endsIn: '还剩 {n} 天',
      inDays: '还剩 {n} 天',
      anytime: '随时可能下线',
      tbd: '待定',
      hint: '显示 {shown} / {total} 项',
    },
  };
  var L = LABELS[lang];

  function dayDiff(dateStr) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
    if (!m) return null;
    var target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }

  function countdown(dateStr) {
    if (!dateStr) return { label: L.tbd, tone: 'muted' };
    if (/随时可能下线/.test(String(dateStr))) return { label: L.anytime, tone: 'warn' };
    var d = dayDiff(dateStr);
    if (d === null) return { label: String(dateStr), tone: 'muted' };
    if (d < 0) {
      var n = -d;
      return { label: n === 1 ? L.endedYesterday : L.endedAgo.replace('{n}', n), tone: 'muted' };
    }
    if (d === 0) return { label: L.today, tone: 'danger' };
    if (d === 1) return { label: L.tomorrow, tone: 'danger' };
    if (d <= 3) return { label: L.endsIn.replace('{n}', d), tone: 'danger' };
    if (d <= 10) return { label: L.endsIn.replace('{n}', d), tone: 'warn' };
    return { label: L.inDays.replace('{n}', d), tone: 'ok' };
  }

  function refreshCountdowns() {
    var nodes = document.querySelectorAll('[data-deadline]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var c = countdown(el.getAttribute('data-deadline'));
      el.textContent = c.label;
      if (el.classList.contains('dl-tag')) el.className = 'dl-tag tone-' + c.tone;
      else if (el.classList.contains('mini-tag')) el.className = 'mini-tag ' + c.tone;
    }
  }

  /* Search (home page) */
  function initSearch() {
    var input = document.getElementById('search');
    if (!input) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('.offer-card'));
    var hint = document.getElementById('search-hint');
    var empty = document.getElementById('offers-empty');

    function apply() {
      var q = (input.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var hit = !q || (card.getAttribute('data-search') || '').indexOf(q) >= 0;
        card.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (hint) hint.textContent = q ? L.hint.replace('{shown}', shown).replace('{total}', cards.length) : '';
    }

    input.addEventListener('input', apply);
    apply();
  }

  /* Reload button */
  function initReload() {
    var btn = document.getElementById('reload');
    if (btn) btn.addEventListener('click', function () { location.reload(); });
  }

  /* Auto-reload when a newer build is live */
  function initAutoReload() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    var current = document.documentElement.getAttribute('data-updated-at') || '';
    if (!current) return;
    var busy = false;

    function check() {
      if (busy || document.hidden) return;
      busy = true;
      fetch('/data.json?ts=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (next) {
          busy = false;
          if (next && next.updatedAt && next.updatedAt !== current) location.reload();
        })
        .catch(function () { busy = false; });
    }

    // 60 秒一次、标签页隐藏时暂停：既能及时发现新一期，也不把访问数据刷高。
    setInterval(check, 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  }

  /* Legacy ?lang= links → language-specific paths */
  function initLegacyLang() {
    try {
      var params = new URLSearchParams(location.search || '');
      var q = params.get('lang');
      if (q !== 'zh' && q !== 'en') return;
      var path = location.pathname || '/';
      var isZhPath = path === '/zh' || path.indexOf('/zh/') === 0;
      if (q === 'zh' && !isZhPath) {
        var target = path === '/' ? '/zh/' : '/zh' + path;
        location.replace(target + (location.hash || ''));
      } else if (q === 'en' && isZhPath) {
        var rest = path.replace(/^\/zh(?=\/|$)/, '') || '/';
        location.replace(rest + (location.hash || ''));
      }
    } catch (e) { /* older browser */ }
  }

  initLegacyLang();
  refreshCountdowns();
  initSearch();
  initReload();
  initAutoReload();
})();
