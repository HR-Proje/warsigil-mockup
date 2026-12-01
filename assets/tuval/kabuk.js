/* Sahneyi (844x390) ekrana oranı koruyarak sığdırır; eski ekranlardaki sigdir ile aynıdır. */
(function () {
  var alan = document.getElementById('alan'), sahne = document.getElementById('sahne');
  function sigdir() {
    var w = alan.clientWidth, h = alan.clientHeight, s = Math.min(w / 844, h / 390);
    sahne.style.transform = 'translate(' + ((w - 844 * s) / 2) + 'px,' + ((h - 390 * s) / 2) + 'px) scale(' + s + ')';
    window.WS_OLCEK = s;
  }
  sigdir();
  window.addEventListener('resize', sigdir);
  window.addEventListener('orientationchange', sigdir);
})();
