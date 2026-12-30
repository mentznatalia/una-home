/* Review photo row with a zoom viewer. Click or tap a photo to enlarge; arrows, swipe and Esc work too. */
(function () {
  var overlay, imgEl, countEl, items = [], idx = 0, lastFocus = null, startX = 0;

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'lb';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Photo viewer');
    overlay.innerHTML =
      '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
      '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<img alt="">' +
      '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>' +
      '<div class="lb-count" aria-live="polite"></div>';
    imgEl = overlay.querySelector('img');
    countEl = overlay.querySelector('.lb-count');
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('.lb-close')) close();
      else if (e.target.closest('.lb-prev')) step(-1);
      else if (e.target.closest('.lb-next')) step(1);
    });
    overlay.addEventListener('touchstart', function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    overlay.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  function show() {
    imgEl.src = items[idx].src;
    imgEl.alt = items[idx].alt;
    countEl.textContent = (idx + 1) + ' / ' + items.length;
    var multi = items.length > 1;
    overlay.querySelector('.lb-prev').style.display = multi ? '' : 'none';
    overlay.querySelector('.lb-next').style.display = multi ? '' : 'none';
  }
  function step(d) { idx = (idx + d + items.length) % items.length; show(); }
  function open(list, i) {
    if (!overlay) build();
    items = list; idx = i; lastFocus = document.activeElement;
    show();
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    overlay.querySelector('.lb-close').focus();
  }
  function close() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (!overlay || !overlay.parentNode) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-rv-gallery]').forEach(function (g) {
      var photos = g.querySelectorAll('.rv-photo');
      var list = Array.prototype.map.call(photos, function (p) {
        var im = p.querySelector('img');
        return { src: im.getAttribute('src'), alt: im.getAttribute('alt') || '' };
      });
      photos.forEach(function (p, i) {
        p.addEventListener('click', function () { open(list, i); });
      });
    });
  });
})();
