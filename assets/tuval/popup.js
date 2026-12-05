/* Ana ekran üstünde pencere: arkada ana ekran görünür (dokunulmaz) ve karartılır, pencere .pen. Kapatma ve dışarı dokunma ana ekrana döner. */
(function () {
  document.getElementById('oyun').insertAdjacentHTML('afterbegin', '<iframe class="arka" id="arka" src="../ana-ekran/?v=63" tabindex="-1" aria-hidden="true" scrolling="no"></iframe><div class="perde" id="perde"></div>');
  var f = document.getElementById('arka');
  f.addEventListener('load', function () { try { f.contentDocument.getElementById('liste').style.display = 'none'; } catch (e) {} });
  document.getElementById('perde').addEventListener('click', function () { location.href = wsDon(); });
})();
