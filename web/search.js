/* ============================================================
   门户搜索：纯前端，读 window.SEARCH_INDEX（由 build_search.py 生成）
   零依赖，file:// 双击可用。
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.SEARCH_INDEX || [];
  var q = document.getElementById('q');
  var out = document.getElementById('results');
  var hint = document.getElementById('search-hint');
  if (!q || !out) return;

  var LABEL = {
    paper: '论文', book: '书籍', slide: '幻灯片',
    thesis: '学位论文', note: '笔记'
  };
  var ORDER = ['paper', 'book', 'slide', 'thesis', 'note'];
  var LIMIT = 40;

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .normalize ? String(s).toLowerCase().normalize('NFKC') : String(s).toLowerCase();
  }

  // 预归一化，避免每次敲键都重算
  var IDX = DATA.map(function (r) {
    return {
      r: r,
      t: norm(r.t),
      s: norm(r.s),
      g: norm((r.g || []).join(' ')),
      y: norm(r.y)
    };
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function score(e, terms) {
    var sc = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], hit = 0;
      if (e.t.indexOf(t) >= 0) hit += 10;
      if (e.s.indexOf(t) >= 0) hit += 4;
      if (e.g.indexOf(t) >= 0) hit += 2;
      if (e.y === t) hit += 6;
      if (!hit) return -1;
      sc += hit;
    }
    // 标题越短，命中越靠前
    return sc - Math.min(4, e.t.length / 40);
  }

  function render(terms) {
    if (!terms.length) {
      out.innerHTML = '';
      if (hint) hint.textContent = DATA.length + ' 条索引 · 输入标题、会议、年份或主题';
      return;
    }
    var buckets = {};
    var total = 0;
    for (var i = 0; i < IDX.length; i++) {
      var sc = score(IDX[i], terms);
      if (sc < 0) continue;
      var k = IDX[i].r.k || 'paper';
      (buckets[k] || (buckets[k] = [])).push([sc, IDX[i].r]);
      total++;
    }
    var html = '';
    ORDER.forEach(function (k) {
      var list = buckets[k];
      if (!list) return;
      list.sort(function (a, b) { return b[0] - a[0]; });
      var shown = list.slice(0, LIMIT);
      html += '<h2>' + LABEL[k] + ' <span class="badge">' + list.length + '</span></h2><ul class="results">';
      shown.forEach(function (p) {
        var r = p[1];
        html += '<li><a href="' + esc(r.u) + '" target="_blank" rel="noopener">' +
          esc(r.t) + '</a> <span class="meta-line">' + esc(r.s) + '</span></li>';
      });
      html += '</ul>';
      if (list.length > LIMIT) {
        html += '<p class="meta-line" style="color:#4a4a4a">只显示前 ' + LIMIT +
          ' 条，共 ' + list.length + ' 条</p>';
      }
    });
    out.innerHTML = html || '<p class="meta-line">无匹配。</p>';
    if (hint) hint.textContent = '命中 ' + total + ' 条';
  }

  var timer = null;
  q.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var v = q.value.trim();
      render(v ? norm(v).split(/\s+/) : []);
    }, 60);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== q) {
      e.preventDefault();
      q.focus();
      q.select();
    } else if (e.key === 'Escape') {
      q.value = '';
      render([]);
      q.blur();
    }
  });

  render([]);
})();
