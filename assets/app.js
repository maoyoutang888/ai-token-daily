/* Daily Token Show — bilingual, dependency-free site script */
(function () {
  'use strict';

  var DATA = window.__AI_TOKEN_DATA__;
  var app = document.getElementById('app');
  if (!DATA || !Array.isArray(DATA.episodes)) {
    if (app) app.innerHTML = '<div class="noscript">No data found. Run <code>node build-site.mjs</code> first, or open the site through the local server.</div>';
    return;
  }

  var $ = function (id) { return document.getElementById(id); };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var I18N = {
    en: {
      'meta.title': 'Daily Token Show — AI Token Deals, Tracked Daily',
      'meta.desc': 'Free credits, limited-time AI token offers, price cuts and shutdowns — tracked every day. Live offers, upcoming deadlines and daily history in one place.',
      'brand.name': 'Daily Token Show',
      'brand.tag': 'AI token deals, tracked daily',
      'nav.offers': 'Offers',
      'nav.deadlines': 'Deadlines',
      'nav.history': 'History',
      'nav.github': 'GitHub',
      'skip': 'Skip to content',
      'refresh': 'Refresh',
      'hero.eyebrow': 'Free tiers · Limited-time deals · Price cuts',
      'hero.title': 'Every AI token deal worth knowing, tracked daily.',
      'hero.lede': 'We scan GitHub trackers and vendor pages every morning for free credits, limited-time tokens, price cuts and shutdowns — then put the still-live offers, upcoming deadlines and daily history on one page.',
      'hero.cta.offers': 'Browse current offers',
      'hero.cta.deadlines': "See what's ending",
      'stats.offers': 'Live offers',
      'stats.offersNote': 'providers & quotas',
      'stats.deadlines': 'Deadlines',
      'stats.deadlinesNote': 'tracked dates',
      'stats.nearest': 'Next deadline',
      'stats.today': 'Today',
      'stats.tomorrow': 'Tomorrow',
      'stats.days': '{n} days',
      'stats.none': 'Nothing scheduled',
      'stats.history': 'Daily reports',
      'stats.latest': 'Latest {date}',
      'section.offers.title': 'Current offers',
      'section.offers.sub': 'Live free tiers, quotas and signup requirements by provider. Every card links straight to the official entry point.',
      'section.deadlines.title': 'Upcoming deadlines',
      'section.deadlines.sub': 'Countdowns use your local date. Deadlines follow Beijing time (UTC+8).',
      'section.history.title': 'Daily history',
      'section.history.sub': 'Newest first — the latest report is expanded. Click a date to collapse it.',
      'search.placeholder': 'Search providers, quotas or keywords — e.g. OpenRouter, 200 requests/day, no card',
      'search.hint': 'Showing {shown} of {total}',
      'offers.empty': 'No offers match that search. Try another keyword.',
      'deadlines.empty': 'No upcoming deadlines right now.',
      'card.source': 'Source',
      'card.verified': 'Official / tested',
      'card.unverified': 'Quota unverified',
      'count.offer.one': '1 offer',
      'count.offer.many': '{n} offers',
      'count.deadline.one': '1 deadline',
      'count.deadline.many': '{n} deadlines',
      'count.report.one': '1 report',
      'count.report.many': '{n} reports',
      'cd.ended': 'Ended',
      'cd.endedYesterday': 'Ended yesterday',
      'cd.endedAgo': 'Ended {n} days ago',
      'cd.today': 'Ends today',
      'cd.tomorrow': 'Ends tomorrow',
      'cd.endsIn': 'Ends in {n} days',
      'cd.inDays': 'In {n} days',
      'cd.anytime': 'Could go offline anytime',
      'cd.tbd': 'TBA',
      'history.latest': 'LATEST',
      'history.report': '{date} report',
      'history.counts': '{expiring} expiring · {new} new · {shrunk} shrunk',
      'history.action': 'Suggested action',
      'history.col.expiring': 'Expiring soon',
      'history.col.new': 'New offers',
      'history.col.shrink': 'Shrunk / retired',
      'history.empty.expiring': 'No expiring items in this report.',
      'history.empty.new': 'No new offers in this report.',
      'history.empty.shrink': 'No shrinkages or shutdowns in this report.',
      'history.sources': 'Sources:',
      'footer.blurb': 'Daily scan at 9:00 AM Beijing time. Results are written to digest.json and this page rebuilds itself. Information is for personal research only — always confirm details on the vendor page, and check real-name, card and auto-renew terms before claiming.',
      'footer.sources': 'Data sources',
      'footer.src1': '— daily hands-on tracker (expiry checks & debunks)',
      'footer.src2': '— community deal aggregator',
      'footer.src3': '— structured dataset',
      'footer.disclaimer': 'This page only summarizes public information. It never signs up, claims offers or calls APIs on your behalf.',
      'footer.updated': 'Data updated {time} · {n} reports',
      'toast.updated': 'Data updated · {time}',
      'toast.checked': 'Checked for updates',
      'meta.unknown': 'unknown',
    },
    zh: {
      'meta.title': 'AI Token 优惠日报 · 每天自动巡查免费额度与限免',
      'meta.desc': '每天 09:00 自动巡查全网 AI Token 免费额度、限免活动、降价与下线；当前仍有效的优惠、近期截止倒计时与历史日报一页看完。',
      'brand.name': 'AI Token 优惠日报',
      'brand.tag': '每天盯紧 AI Token 羊毛',
      'nav.offers': '当前有效',
      'nav.deadlines': '近期截止',
      'nav.history': '历史日报',
      'nav.github': 'GitHub',
      'skip': '跳到正文',
      'refresh': '刷新',
      'hero.eyebrow': '免费额度 · 限时优惠 · 降价与下线',
      'hero.title': '每天 09:00，替你盯着全网 AI Token 羊毛',
      'hero.lede': '免费额度、限免活动、降价与下线，一页看完。所有条目来自每日实测与官方口径，不确定的会明确标「待核实」。',
      'hero.cta.offers': '查看当前有效优惠',
      'hero.cta.deadlines': '查看近期截止',
      'stats.offers': '当前有效',
      'stats.offersNote': '个渠道 / 优惠',
      'stats.deadlines': '近期截止',
      'stats.deadlinesNote': '个时间节点',
      'stats.nearest': '最近截止',
      'stats.today': '今天',
      'stats.tomorrow': '明天',
      'stats.days': '还剩 {n} 天',
      'stats.none': '暂无',
      'stats.history': '历史日报',
      'stats.latest': '最新 {date}',
      'section.offers.title': '当前仍有效',
      'section.offers.sub': '按渠道列出免费额度与门槛；来源链接直达官方入口。',
      'section.deadlines.title': '近期截止',
      'section.deadlines.sub': '倒计时按浏览器本地日期计算；截止日期以北京时间（UTC+8）为准。',
      'section.history.title': '历史日报',
      'section.history.sub': '按日期倒序；最新一期默认展开，点标题可收起。',
      'search.placeholder': '搜索渠道、额度或关键词，如 OpenRouter / 每天 200 次 / 免绑卡',
      'search.hint': '显示 {shown} / {total} 项',
      'offers.empty': '没有匹配的优惠，换个关键词试试。',
      'deadlines.empty': '当前没有临近截止项。',
      'card.source': '来源',
      'card.verified': '官方口径 / 实测',
      'card.unverified': '口径待核实',
      'count.offer.one': '1 项',
      'count.offer.many': '{n} 项',
      'count.deadline.one': '1 个',
      'count.deadline.many': '{n} 个',
      'count.report.one': '1 期',
      'count.report.many': '{n} 期',
      'cd.ended': '已过期',
      'cd.endedYesterday': '昨天已过期',
      'cd.endedAgo': '已过期 {n} 天',
      'cd.today': '今天到期',
      'cd.tomorrow': '明天到期',
      'cd.endsIn': '还剩 {n} 天',
      'cd.inDays': '还剩 {n} 天',
      'cd.anytime': '随时可能下线',
      'cd.tbd': '待定',
      'history.latest': '最新',
      'history.report': '{date} 日报',
      'history.counts': '到 {expiring} · 新增 {new} · 缩水 {shrunk}',
      'history.action': '今日建议',
      'history.col.expiring': '临近到期',
      'history.col.new': '新增优惠',
      'history.col.shrink': '缩水 / 下线',
      'history.empty.expiring': '本期无临近到期项',
      'history.empty.new': '本期无新增优惠',
      'history.empty.shrink': '本期无缩水 / 下线',
      'history.sources': '来源：',
      'footer.blurb': '每天 09:00（北京时间）自动巡查，结果写入 digest.json 后本页自动重建。信息仅供个人选型参考，以各平台官方页面为准；领取前请留意实名、绑卡与自动续费条款。',
      'footer.sources': '数据来源',
      'footer.src1': '（每日实测，含过期辟谣）',
      'footer.src2': '（活动聚合）',
      'footer.src3': '（结构化数据集）',
      'footer.disclaimer': '本页只做信息汇总，不代为注册、领券或调用 API。',
      'footer.updated': '数据更新于 {time} · 共 {n} 期',
      'toast.updated': '数据已更新 · {time}',
      'toast.checked': '已检查更新',
      'meta.unknown': '未知',
    },
  };

  function initialLang() {
    try {
      var q = new URLSearchParams(location.search || '').get('lang');
      if (q === 'zh' || q === 'en') return q;
    } catch (e) { /* no URLSearchParams / file:// */ }
    try {
      var saved = localStorage.getItem('dts-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) { /* private mode */ }
    return 'en';
  }

  var state = { data: DATA, lang: initialLang(), query: '' };

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    return dict[key] != null ? dict[key] : (I18N.en[key] != null ? I18N.en[key] : key);
  }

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

  /** Pick the localized value of a field; English falls back to Chinese if missing. */
  function pick(obj, field) {
    if (!obj) return '';
    if (state.lang === 'en') {
      var en = obj[field + 'En'];
      if (en !== undefined && en !== null && en !== '') return en;
    }
    var zh = obj[field];
    if (zh !== undefined && zh !== null && zh !== '') return zh;
    return obj[field + 'En'] || '';
  }

  function dateParts(dateStr) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
    if (!m) return null;
    var y = m[1], mm = m[2], dd = m[3];
    var mon = MONTHS[Number(mm) - 1] || mm;
    var day = String(Number(dd));
    return {
      y: y, m: mm, d: dd,
      md: mm + '-' + dd,
      bigEn: mon + ' ' + day,
      fullEn: mon + ' ' + day + ', ' + y,
      fullZh: y + '-' + mm + '-' + dd,
    };
  }

  function fmtDate(dateStr) {
    var p = dateParts(dateStr);
    if (!p) return String(dateStr || '');
    return state.lang === 'en' ? p.fullEn : p.fullZh;
  }

  function fmtUpdated(iso) {
    if (!iso) return t('meta.unknown');
    if (state.lang === 'zh') {
      var m = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})/.exec(String(iso));
      return m ? m[1] + ' ' + m[2] : String(iso);
    }
    var dt = new Date(String(iso));
    if (isNaN(dt.getTime())) return String(iso);
    try {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
      }).format(dt);
    } catch (e) {
      return dt.toLocaleString('en-US');
    }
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
    if (!dateStr) return { label: t('cd.tbd'), tone: 'muted' };
    if (/随时可能下线/.test(String(dateStr))) return { label: t('cd.anytime'), tone: 'warn' };
    var d = dayDiff(dateStr);
    if (d === null) return { label: String(dateStr), tone: 'muted' };
    if (d < 0) {
      var n = -d;
      return { label: n === 1 ? t('cd.endedYesterday') : t('cd.endedAgo').replace('{n}', n), tone: 'muted' };
    }
    if (d === 0) return { label: t('cd.today'), tone: 'danger' };
    if (d === 1) return { label: t('cd.tomorrow'), tone: 'danger' };
    if (d <= 3) return { label: t('cd.endsIn').replace('{n}', d), tone: 'danger' };
    if (d <= 10) return { label: t('cd.endsIn').replace('{n}', d), tone: 'warn' };
    return { label: t('cd.inDays').replace('{n}', d), tone: 'ok' };
  }

  function countLabel(kind, n) {
    var key = 'count.' + kind + '.' + (n === 1 ? 'one' : 'many');
    return t(key).replace('{n}', n);
  }

  function link(u, text) {
    return '<a class="src-link" href="' + esc(safeUrl(u)) + '" target="_blank" rel="noopener noreferrer">' + esc(text || t('card.source')) + '</a>';
  }

  function addDays(a, b) {
    var da = dayDiff(a), db = dayDiff(b);
    if (da === null && db === null) return 0;
    if (da === null) return 1;
    if (db === null) return -1;
    return da - db;
  }

  function isUnverified(item) {
    var zh = String(item.note || '');
    var en = String(item.noteEn || '');
    return /(待核实|未核实|未公布|以控制台为准|以到账为准|与官方不一致|冲突)/.test(zh) ||
      /(unverified|not published|conflict|check the console|check what lands|subject to the console)/i.test(en);
  }

  function sortedEpisodes() {
    return (state.data.episodes || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }

  function nearestDeadline() {
    var best = null;
    (state.data.deadlines || []).forEach(function (d) {
      var c = dayDiff(d.date);
      if (c === null || c < 0) return;
      if (!best || c < best.diff) best = { diff: c, item: d.item, itemEn: d.itemEn, date: d.date };
    });
    return best;
  }

  /* ── Static chrome ─────────────────────────────────── */
  function applyStatic() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('data-lang', state.lang);
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    var ph = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < ph.length; j++) ph[j].setAttribute('placeholder', t(ph[j].getAttribute('data-i18n-placeholder')));
    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('meta.title'));
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('meta.desc'));
    var reload = $('reload');
    if (reload) { reload.setAttribute('aria-label', t('refresh')); reload.setAttribute('title', t('refresh')); }
    $('lang-en').setAttribute('aria-pressed', state.lang === 'en' ? 'true' : 'false');
    $('lang-zh').setAttribute('aria-pressed', state.lang === 'zh' ? 'true' : 'false');
  }

  /* ── Hero + stats ──────────────────────────────────── */
  function renderHero() {
    var d = state.data;
    var eps = sortedEpisodes();
    var latest = eps[0];
    var near = nearestDeadline();
    var updated = fmtUpdated(d.updatedAt);

    $('hero-meta').innerHTML = state.lang === 'en'
      ? 'Last updated <b>' + esc(updated) + '</b> · ' + countLabel('report', eps.length) + ' · Daily scan at 9:00 AM Beijing time (UTC+8)'
      : '最近更新 <b>' + esc(updated) + '</b>（北京时间） · 共 ' + eps.length + ' 期 · 每天 09:00 自动巡查';

    var nearVal = '—', nearNote = t('stats.none');
    if (near) {
      nearVal = near.diff === 0 ? t('stats.today') : near.diff === 1 ? t('stats.tomorrow') : t('stats.days').replace('{n}', near.diff);
      nearNote = pick(near, 'item');
    }

    var stats = [
      { label: t('stats.offers'), value: String((d.active || []).length), note: t('stats.offersNote') },
      { label: t('stats.deadlines'), value: String((d.deadlines || []).length), note: t('stats.deadlinesNote') },
      { label: t('stats.nearest'), value: nearVal, note: nearNote },
      { label: t('stats.history'), value: String(eps.length), note: latest ? t('stats.latest').replace('{date}', fmtDate(latest.date)) : '' },
    ];
    $('stats').innerHTML = stats.map(function (s) {
      return '<div class="stat"><span class="stat-label">' + esc(s.label) + '</span><span class="stat-value">' + esc(s.value) + '</span><span class="stat-note" title="' + esc(s.note) + '">' + esc(s.note) + '</span></div>';
    }).join('');

    var fu = $('footer-updated');
    if (fu) {
      fu.textContent = state.lang === 'en'
        ? t('footer.updated').replace('{time}', updated).replace('{n}', eps.length)
        : t('footer.updated').replace('{time}', updated).replace('{n}', eps.length);
    }
  }

  /* ── Current offers ────────────────────────────────── */
  function renderOffers() {
    var active = state.data.active || [];
    $('active-count').textContent = countLabel('offer', active.length);
    $('offers-grid').innerHTML = active.map(function (o, i) {
      var hay = [o.name, o.nameEn, o.quota, o.quotaEn, o.terms, o.termsEn, o.note, o.noteEn, o.source].join(' ').toLowerCase();
      var unverified = isUnverified(o);
      var name = pick(o, 'name');
      var quota = pick(o, 'quota');
      var terms = pick(o, 'terms');
      var note = pick(o, 'note');
      return (
        '<article class="offer-card" data-search="' + esc(hay) + '">' +
          '<div class="offer-head"><h3>' + esc(name || '—') + '</h3><span class="offer-index">#' + (i + 1) + '</span></div>' +
          (quota ? '<p class="offer-quota">' + esc(quota) + '</p>' : '') +
          (terms ? '<p class="offer-terms">' + esc(terms) + '</p>' : '') +
          (note ? '<p class="offer-note">' + esc(note) + '</p>' : '') +
          '<div class="offer-foot"><span class="src-note' + (unverified ? ' unverified' : '') + '">' + esc(unverified ? t('card.unverified') : t('card.verified')) + '</span>' + link(o.source) + '</div>' +
        '</article>'
      );
    }).join('');
    applySearch();
  }

  function applySearch() {
    var q = state.query.trim().toLowerCase();
    var cards = Array.prototype.slice.call(document.querySelectorAll('#offers-grid .offer-card'));
    var shown = 0;
    cards.forEach(function (card) {
      var hit = !q || (card.getAttribute('data-search') || '').indexOf(q) >= 0;
      card.hidden = !hit;
      if (hit) shown++;
    });
    var empty = $('offers-empty');
    if (empty) empty.hidden = shown !== 0;
    var hint = $('search-hint');
    if (hint) hint.textContent = q ? t('search.hint').replace('{shown}', shown).replace('{total}', cards.length) : '';
  }

  /* ── Deadlines ─────────────────────────────────────── */
  function renderDeadlines() {
    var list = (state.data.deadlines || []).slice().sort(function (a, b) {
      var ca = dayDiff(a.date), cb = dayDiff(b.date);
      var pa = ca === null || ca < 0 ? 1 : 0, pb = cb === null || cb < 0 ? 1 : 0;
      if (pa !== pb) return pa - pb;
      return addDays(a.date, b.date);
    });
    $('deadline-count').textContent = countLabel('deadline', list.length);
    var el = $('deadlines-list');
    if (!list.length) {
      el.innerHTML = '<li class="ep-empty">' + esc(t('deadlines.empty')) + '</li>';
      return;
    }
    el.innerHTML = list.map(function (d) {
      var c = countdown(d.date);
      var p = dateParts(d.date);
      var big = p ? (state.lang === 'en' ? p.bigEn : p.md) : '—';
      var year = p ? p.y : '';
      var item = pick(d, 'item');
      var note = pick(d, 'note');
      return (
        '<li class="deadline-row tone-' + c.tone + '">' +
          '<div class="dl-date"><span class="dl-md">' + esc(big) + '</span><span class="dl-year">' + esc(year) + '</span></div>' +
          '<div class="dl-main"><div class="dl-item">' + esc(item) + '</div>' + (note ? '<div class="dl-note">' + esc(note) + '</div>' : '') + '</div>' +
          '<span class="dl-tag tone-' + c.tone + '">' + esc(c.label) + '</span>' +
          link(d.source) +
        '</li>'
      );
    }).join('');
  }

  /* ── History ───────────────────────────────────────── */
  function epSources(ep) {
    var srcs = Array.isArray(ep.sources) ? ep.sources.filter(Boolean) : [];
    if (!srcs.length) return '';
    return '<div class="ep-sources"><span>' + esc(t('history.sources')) + '</span>' + srcs.map(function (u) {
      return '<a href="' + esc(safeUrl(u)) + '" target="_blank" rel="noopener noreferrer" title="' + esc(u) + '">' + esc(shortUrl(u)) + '</a>';
    }).join('') + '</div>';
  }

  function renderHistory() {
    var eps = sortedEpisodes();
    $('history-count').textContent = countLabel('report', eps.length);
    $('history-list').innerHTML = eps.map(function (ep, idx) {
      var p = dateParts(ep.date);
      var expiring = (ep.expiring || []).slice().sort(function (a, b) { return addDays(a.deadline, b.deadline); });
      var deals = ep.newDeals || [];
      var shrink = ep.shrink || [];
      var action = pick(ep, 'action');

      var expHtml = expiring.length ? expiring.map(function (x) {
        var c = countdown(x.deadline);
        var dp = dateParts(x.deadline);
        return '<li><span class="li-main">' + esc(pick(x, 'item')) + '</span>' +
          '<span class="li-meta"><span class="mini-tag ' + c.tone + '">' + esc(c.label) + '</span>' +
          (dp ? '<span>' + esc(state.lang === 'en' ? dp.fullEn : dp.fullZh) + '</span>' : '') + '</span>' +
          (pick(x, 'note') ? '<span class="li-note">' + esc(pick(x, 'note')) + '</span>' : '') +
          (x.source ? '<a href="' + esc(safeUrl(x.source)) + '" target="_blank" rel="noopener noreferrer">' + esc(t('card.source')) + ' ↗</a>' : '') +
        '</li>';
      }).join('') : '<li class="ep-empty">' + esc(t('history.empty.expiring')) + '</li>';

      var dealHtml = deals.length ? deals.map(function (x) {
        return '<li><span class="li-main">' + esc(pick(x, 'name')) + '</span>' +
          (pick(x, 'quota') ? '<span class="li-note">' + esc(pick(x, 'quota')) + '</span>' : '') +
          '<span class="li-meta">' + (pick(x, 'gate') ? '<span class="mini-tag brand">' + esc(pick(x, 'gate')) + '</span>' : '') +
          (pick(x, 'validity') ? '<span class="mini-tag muted">' + esc(pick(x, 'validity')) + '</span>' : '') + '</span>' +
          (pick(x, 'note') ? '<span class="li-note">' + esc(pick(x, 'note')) + '</span>' : '') +
          (x.source ? '<a href="' + esc(safeUrl(x.source)) + '" target="_blank" rel="noopener noreferrer">' + esc(t('card.source')) + ' ↗</a>' : '') +
        '</li>';
      }).join('') : '<li class="ep-empty">' + esc(t('history.empty.new')) + '</li>';

      var shrinkHtml = shrink.length ? shrink.map(function (x) {
        return '<li><span class="li-main">' + esc(pick(x, 'item')) + '</span>' +
          (pick(x, 'detail') ? '<span class="li-note">' + esc(pick(x, 'detail')) + '</span>' : '') +
          (x.source ? '<a href="' + esc(safeUrl(x.source)) + '" target="_blank" rel="noopener noreferrer">' + esc(t('card.source')) + ' ↗</a>' : '') +
        '</li>';
      }).join('') : '<li class="ep-empty">' + esc(t('history.empty.shrink')) + '</li>';

      var big = p ? (state.lang === 'en' ? p.bigEn : p.md) : ep.date;
      var year = p ? p.y : '';
      var reportTitle = t('history.report').replace('{date}', fmtDate(ep.date));
      var counts = t('history.counts')
        .replace('{expiring}', expiring.length)
        .replace('{new}', deals.length)
        .replace('{shrunk}', shrink.length);

      return (
        '<details class="episode" id="ep-' + esc(ep.date) + '"' + (idx === 0 ? ' open' : '') + '>' +
          '<summary>' +
            '<div class="ep-date"><b>' + esc(big) + '</b><span>' + esc(year) + '</span></div>' +
            '<div class="ep-title">' + (idx === 0 ? '<span class="ep-tag">' + esc(t('history.latest')) + '</span>' : '') + '<strong>' + esc(reportTitle) + '</strong>' +
              '<span class="ep-counts">' + esc(counts) + '</span>' +
            '</div>' +
            '<span class="ep-chev" aria-hidden="true">▾</span>' +
          '</summary>' +
          '<div class="ep-body">' +
            (action ? '<div class="action-box"><span class="action-label">' + esc(t('history.action')) + '</span><p>' + esc(action) + '</p></div>' : '') +
            '<div class="ep-grid">' +
              '<section class="ep-col"><h4>' + esc(t('history.col.expiring')) + ' <span class="col-count">' + expiring.length + '</span></h4><ul>' + expHtml + '</ul></section>' +
              '<section class="ep-col"><h4>' + esc(t('history.col.new')) + ' <span class="col-count">' + deals.length + '</span></h4><ul>' + dealHtml + '</ul></section>' +
              '<section class="ep-col"><h4>' + esc(t('history.col.shrink')) + ' <span class="col-count">' + shrink.length + '</span></h4><ul>' + shrinkHtml + '</ul></section>' +
            '</div>' +
            epSources(ep) +
          '</div>' +
        '</details>'
      );
    }).join('');
  }

  /* ── Toast & polling ───────────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    if (!el) return;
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
        toast(t('toast.updated').replace('{time}', fmtUpdated(next.updatedAt)));
      })
      .catch(function () { /* offline or file:// — retry next tick */ });
  }
  if (servedOverHttp) setInterval(poll, 25000);

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'zh') return;
    state.lang = lang;
    try { localStorage.setItem('dts-lang', lang); } catch (e) { /* ignore */ }
    try {
      var u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    } catch (e) { /* file:// or unsupported */ }
    applyStatic();
    renderAll();
  }

  /* ── Events ────────────────────────────────────────── */
  $('lang-en').addEventListener('click', function () { setLang('en'); });
  $('lang-zh').addEventListener('click', function () { setLang('zh'); });

  $('search').addEventListener('input', function (e) {
    state.query = e.target.value || '';
    applySearch();
  });

  $('reload').addEventListener('click', function () {
    if (servedOverHttp) { poll(); toast(t('toast.checked')); }
    else location.reload();
  });

  applyStatic();
  renderAll();
})();
