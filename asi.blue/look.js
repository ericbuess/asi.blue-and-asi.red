(function () {
  var r = document.documentElement;
  function set() {
    var c = getComputedStyle(r).getPropertyValue('--barbg').trim() || getComputedStyle(document.body).backgroundColor;
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { if (m.content !== c) m.content = c; });
  }
  new MutationObserver(function () { requestAnimationFrame(set); }).observe(r, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('load', set); set();

  var wide = innerWidth, back;
  window.addEventListener('resize', function () {
    if (innerWidth === wide) return;
    wide = innerWidth; r.classList.add('marks-wait'); clearTimeout(back); back = setTimeout(function () { r.classList.remove('marks-wait'); }, 650);
  });

  function sheets() { return [].slice.call(document.querySelectorAll('.toc[open],.menu details[open]')); }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a');
    sheets().forEach(function (d) { if (link || !d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    sheets().forEach(function (d) { d.open = false; d.querySelector('summary').focus(); });
  });

  var foot = document.querySelector('.foot');
  if (foot && window.IntersectionObserver) new IntersectionObserver(function (seen) { r.classList.toggle('at-foot', seen[seen.length - 1].isIntersecting); }).observe(foot);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    if (a.origin !== location.origin || a.pathname !== location.pathname || a.search !== location.search) return;
    if (a.hash.length > 1) { r.classList.add('glide'); return; }
    e.preventDefault();
    if (location.hash) history.replaceState(null, '', a.pathname + a.search);
    r.classList.remove('glide');
    window.scrollTo(0, 0);
    var m = document.getElementById('main');
    if (m) m.focus({ preventScroll: true });
  });
})();
