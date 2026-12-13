/* ---------------------------------------------------------------
   杜文凯 · 具身智能简历 / WebGL 背景
   概念：感知点云 + 工作空间坐标场 + 缓慢的数据轨道
   基调：极慢、极少、极低对比 —— 只做背景，不抢文字
--------------------------------------------------------------- */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canvas = document.getElementById('scene');

  /* ============ 双语界面（中文为静态默认，英文覆盖） ============ */
  var i18n = [];
  Array.prototype.slice.call(document.querySelectorAll('[data-key]')).forEach(function (el) {
    i18n.push({ el: el, key: el.getAttribute('data-key'), zh: el.innerHTML });
  });
  var descEl = document.querySelector('meta[name="description"]');
  var metaZh = { title: document.title, description: descEl.getAttribute('content') };
  var langBtn = document.getElementById('langToggle');
  var currentLang = 'zh';

  function applyLang(l) {
    currentLang = l;
    i18n.forEach(function (o) {
      var v = window.EN_TEXT[o.key];
      o.el.innerHTML = (l === 'en' && v !== undefined) ? v : o.zh;
    });
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
    document.body.classList.toggle('en-mode', l === 'en');
    document.title = l === 'en' ? window.EN_META.title : metaZh.title;
    descEl.setAttribute('content', l === 'en' ? window.EN_META.description : metaZh.description);
    langBtn.textContent = l === 'en' ? '中' : 'EN';
    langBtn.setAttribute('aria-label', l === 'en' ? '切换为中文' : 'Switch to English');
    try { localStorage.setItem('dwk-lang', l); } catch (e) {}
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: l } }));
  }
  langBtn.addEventListener('click', function () { applyLang(currentLang === 'en' ? 'zh' : 'en'); });
  var saved = 'zh';
  try { saved = localStorage.getItem('dwk-lang') || 'zh'; } catch (e) {}
  if (saved === 'en') applyLang('en');
  window.getLang = function () { return currentLang; };

  /* ============ 交互：顶栏 / 显现 / 导航 ============ */
  var topbar = document.getElementById('topbar');
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[data-sec]'));

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    topbar.classList.toggle('solid', y > 40);
    canvas.classList.toggle('dim', y > window.innerHeight * 0.72);
    scrollY = y;
  }
  var scrollY = 0;
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-sec') === e.target.id); });
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ============ WebGL ============ */
  if (typeof THREE === 'undefined') { canvas.style.display = 'none'; return; }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (e) { canvas.style.display = 'none'; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9.4);

  var group = new THREE.Group();
  scene.add(group);

  /* 柔和圆点贴图，避免硬边与霓虹感 */
  function dotTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.35, 'rgba(255,255,255,.62)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  var sprite = dotTexture();

  var BRASS = new THREE.Color(0xb99a63);
  var WARM = new THREE.Color(0xd8cdb4);
  var SLATE = new THREE.Color(0x71817f);

  /* 1) 主点云：带轻微扰动的球壳 —— 抽象「感知点云」 */
  var N = 2100;
  var pos = new Float32Array(N * 3);
  var col = new Float32Array(N * 3);
  var golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var yy = 1 - (i / (N - 1)) * 2;
    var r = Math.sqrt(Math.max(0, 1 - yy * yy));
    var th = golden * i;
    var wobble = 1 + 0.055 * Math.sin(th * 3.1 + yy * 7.3) + 0.035 * Math.cos(yy * 11.4 + th * 1.7);
    var rad = 2.48 * wobble;
    var x = Math.cos(th) * r * rad, y = yy * rad, z = Math.sin(th) * r * rad;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    var t = (Math.sin(th * 2.3 + yy * 5.0) + 1) / 2;
    var c = SLATE.clone().lerp(WARM, t * 0.78);
    if (t > 0.82) c.lerp(BRASS, (t - 0.82) * 3.2);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  var cloudGeo = new THREE.BufferGeometry();
  cloudGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  cloudGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var cloud = new THREE.Points(cloudGeo, new THREE.PointsMaterial({
    size: 0.038, map: sprite, vertexColors: true, transparent: true,
    opacity: 0.68, depthWrite: false, sizeAttenuation: true, blending: THREE.NormalBlending
  }));
  group.add(cloud);

  /* 2) 极淡的多面体线框：结构感，不发光 */
  function wire(radius, detail, opacity) {
    var g = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(radius, detail));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({
      color: 0xb99a63, transparent: true, opacity: opacity, depthWrite: false
    }));
  }
  var outerWire = wire(2.66, 1, 0.10);
  var innerWire = wire(1.18, 1, 0.07);
  group.add(outerWire); group.add(innerWire);

  /* 3) 工作空间坐标场：地面稀疏点阵 */
  var gp = [], gc = [];
  for (var gx = -7; gx <= 7; gx += 0.62) {
    for (var gz = -7; gz <= 7; gz += 0.62) {
      if (gx * gx + gz * gz > 46) continue;
      gp.push(gx, -3.05, gz);
      var fade = 1 - Math.sqrt(gx * gx + gz * gz) / 7.2;
      var cc = SLATE.clone().multiplyScalar(Math.max(0.12, fade));
      gc.push(cc.r, cc.g, cc.b);
    }
  }
  var gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  gridGeo.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  var ground = new THREE.Points(gridGeo, new THREE.PointsMaterial({
    size: 0.026, map: sprite, vertexColors: true, transparent: true,
    opacity: 0.42, depthWrite: false, sizeAttenuation: true
  }));
  group.add(ground);

  /* 4) 数据轨道：一圈极细的环 + 若干缓慢运行的标记点 */
  var ringGeo = new THREE.BufferGeometry(), rp = [];
  for (var a = 0; a < 260; a++) {
    var ang = (a / 260) * Math.PI * 2;
    rp.push(Math.cos(ang) * 3.42, Math.sin(ang) * 0.42, Math.sin(ang) * 3.42);
  }
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3));
  var ring = new THREE.Points(ringGeo, new THREE.PointsMaterial({
    size: 0.028, map: sprite, color: 0xb99a63, transparent: true,
    opacity: 0.42, depthWrite: false, sizeAttenuation: true
  }));
  ring.rotation.z = 0.12; ring.rotation.x = 0.22;
  group.add(ring);

  var M = 5;
  var markGeo = new THREE.BufferGeometry();
  var markPos = new Float32Array(M * 3);
  markGeo.setAttribute('position', new THREE.BufferAttribute(markPos, 3));
  var marks = new THREE.Points(markGeo, new THREE.PointsMaterial({
    size: 0.085, map: sprite, color: 0xcbb083, transparent: true,
    opacity: 0.72, depthWrite: false, sizeAttenuation: true
  }));
  marks.rotation.z = 0.12; marks.rotation.x = 0.22;
  group.add(marks);

  group.rotation.x = 0.12;
  ground.rotation.y = 0.3;

  /* 窄屏收敛点云尺度，避免结构线压到正文 */
  function fitScene() {
    var w = window.innerWidth;
    group.scale.setScalar(w < 640 ? 0.74 : (w < 1024 ? 0.9 : 1));
    camera.position.z = w < 640 ? 11.2 : 9.4;
  }
  fitScene();

  /* ============ 视差 / 循环 ============ */
  var mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener('pointermove', function (e) {
    if (reduce) return;
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  var visible = true;
  document.addEventListener('visibilitychange', function () { visible = !document.hidden; });

  var clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = clock.getElapsedTime();

    if (!reduce) {
      group.rotation.y += 0.00075;
      group.rotation.x = 0.12 + Math.sin(t * 0.09) * 0.045;
      outerWire.rotation.y -= 0.00035;
      innerWire.rotation.x += 0.0006;
      ring.rotation.y += 0.00022;

      for (var k = 0; k < M; k++) {
        var ang = t * (0.075 + k * 0.011) + (k / M) * Math.PI * 2;
        markPos[k * 3] = Math.cos(ang) * 3.42;
        markPos[k * 3 + 1] = 0;
        markPos[k * 3 + 2] = Math.sin(ang) * 3.42;
      }
      markGeo.attributes.position.needsUpdate = true;

      mx += (tx - mx) * 0.025; my += (ty - my) * 0.025;
      camera.position.x = mx * 0.42;
      camera.position.y = -my * 0.30 - Math.min(scrollY * 0.0009, 1.1);
      camera.lookAt(0, -Math.min(scrollY * 0.00035, 0.5), 0);
    }
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    fitScene();
  }, { passive: true });

  frame();
})();
