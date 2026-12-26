// Runs in the head, before the first paint. It brings back the choice of Tell / Show / Both, paints the switch of the theme, and
// sends the words of a search field to the search page behind the "#", so that no server gets them.
(function () {
  var root = document.documentElement;
  var KEY = 'courses';
  var read = function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } };
  var keep = function (key, value) { try { localStorage.setItem(key, value); } catch (e) { /* The choice then holds for this page. */ } };
  var courses = read(KEY);
  // An address of /pair/ that names two things has an answer: the page keeps room for it.
  if (/^\/pair\/$/.test(location.pathname) && /[?&]from=.+&to=./.test(location.search)) root.setAttribute('data-asked', '');
  if (courses === 'tell' || courses === 'show') root.setAttribute('data-courses', courses);
  addEventListener('DOMContentLoaded', function () {
    var kept = document.getElementById('sw-' + (root.getAttribute('data-courses') || 'both'));
    if (kept) kept.checked = true;
    document.querySelectorAll('input[name="courses"]').forEach(function (input) {
      input.addEventListener('change', function () { root.setAttribute('data-courses', input.value); keep(KEY, input.value); });
    });
    var button = document.querySelector('[data-switch="theme"]');
    if (button) {
      var dark = function () { return (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'; };
      var paint = function () { button.textContent = dark() ? button.dataset.light : button.dataset.dark; };
      button.addEventListener('click', function () { root.dataset.theme = dark() ? 'light' : 'dark'; keep('theme', root.dataset.theme); paint(); });
      paint();
      button.hidden = false;
    }
    document.querySelectorAll('form[data-find]').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        var words = form.querySelector('input').value.trim();
        if (!words) return;
        event.preventDefault();
        location.href = '/search/#' + new URLSearchParams({ q: words, in: form.dataset.find });
      });
    });
    // The picture behind a notice comes only when the visitor asks for it.
    document.querySelectorAll('.m-veil-open a').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        var img = new Image(Number(link.dataset.w), Number(link.dataset.h));
        img.src = link.href; img.alt = link.dataset.alt || '';
        link.parentElement.replaceWith(img);
      });
    });
  });
})();
