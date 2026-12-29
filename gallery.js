/* Review photo gallery: click a thumbnail to show it in the main frame. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-rv-gallery]').forEach(function (g) {
    var main = g.querySelector('.rv-main');
    var thumbs = g.querySelectorAll('.rv-thumb');
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        var img = t.querySelector('img');
        if (!img) return;
        main.innerHTML = '';
        main.appendChild(img.cloneNode());
        thumbs.forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active');
      });
    });
  });
});
