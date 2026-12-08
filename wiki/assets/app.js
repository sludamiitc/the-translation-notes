/* ============ 图形学论文库 Wiki —— 论文库搜索页 ============ */
(function () {
  'use strict';
  var root = document.getElementById('papers-app');
  if (!root) return;

  var P = window.PAPERS || [];
  var D = window.DOMAINS || [];
  var C = window.CATEGORIES || [];
  var A = window.AREAS || {};
  var base = root.getAttribute('data-base') || '..';
  var PAGE = 200;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function encPath(f) { return f.split('/').map(encodeURIComponent).join('/'); }
  function pl(f) { return base + '/papers/' + encPath(f); }

  var catZh = {};
  C.forEach(function (x) { catZh[x.a + '/' + x.c] = x.zh; });
  var domZh = {};
  D.forEach(function (x) { domZh[x.id] = x.zh; });

  function uniq(arr) {
    var seen = {}, out = [];
    arr.forEach(function (v) { if (!seen[v]) { seen[v] = 1; out.push(v); } });
    return out;
  }

  // ---------- filters ----------
  var qEl = document.getElementById('f-q');
  var domEl = document.getElementById('f-dom');
  var catEl = document.getElementById('f-cat');
  var venEl = document.getElementById('f-ven');
  var fromEl = document.getElementById('f-from');
  var toEl = document.getElementById('f-to');
  var orgEl = document.getElementById('f-org');
  var sortEl = document.getElementById('f-sort');
  var tableEl = document.getElementById('papers-tbody');
  var barEl = document.getElementById('papers-bar');
  var moreEl = document.getElementById('papers-more');

  // option lists
  var venues = {};
  P.forEach(function (r) { if (r.v) venues[r.v] = (venues[r.v] || 0) + 1; });
  var vlist = Object.keys(venues).sort(function (a, b) { return venues[b] - venues[a]; });
  var vAll = document.createElement('option'); vAll.value = ''; vAll.textContent = '全部出处';
  venEl.appendChild(vAll);
  vlist.forEach(function (v) {
    var o = document.createElement('option'); o.value = v; o.textContent = v + '（' + venues[v] + '）';
    venEl.appendChild(o);
  });
  var optAll = document.createElement('option'); optAll.value = ''; optAll.textContent = '全部领域';
  domEl.appendChild(optAll);
  D.forEach(function (d) {
    var o = document.createElement('option'); o.value = d.id; o.textContent = d.zh;
    domEl.appendChild(o);
  });
  var catAll = document.createElement('option'); catAll.value = ''; catAll.textContent = '全部子类';
  catEl.appendChild(catAll);
  var byArea = {};
  C.forEach(function (x) { (byArea[x.a] = byArea[x.a] || []).push(x); });
  Object.keys(byArea).forEach(function (a) {
    var og = document.createElement('optgroup'); og.label = A[a] || a;
    byArea[a].forEach(function (x) {
      var o = document.createElement('option'); o.value = x.a + '/' + x.c; o.textContent = x.zh;
      og.appendChild(o);
    });
    catEl.appendChild(og);
  });

  var domCats = {};
  D.forEach(function (d) { domCats[d.id] = (d.cats || []).join('|'); });

  // ---------- state ----------
  var state = { q: '', dom: '', cat: '', ven: '', from: '', to: '', org: '', sort: 'year-desc', shown: PAGE };
  var url = new URLSearchParams(location.search);
  state.q = url.get('q') || '';
  state.dom = url.get('d') || '';
  state.cat = url.get('c') || '';
  state.ven = url.get('v') || '';
  state.org = url.get('o') || '';
  qEl.value = state.q; domEl.value = state.dom; catEl.value = state.cat;
  venEl.value = state.ven; orgEl.value = state.org;

  function currentDomain() {
    for (var i = 0; i < D.length; i++) if (D[i].id === state.dom) return D[i];
    return null;
  }

  function filtered() {
    var d = currentDomain();
    var cats = d ? (d.cats || []) : null;
    var from = state.from ? parseInt(state.from, 10) : 0;
    var to = state.to ? parseInt(state.to, 10) : 9999;
    var q = state.q.toLowerCase();
    var out = [];
    for (var i = 0; i < P.length; i++) {
      var r = P[i];
      if (cats && cats.indexOf(r.a + '/' + r.c) < 0) continue;
      if (state.cat && (r.a + '/' + r.c) !== state.cat) continue;
      if (state.ven && r.v !== state.ven) continue;
      if (state.org && r.o !== state.org) continue;
      var y = parseInt(r.y, 10);
      if (state.from && !(y >= from)) continue;
      if (state.to && !(y <= to)) continue;
      if (q && (r.t.toLowerCase().indexOf(q) < 0 &&
                (r.v || '').toLowerCase().indexOf(q) < 0 &&
                String(r.y).indexOf(q) < 0)) continue;
      out.push(r);
    }
    if (state.sort === 'year-desc') out.sort(function (x, z) { return (parseInt(z.y) || 0) - (parseInt(x.y) || 0) || x.t.localeCompare(z.t); });
    else if (state.sort === 'year-asc') out.sort(function (x, z) { return (parseInt(x.y) || 0) - (parseInt(z.y) || 0) || x.t.localeCompare(z.t); });
    else out.sort(function (x, z) { return x.t.localeCompare(z.t); });
    return out;
  }

  function rowHtml(r, idx) {
    var bits = [];
    if (r.o === 'rtr4') bits.push('<span class="badge src-rtr4">RTR4</span>');
    else bits.push('<span class="badge src-lib">原库</span>');
    var y = String(r.y || '');
    if (y && parseInt(y, 10) >= 2020) bits.push('<span class="badge recent">新</span>');
    return '<tr>' +
      '<td class="year">' + esc(r.y || '—') + '</td>' +
      '<td class="venue" title="' + esc(r.v) + '">' + esc(r.v || '—') + '</td>' +
      '<td class="title"><a href="' + pl(r.f) + '" target="_blank" rel="noopener">' + esc(r.t) + '</a>' +
      ' <span class="tbadges">' + bits.join(' ') + '</span></td>' +
      '<td>' + esc(catZh[r.a + '/' + r.c] || r.c) + '</td>' +
      '<td class="num">' + esc(r.p || 0) + '</td>' +
      '<td class="num">' + (r.m ? Number(r.m).toFixed(1) : '0.0') + '</td>' +
      '</tr>';
  }

  var lastList = [];
  function apply(keep) {
    var list = filtered();
    lastList = list;
    if (!keep) state.shown = PAGE;
    var n = Math.min(state.shown, list.length);
    var html = '';
    for (var i = 0; i < n; i++) html += rowHtml(list[i], i);
    tableEl.innerHTML = html;
    var label = '<b>' + list.length + '</b> 篇匹配' + (list.length > n ? ' · 已显示 ' + n : '');
    if (state.dom && domZh[state.dom]) label = '领域「' + esc(domZh[state.dom]) + '」· ' + label;
    barEl.innerHTML = label;
    moreEl.style.display = list.length > n ? 'block' : 'none';
  }

  function syncUrl() {
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.dom) p.set('d', state.dom);
    if (state.cat) p.set('c', state.cat);
    if (state.ven) p.set('v', state.ven);
    if (state.org) p.set('o', state.org);
    var s = p.toString();
    history.replaceState(null, '', s ? '?' + s : location.pathname);
  }

  function read() {
    state.q = qEl.value.trim();
    state.dom = domEl.value;
    state.cat = catEl.value;
    state.ven = venEl.value;
    state.from = fromEl.value;
    state.to = toEl.value;
    state.org = orgEl.value;
    state.sort = sortEl.value;
    syncUrl();
    apply(false);
  }

  [qEl, domEl, catEl, venEl, orgEl, sortEl].forEach(function (el) {
    el.addEventListener('input', read);
    el.addEventListener('change', read);
  });
  [fromEl, toEl].forEach(function (el) { el.addEventListener('input', read); });
  moreEl.addEventListener('click', function () { state.shown += PAGE; apply(true); });

  document.getElementById('f-reset').addEventListener('click', function () {
    qEl.value = ''; domEl.value = ''; catEl.value = ''; venEl.value = '';
    fromEl.value = ''; toEl.value = ''; orgEl.value = ''; sortEl.value = 'year-desc';
    read();
  });

  apply(false);
})();
