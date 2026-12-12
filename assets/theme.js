(function () {
  var root = document.documentElement;
  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var COLORS = { dark: '#050505', light: '#F2EDE4' };
  function syncColor() {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', COLORS[current()]);
  }
  if (root.getAttribute('data-theme')) syncColor();
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    syncColor();
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();

// Tracklist (+) buttons: show or hide a song's other platforms in the row below.
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.pl-more');
  if (!b) return;
  var panel = document.getElementById(b.getAttribute('aria-controls'));
  if (!panel) return;
  var open = b.getAttribute('aria-expanded') === 'true';
  b.setAttribute('aria-expanded', open ? 'false' : 'true');
  b.setAttribute('aria-label', (open ? 'More' : 'Fewer') + b.getAttribute('aria-label').replace(/^(More|Fewer)/, ''));
  panel.hidden = open;
});
