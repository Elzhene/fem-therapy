/* Тест в уроке: один верный ответ на вопрос, урок засчитывается при 60% и выше. */
var EN_ = document.documentElement.lang === 'en';
(function () {
  function init(form) {
    var lesson = document.body.getAttribute('data-lesson');
    var pass = parseFloat(form.getAttribute('data-pass') || '0.6');
    var qs = Array.prototype.slice.call(form.querySelectorAll('.q'));
    var result = form.querySelector('.quiz__result');
    var btn = form.querySelector('.quiz__check');

    function verdict(ok) {
      return '<span class="verdict verdict--' + (ok ? 'ok' : 'no') + '"><svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><use href="#i-' + (ok ? 'ok' : 'no') + '"/></svg>' + (ok ? (EN_ ? 'Correct' : 'Верно') : (EN_ ? 'Not quite' : 'Не совсем')) + '</span>';
    }
    function reset() {
      qs.forEach(function (q) {
        q.classList.remove('q--ok', 'q--no');
        q.querySelectorAll('input').forEach(function (i) { i.checked = false; i.disabled = false; });
        q.querySelectorAll('label').forEach(function (l) { l.classList.remove('is-right'); });
        var w = q.querySelector('.q__why'); if (w) { w.hidden = true; w.innerHTML = w.getAttribute('data-text') || ''; }
      });
      result.hidden = true; result.innerHTML = '';
      btn.hidden = false;
    }
    qs.forEach(function (q) { var w = q.querySelector('.q__why'); if (w) w.setAttribute('data-text', w.innerHTML); });

    btn.addEventListener('click', function () {
      var right = 0, empty = 0;
      qs.forEach(function (q) {
        var chosen = q.querySelector('input:checked');
        if (!chosen) empty++;
      });
      if (empty) {
        result.hidden = false;
        result.innerHTML = '<p>' + (EN_ ? 'Please answer every question: ' + empty + ' left.' : 'Ответьте на все вопросы: осталось ' + empty + '.') + '</p>';
        return;
      }
      qs.forEach(function (q) {
        var key = q.getAttribute('data-correct');
        var chosen = q.querySelector('input:checked');
        var ok = chosen.value === key;
        if (ok) right++;
        q.classList.add(ok ? 'q--ok' : 'q--no');
        q.querySelectorAll('input').forEach(function (i) { i.disabled = true; });
        var good = q.querySelector('input[value="' + key + '"]');
        if (good) good.closest('label').classList.add('is-right');
        var w = q.querySelector('.q__why');
        if (w) { w.innerHTML = verdict(ok) + '<p>' + w.getAttribute('data-text') + '</p>'; w.hidden = false; }
      });
      btn.hidden = true;
      var plain = form.hasAttribute('data-plain');
      var ok = right / qs.length >= pass;
      var html = '<p><strong>' + (EN_ ? 'Correct: ' + right + ' of ' + qs.length + '.' : 'Верно ' + right + ' из ' + qs.length + '.') + '</strong> ';
      if (plain) {
        html += '</p><button type="button" class="btn btn--ghost quiz__again">' + (EN_ ? 'Take it again' : 'Пройти ещё раз') + '</button>';
      } else if (ok) {
        html += (EN_ ? 'Lesson completed.' : 'Урок пройден.') + '</p>';
        if (lesson && window.FC) window.FC.setDone(lesson, right, qs.length);
      } else {
        html += (EN_ ? 'A mistake resets nothing: read the explanations above and try again.</p><button type="button" class="btn btn--ghost quiz__again">Try again</button>' : 'Ошибка ничего не обнуляет: прочитайте разбор выше и попробуйте ещё раз.</p><button type="button" class="btn btn--ghost quiz__again">Пройти ещё раз</button>');
      }
      result.hidden = false; result.innerHTML = html;
      var again = result.querySelector('.quiz__again');
      if (again) again.addEventListener('click', function () { reset(); form.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.quiz').forEach(init);
  });
})();
