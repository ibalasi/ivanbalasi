/* Web work page: filter chips and search. Without JavaScript every project simply stays visible. */
(function () {
  var chips = Array.prototype.slice.call(document.querySelectorAll('.fchip'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.pc'));
  var q = document.getElementById('q');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var archiveWrap = document.getElementById('archive-wrap');
  var featured = document.getElementById('featured');
  var filter = 'all';

  function apply() {
    var term = (q.value || '').trim().toLowerCase();
    var shown = 0;
    items.forEach(function (it) {
      var cats = (it.getAttribute('data-cat') || '').split(' ');
      var okCat = filter === 'all' || cats.indexOf(filter) !== -1;
      var okText = !term || it.textContent.toLowerCase().indexOf(term) !== -1;
      var on = okCat && okText;
      it.hidden = !on;
      if (on) shown++;
    });
    count.textContent = 'Showing ' + shown + ' project' + (shown === 1 ? '' : 's');
    archiveWrap.hidden = !archiveWrap.querySelector('.pc:not([hidden])');
    featured.hidden = !featured.querySelector('.pc:not([hidden])');
    empty.hidden = shown !== 0;
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      filter = c.getAttribute('data-filter');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      apply();
    });
  });
  q.addEventListener('input', apply);
})();
