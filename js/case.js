/* Rutgers case study: click an image to see it full size in a viewer, arrow keys to step through. */
(function () {
  var dlg = document.querySelector('dialog.lb');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.cshot'));
  if (!dlg || !shots.length || typeof dlg.showModal !== 'function') return;
  var img = dlg.querySelector('.lb__img');
  var title = dlg.querySelector('.lb__title');
  var scroller = dlg.querySelector('.lb__scroll');
  var cur = 0;

  function show(i) {
    cur = (i + shots.length) % shots.length;
    var s = shots[cur];
    img.src = s.getAttribute('data-src');
    img.alt = s.getAttribute('data-alt');
    title.textContent = (cur + 1) + ' of ' + shots.length + ' · ' + s.getAttribute('data-title');
    scroller.scrollTop = 0;
  }
  shots.forEach(function (s, i) {
    s.addEventListener('click', function () { show(i); dlg.showModal(); });
  });
  dlg.querySelector('.lb__prev').addEventListener('click', function () { show(cur - 1); });
  dlg.querySelector('.lb__next').addEventListener('click', function () { show(cur + 1); });
  dlg.querySelector('.lb__close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
  });
  dlg.addEventListener('close', function () { img.removeAttribute('src'); });
})();
