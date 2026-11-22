/* Ivan Balasi homepage — photo gallery tabs and click-to-play Vimeo.
   The question rows are native <details>, so they need no script. */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  if (!tabs.length) return;

  function show(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { show(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); show(next, true); }
    });
  });
})();

/* Click-to-play Vimeo. Only runs where a page may embed Vimeo (a file on your computer, localhost
   or ivanbalasi.com). Anywhere else the cards stay normal links that open Vimeo in a new tab. */
(function () {
  var host = location.hostname.replace(/^www\./, '');
  var canEmbed = location.protocol === 'file:' || host === 'ivanbalasi.com' || host === 'localhost' || host === '127.0.0.1';
  var dlg = document.querySelector('dialog.player');
  var cards = document.querySelectorAll('a.vcard[data-vimeo]');
  if (!canEmbed || !dlg || typeof dlg.showModal !== 'function' || !cards.length) return;

  var frame = dlg.querySelector('.player__frame');
  var openLink = dlg.querySelector('.player__open');

  function stop() { frame.innerHTML = ''; }

  cards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://player.vimeo.com/video/' + card.dataset.vimeo + '?h=' + card.dataset.hash + '&autoplay=1&dnt=1';
      f.title = card.dataset.title || 'Video';
      f.allow = 'autoplay; fullscreen; picture-in-picture';
      f.setAttribute('allowfullscreen', '');
      stop();
      frame.appendChild(f);
      openLink.href = card.href;
      dlg.showModal();
    });
  });

  dlg.querySelector('.player__close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', stop);
})();
