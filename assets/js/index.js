(function () {
  var EN = document.documentElement.lang === 'en';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    document.querySelectorAll('.lessons li[data-lid]').forEach(function (li) {
      var id = li.getAttribute('data-lid'), old = li.querySelector('.st'); if (old) old.remove();
      if (FC.isDone(id)) { var s = document.createElement('span'); s.className = 'st st--done'; s.textContent = EN ? 'completed' : 'пройден'; li.appendChild(s); }
    });
    var go = FC.firstOpen(), btn = document.getElementById('start');
    if (btn && go) {
      btn.href = 'lessons/' + go.id.replace('.', '-') + '.html';
      btn.textContent = EN ? (FC.stats().done ? 'Continue: lesson ' + go.id : 'Start with lesson ' + go.id) : (FC.stats().done ? 'Продолжить: урок ' + go.id : 'Начать с урока ' + go.id);
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    render();
    document.addEventListener('fc:update', render);
    var code = document.getElementById('code'), msg = document.getElementById('msg');
    var cb = document.getElementById('copy'); if (cb) cb.addEventListener('click', function () {
      code.value = FC.exportCode(); code.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      msg.textContent = EN ? (ok ? 'Code copied. Paste it on the other device and press “Load”.' : 'Please copy the code by hand.') : (ok ? 'Код скопирован. Вставьте его на другом устройстве и нажмите «Загрузить».' : 'Скопируйте код вручную.');
    });
    var lb = document.getElementById('load'); if (lb) lb.addEventListener('click', function () {
      msg.textContent = FC.importCode(code.value) ? (EN ? 'Progress loaded.' : 'Прогресс загружен.') : (EN ? 'Could not read the code. Check that it was pasted in full.' : 'Не получилось прочитать код. Проверьте, что он вставлен целиком.');
    });
  });
})();
