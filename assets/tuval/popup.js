/* Ana ekran üstünde pencere: arkada ana ekran görünür (dokunulmaz) ve karartılır, pencere .pen. Kapatma ve dışarı dokunma ana ekrana döner.
   Sahne #oyun (eski sayfalar) ya da #scene (Sınırlı Teklif). */
(function () {
  var st = document.createElement('style');
  st.textContent = '.arka{position:absolute;left:0;top:0;width:844px;height:390px;border:0;pointer-events:none}.perde{position:absolute;inset:0;background:rgba(3,7,16,.68)}';
  document.head.appendChild(st);
  (document.getElementById('oyun') || document.getElementById('scene')).insertAdjacentHTML('afterbegin', '<iframe class="arka" id="arka" src="../ana-ekran/?v=69" tabindex="-1" aria-hidden="true" scrolling="no"></iframe><div class="perde" id="perde"></div>');
  var f = document.getElementById('arka');
  f.addEventListener('load', function () { try { f.contentDocument.getElementById('liste').style.display = 'none'; } catch (e) {} });
  document.getElementById('perde').addEventListener('click', function () { location.href = wsDon(); });
})();
