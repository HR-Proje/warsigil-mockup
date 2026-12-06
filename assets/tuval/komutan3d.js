/* Canlı 3D komutan (İş 75): yükleme, ışık, AnimationMixer, orbit. Fatih'e özel; sayfalar bu modülü kullanır, kendi three.js kodunu yazmaz.
   Sayfada importmap ("three", "three/addons/") ve <script type="module" src=".../komutan3d.js"> bulunur.
   Kullanım: var k = WS_K3D.ac(kap, { mod: 'orbit' | 'sabit' });  k.klip('Hit'); k.saldiri(); k.sifirla(); k.kapat();
   Kurallar: Attack klibi yüklenmez (saldırı hissi efektle verilir); sayfada tek canlı tuval (yenisi açılınca eskisi kapanır);
   GLB tek sefer yüklenir ve önbellekte tutulur; kapatınca renderer, mixer ve denetimler dispose edilir. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { clone as klonla } from 'three/addons/utils/SkeletonUtils.js';

var MODEL = new URL('../model/Fatih_Poz2_Rig_2k.glb', import.meta.url).href;
var KLIPLER = ['Idle', 'Look', 'Hit'];          // Attack kullanılmaz
var GECIS = 0.3;                                // crossFade (sn)
var FOV = 28;
var BOY = 2.05, EN = 1.1;                       // modelin kadraj kutusu (gerçek boy 1,9; ±0,95)
var MAX_PIKSEL = 1.5;                           // telefonda akıcılık için piksel oranı sınırı
var BAK_MIN = 8, BAK_MAX = 10;                  // kullanıcı dokunmuyorken Bak aralığı (sn)

var onbellek = null;                            // GLB tek sefer
function yukle(ilerleme) {
  if (!onbellek) onbellek = new Promise(function (ok, hata) {
    new GLTFLoader().load(MODEL, ok, function (e) { if (ilerleme && e.lengthComputable) ilerleme(e.loaded / e.total); }, hata);
  });
  return onbellek;
}

var aktif = null;                               // sayfada tek canlı tuval

function ac(kap, ayar) {
  ayar = ayar || {};
  if (aktif) aktif.kapat();
  var orbit = ayar.mod !== 'sabit';
  var bak = ayar.bak !== false;
  var kanvas = document.createElement('canvas');
  kanvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:0;' + (orbit ? '' : 'pointer-events:none;');
  kap.appendChild(kanvas);

  var gl;
  try { gl = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { kanvas.remove(); if (ayar.hata) ayar.hata('3d'); return { kapat: function () {}, klip: function () {}, saldiri: function () {}, hasar: function () {}, sifirla: function () {} }; }
  gl.setClearColor(0x000000, 0);

  var sahne = new THREE.Scene();
  var kam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  var tanYari = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  var d0 = 4, dMin = 1.6;
  var hedef0 = new THREE.Vector3(0, 0, 0);
  var denetim = null;

  // Işık: sahne azimutla birlikte döner (model her yönden aydınlık kalır).
  var donanim = new THREE.Group(); sahne.add(donanim);
  donanim.add(new THREE.HemisphereLight(0xdfe6ff, 0x2a2438, 1.5));
  var ana = new THREE.DirectionalLight(0xfff0d6, 2.8); ana.position.set(-2.2, 2.6, 3.4); donanim.add(ana);
  var dolgu = new THREE.DirectionalLight(0x9db4ff, 1.1); dolgu.position.set(3, 0.6, 2.4); donanim.add(dolgu);
  var arka = new THREE.DirectionalLight(0xffd9a0, 1.1); arka.position.set(0.5, 2.2, -3); donanim.add(arka);
  var parlak = new THREE.PointLight(0xffd27a, 0, 4); parlak.position.set(0, 0.3, 1.2); sahne.add(parlak);   // saldırı parlaması

  function boyut() {
    var w = Math.max(1, kap.clientWidth), h = Math.max(1, kap.clientHeight);
    gl.setPixelRatio(Math.min(ayar.piksel || MAX_PIKSEL, (window.devicePixelRatio || 1) * (window.WS_OLCEK || 1)));
    gl.setSize(w, h, false);
    kam.aspect = w / h;
    var a = w / h;
    d0 = Math.max(BOY / 2 / tanYari, EN / 2 / (tanYari * a));
    dMin = d0 * 0.4;
    kam.updateProjectionMatrix();
    if (denetim) { denetim.minDistance = dMin; denetim.maxDistance = d0; }
    if (!orbit || !kam.userData.kuruldu) { kam.position.set(0, 0, d0); kam.lookAt(hedef0); kam.userData.kuruldu = true; }
    else { var o = kam.position.clone().sub(denetim.target); if (o.length() > d0) kam.position.copy(denetim.target).add(o.setLength(d0)); }
  }
  boyut();
  var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(boyut) : null;
  if (ro) ro.observe(kap);

  if (orbit) {
    denetim = new OrbitControls(kam, kanvas);
    denetim.target.copy(hedef0);
    denetim.enablePan = false;
    denetim.enableDamping = true; denetim.dampingFactor = 0.08;
    denetim.rotateSpeed = 0.9; denetim.zoomSpeed = 0.6;
    denetim.minPolarAngle = 0.12; denetim.maxPolarAngle = Math.PI - 0.12;   // üstten ve alttan bakılır, ters dönmez
    denetim.minDistance = dMin; denetim.maxDistance = d0;
    denetim.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    denetim.update();
  }

  var mixer = null, eylem = {}, suan = null, kok = null, bitti = false, raf = 0;
  var saat = new THREE.Clock();
  var dokunuyor = false, sonDokunma = -99, bakSayac = BAK_MIN + Math.random() * (BAK_MAX - BAK_MIN);
  var tween = null;
  var efekt = { son: -99, sure: 0.7, sars: 0 };
  var kipirti = null;

  function klip(ad) {
    var yeni = eylem[ad]; if (!yeni) return;
    if (suan === yeni && ad !== 'Hit') return;
    yeni.reset(); yeni.enabled = true; yeni.setEffectiveTimeScale(1); yeni.setEffectiveWeight(1);
    if (suan && suan !== yeni) yeni.crossFadeFrom(suan, GECIS, false);
    yeni.play(); suan = yeni; api.klip_ad = ad;
    if (ayar.klipDegisti) ayar.klipDegisti(ad);
  }

  function sifirla() {
    if (!denetim) return;
    var fark = kam.position.clone().sub(denetim.target);
    var s0 = new THREE.Spherical().setFromVector3(fark);
    tween = { t: 0, sure: 0.65, r0: s0.radius, th0: s0.theta, ph0: s0.phi, y0: denetim.target.y };
  }

  function kipirtiKur() {
    var n = 46, poz = new Float32Array(n * 3), hiz = [];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, e = (Math.random() - 0.35) * 1.2, v = 0.9 + Math.random() * 1.6;
      poz[i * 3] = Math.cos(a) * 0.05; poz[i * 3 + 1] = 0.25 + Math.random() * 0.2; poz[i * 3 + 2] = 0.35;
      hiz.push(new THREE.Vector3(Math.cos(a) * v * 0.7, e * v * 0.8, Math.abs(Math.sin(a)) * v * 0.6 + 0.4));
    }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(poz, 3));
    var c = document.createElement('canvas'); c.width = c.height = 32;
    var x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,244,200,1)'); gr.addColorStop(0.4, 'rgba(255,184,71,.85)'); gr.addColorStop(1, 'rgba(255,120,30,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    var tex = new THREE.CanvasTexture(c);
    var m = new THREE.PointsMaterial({ map: tex, size: 0.14, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    var p = new THREE.Points(g, m); p.frustumCulled = false; sahne.add(p);
    kipirti = { p: p, g: g, m: m, tex: tex, hiz: hiz, n: n };
  }

  // Saldırı: Attack klibi yok; parlama + kısa yakınlaşma + sarsıntı + kıvılcım.
  function saldiri() {
    efekt.son = saat.elapsedTime; efekt.sars = 1;
    if (!kipirti) kipirtiKur();
    var poz = kipirti.g.attributes.position;
    for (var i = 0; i < kipirti.n; i++) { poz.setXYZ(i, (Math.random() - 0.5) * 0.1, 0.25 + Math.random() * 0.2, 0.35); }
    poz.needsUpdate = true;
    if (ayar.efekt) ayar.efekt('saldiri');
  }

  function efektGuncelle(dt) {
    var t = saat.elapsedTime - efekt.son, h = 0, z = 1, sx = 0, sy = 0;
    if (t >= 0 && t < efekt.sure) {
      var u = t / efekt.sure;
      h = Math.sin(Math.min(1, u * 1.6) * Math.PI) * (u < 0.625 ? 1 : 1 - (u - 0.625) / 0.375);   // parlama tepe noktası ~0,2 sn
      z = 1 + 0.15 * Math.sin(Math.min(1, u / 0.55) * Math.PI / 2) * (u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45);   // yakınlaşma ve geri dönüş
      var gen = 7 * (1 - u) * (u > 0.12 ? 1 : u / 0.12);
      sx = (Math.random() - 0.5) * gen; sy = (Math.random() - 0.5) * gen;
      if (kipirti) {
        var poz = kipirti.g.attributes.position;
        for (var i = 0; i < kipirti.n; i++) {
          poz.setXYZ(i, poz.getX(i) + kipirti.hiz[i].x * dt, poz.getY(i) + kipirti.hiz[i].y * dt - 0.9 * dt * u, poz.getZ(i) + kipirti.hiz[i].z * dt);
        }
        poz.needsUpdate = true; kipirti.m.opacity = Math.min(1, (1 - u) * 1.6);
      }
    } else if (kipirti) kipirti.m.opacity = 0;
    parlak.intensity = h * 9;
    if (kam.zoom !== z) { kam.zoom = z; kam.updateProjectionMatrix(); }
    var w = kanvas.width, hh = kanvas.height;
    if (sx || sy) kam.setViewOffset(w, hh, sx * w / Math.max(1, kap.clientWidth), sy * hh / Math.max(1, kap.clientHeight), w, hh);
    else if (kam.view && kam.view.enabled) kam.clearViewOffset();
    if (ayar.parlama) ayar.parlama(h);
  }

  function dongu() {
    if (bitti) return;
    if (!kap.isConnected) { api.kapat(); return; }          // ekrandan kalkınca dispose
    raf = requestAnimationFrame(dongu);
    var dt = Math.min(saat.getDelta(), 0.1);
    if (mixer) mixer.update(dt);

    if (denetim) {
      if (tween) {
        tween.t = Math.min(1, tween.t + dt / tween.sure);
        var e = tween.t < 0.5 ? 2 * tween.t * tween.t : 1 - Math.pow(-2 * tween.t + 2, 2) / 2;
        var th = tween.th0; th = th - Math.round(th / (Math.PI * 2)) * Math.PI * 2;                 // en kısa yoldan başa
        var s = new THREE.Spherical(tween.r0 + (d0 - tween.r0) * e, tween.ph0 + (Math.PI / 2 - tween.ph0) * e, th * (1 - e));
        denetim.target.set(0, tween.y0 * (1 - e), 0);
        kam.position.copy(denetim.target).add(new THREE.Vector3().setFromSpherical(s));
        if (tween.t >= 1) tween = null;
      } else {
        // Yakınlaştıkça bakış noktası kavuk ve yüze çıkar (kaydırma yok; yükseklik uzaklığa bağlı)
        var oran = Math.max(0, Math.min(1, (kam.position.distanceTo(denetim.target) - dMin) / Math.max(0.001, d0 - dMin)));
        var istenen = 0.52 * (1 - oran), fark = istenen - denetim.target.y;
        if (Math.abs(fark) > 0.0005) { var k = fark * Math.min(1, dt * 8); denetim.target.y += k; kam.position.y += k; }
      }
      denetim.update();
      donanim.rotation.y = denetim.getAzimuthalAngle();
    }

    // Kullanıcı döndürmüyorken kafa ara sıra Bak animasyonunu oynar
    if (bak && eylem.Look) {
      if (dokunuyor || tween) { bakSayac = BAK_MIN + Math.random() * (BAK_MAX - BAK_MIN); if (suan === eylem.Look) klip('Idle'); }
      else if (suan === eylem.Idle) { bakSayac -= dt; if (bakSayac <= 0) { klip('Look'); bakSayac = BAK_MIN + Math.random() * (BAK_MAX - BAK_MIN); } }
    }
    efektGuncelle(dt);
    gl.render(sahne, kam);
  }

  if (denetim) {
    denetim.addEventListener('start', function () { dokunuyor = true; tween = null; });
    denetim.addEventListener('end', function () { dokunuyor = false; });
    // Çift dokunuş / çift tık: kamerayı yumuşakça varsayılana döndür
    var sonTik = { t: 0, x: 0, y: 0 }, bas = null;
    kanvas.addEventListener('pointerdown', function (e) { bas = { t: e.timeStamp, x: e.clientX, y: e.clientY }; });
    kanvas.addEventListener('pointerup', function (e) {
      if (!bas || e.pointerType === 'mouse' && e.button !== 0) return;
      var kisa = e.timeStamp - bas.t < 280 && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) < 10;
      if (kisa) {
        if (e.timeStamp - sonTik.t < 340 && Math.hypot(e.clientX - sonTik.x, e.clientY - sonTik.y) < 40) { sifirla(); sonTik.t = 0; }
        else sonTik = { t: e.timeStamp, x: e.clientX, y: e.clientY };
      }
    });
  }

  var api = {
    klip: klip, sifirla: sifirla, saldiri: saldiri,
    hasar: function () { klip('Hit'); },
    zaman: function () { return suan ? suan.time : -1; },
    klip_ad: '',
    kamera: kam, denetim: denetim, tuval: kanvas,
    durum: function () { return { uzaklik: denetim ? kam.position.distanceTo(denetim.target) : d0, d0: d0, dMin: dMin, hedefY: denetim ? denetim.target.y : 0, polar: denetim ? denetim.getPolarAngle() : 0, azimut: denetim ? denetim.getAzimuthalAngle() : 0, klip: api.klip_ad, zoom: kam.zoom, tween: !!tween }; },
    kapat: function () {
      if (bitti) return; bitti = true; cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (denetim) denetim.dispose();
      if (mixer) { mixer.stopAllAction(); if (kok) mixer.uncacheRoot(kok); }
      if (kok) sahne.remove(kok);
      if (kipirti) { kipirti.g.dispose(); kipirti.m.dispose(); kipirti.tex.dispose(); }
      gl.dispose(); gl.forceContextLoss();
      kanvas.remove();
      if (aktif === api) aktif = null;
    }
  };
  aktif = api;

  api.hazir = yukle(ayar.ilerleme).then(function (g) {
    if (bitti) return api;
    kok = klonla(g.scene); sahne.add(kok);
    kok.traverse(function (o) { if (o.isMesh) { o.frustumCulled = false; if (o.material && o.material.map) o.material.map.anisotropy = 4; } });
    mixer = new THREE.AnimationMixer(kok);
    g.animations.forEach(function (c) {
      if (KLIPLER.indexOf(c.name) < 0) return;
      var a = mixer.clipAction(c);
      if (c.name === 'Idle') a.setLoop(THREE.LoopRepeat, Infinity); else { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
      eylem[c.name] = a;
    });
    mixer.addEventListener('finished', function (e) { if (e.action === eylem.Hit || e.action === eylem.Look) klip('Idle'); });
    klip(ayar.baslangic || 'Idle');
    if (ayar.zaman0) mixer.setTime(ayar.zaman0);
    saat.start(); dongu();
    if (ayar.hazir) ayar.hazir(api);
    return api;
  }, function (e) { if (ayar.hata) ayar.hata('yukle'); throw e; });
  return api;
}

window.WS_K3D = { ac: ac, yukle: yukle, aktif: function () { return aktif; }, THREE: THREE };
window.addEventListener('pagehide', function () { if (aktif) aktif.kapat(); });   // sayfadan çıkınca dispose
window.dispatchEvent(new Event('ws-k3d-hazir'));
