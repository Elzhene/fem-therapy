/* Прогресс хранится в браузере читательницы (localStorage). Никуда не отправляется. */
(function () {
  var KEY = 'femtherapy:v1';
  var mem = { lessons: {} };
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.lessons) return s; } catch (e) {}
    return mem;
  }
  function save(s) { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  var C = window.COURSE, flat = [];
  var EN = document.documentElement.lang === 'en', E = window.COURSE_EN;
  if (EN && E) {
    C.modules.forEach(function (m) {
      var em = E.modules[m.id]; if (em) { m.title = em.title; m.blurb = em.blurb; }
      m.lessons.forEach(function (l) { if (E.titles[l[0]]) l[1] = E.titles[l[0]]; l[4] = l[2]; l[2] = E.ready.indexOf(l[0]) > -1; });
    });
  }
  C.modules.forEach(function (m) {
    m.lessons.forEach(function (l) { flat.push({ id: l[0], title: l[1], ready: !!l[2], module: m }); });
  });

  var FC = window.FC = {
    flat: flat,
    isDone: function (id) { return !!load().lessons[id]; },
    result: function (id) { return load().lessons[id] || null; },
    setDone: function (id, score, total) {
      var s = load(); s.lessons[id] = { score: score, total: total, at: new Date().toISOString().slice(0, 10) }; save(s);
      FC.refresh();
    },
    stats: function () {
      var s = load(), done = 0;
      flat.forEach(function (l) { if (s.lessons[l.id]) done++; });
      return { done: done, total: flat.length, ready: flat.filter(function (l) { return l.ready; }).length };
    },
    next: function (fromId) {
      var i = fromId ? flat.findIndex(function (l) { return l.id === fromId; }) : -1;
      for (var k = i + 1; k < flat.length; k++) if (flat[k].ready) return flat[k];
      return null;
    },
    firstOpen: function () {
      for (var k = 0; k < flat.length; k++) if (flat[k].ready && !FC.isDone(flat[k].id)) return flat[k];
      return null;
    },
    exportCode: function () {
      return 'FT1-' + btoa(unescape(encodeURIComponent(JSON.stringify(load()))));
    },
    importCode: function (code) {
      try {
        code = String(code).trim();
        if (code.indexOf('FT1-') !== 0) return false;
        var s = JSON.parse(decodeURIComponent(escape(atob(code.slice(4)))));
        if (!s || typeof s.lessons !== 'object') return false;
        var merged = load();
        Object.keys(s.lessons).forEach(function (id) { if (!merged.lessons[id]) merged.lessons[id] = s.lessons[id]; });
        save(merged); FC.refresh(); return true;
      } catch (e) { return false; }
    },
    reset: function () { save({ lessons: {} }); FC.refresh(); },
    refresh: function () {
      var st = FC.stats(), pct = st.total ? Math.round(st.done * 100 / st.total) : 0;
      document.querySelectorAll('[data-progress-text]').forEach(function (n) { n.textContent = (EN ? st.done + ' of ' + st.total + ' lessons' : st.done + ' из ' + st.total + ' уроков'); });
      document.querySelectorAll('[data-progress-bar]').forEach(function (n) { n.style.width = pct + '%'; });
      document.querySelectorAll('[data-progress-meter]').forEach(function (n) { n.setAttribute('aria-valuenow', pct); });
      document.dispatchEvent(new CustomEvent('fc:update'));
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    /* ссылка на поддержку показывается, только если указан адрес */
    var hasSupport = C.support.some(function (s) { return s.url; });
    document.querySelectorAll('[data-support-link]').forEach(function (a) { a.hidden = !hasSupport; });

    /* подвал урока: следующий урок и отметка */
    var id = document.body.getAttribute('data-lesson');
    if (id) {
      var nav = document.getElementById('lesson-nav');
      if (nav) {
        var nx = FC.next(id);
        nav.innerHTML = nx
          ? '<a class="btn" href="' + nx.id.replace('.', '-') + '.html">' + (EN ? 'Next lesson: ' : 'Следующий урок: ') + nx.id + '</a>'
          : '<a class="btn" href="../index.html">' + (EN ? 'Back to contents' : 'К оглавлению') + '</a>';
      }
    }
    FC.refresh();
  });
})();
