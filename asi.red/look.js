(function () {
  var r = document.documentElement;
  function set() {
    var c = getComputedStyle(r).getPropertyValue('--barbg').trim() || getComputedStyle(document.body).backgroundColor;
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { if (m.content !== c) m.content = c; });
  }
  new MutationObserver(function () { requestAnimationFrame(set); }).observe(r, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('load', set); set();

  function sheets() { return [].slice.call(document.querySelectorAll('.toc[open],.menu details[open]')); }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a');
    sheets().forEach(function (d) { if (link || !d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    sheets().forEach(function (d) { d.open = false; d.querySelector('summary').focus(); });
  });
})();
