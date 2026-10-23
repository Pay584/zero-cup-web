/* =========================================================
   老街岁月档案 — secondary page interactions
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var html = document.documentElement;
  var sceneToggle = $('#sceneToggle');
  var sceneLabel = $('#sceneToggleLabel');
  var SCENE_KEY = 'shijing-scene';
  var MEMORY_KEY = 'shijing-memory-wall-v1';
  var MEMORY_BASE = 1024;
  var visitorScene = $('#visitorScene');
  var visitorLights = $('#visitorLights');
  var visitorQuote = $('#visitorQuote');
  var visitorRecord = $('#visitorRecord');
  var visitorEmpty = $('#visitorEmpty');
  var visitorNo = $('#visitorNo');

  function loadVisitorMemories() {
    var raw = null;
    try { raw = window.localStorage.getItem(MEMORY_KEY); } catch (e) { return []; }
    if (!raw) return [];
    try {
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(function (item) {
        if (typeof item === 'string') return { text: item, ts: 0 };
        if (item && typeof item.text === 'string') return { text: item.text, ts: Number(item.ts) || 0 };
        return null;
      }).filter(function (item) { return item && item.text.replace(/\s+/g, '').length; });
    } catch (e) {
      return [];
    }
  }

  function updateVisitor() {
    var isNight = html.getAttribute('data-scene') === 'night';
    if (visitorScene) visitorScene.textContent = isNight ? '深夜' : '清晨';
    if (!visitorRecord || !visitorEmpty) return;

    var memories = loadVisitorMemories();
    var count = memories.length;
    var total = MEMORY_BASE + count;
    var latest = count ? memories[count - 1] : null;

    visitorRecord.hidden = count === 0;
    visitorEmpty.hidden = count > 0;

    if (count && visitorLights) {
      visitorLights.textContent = '你在尾声为老街点亮了 ' + count + ' 盏灯。连同老街原有的 ' +
        MEMORY_BASE.toLocaleString('en-US') + ' 盏，此刻共有 ' + total.toLocaleString('en-US') + ' 盏亮着。';
    }
    if (visitorQuote) visitorQuote.textContent = latest ? '“' + latest.text + '”' : '“……”';
    if (visitorNo) {
      visitorNo.textContent = count
        ? '老街路引 · 第 ' + total.toLocaleString('en-US') + ' 号'
        : '老街路引 · 待落笔';
    }
  }

  function setScene(scene) {
    html.setAttribute('data-scene', scene);
    var isNight = scene === 'night';
    if (sceneToggle) sceneToggle.setAttribute('aria-pressed', isNight ? 'true' : 'false');
    if (sceneLabel) sceneLabel.textContent = isNight ? '天明' : '入夜';
    var theme = $('meta[name="theme-color"]');
    if (theme) theme.setAttribute('content', isNight ? '#140f1c' : '#c8402f');
    try { window.localStorage.setItem(SCENE_KEY, scene); } catch (e) { /* ignore */ }
    updateVisitor();
  }

  var saved = null;
  try { saved = window.localStorage.getItem(SCENE_KEY); } catch (e) { saved = null; }
  setScene(saved === 'night' ? 'night' : 'dawn');
  updateVisitor();

  window.addEventListener('storage', function (e) {
    if (e.key === MEMORY_KEY) updateVisitor();
    if (e.key === SCENE_KEY && (e.newValue === 'dawn' || e.newValue === 'night')) {
      setScene(e.newValue);
    }
  });
  window.addEventListener('focus', updateVisitor);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) updateVisitor();
  });

  function initArchiveSounds() {
    var buttons = $$('[data-archive-sound]');
    if (!buttons.length) return;
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      buttons.forEach(function (button) {
        button.disabled = true;
        button.querySelector('.archive-sound__label').textContent = '当前浏览器不支持试听';
      });
      return;
    }

    var audioCtx = null;
    function ensureAudio() {
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }
    function tone(ctx, freq, delay, duration, type, volume) {
      var start = ctx.currentTime + delay;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.04);
    }
    function playCue(kind) {
      var ctx = ensureAudio();
      if (kind === 'metal') {
        [1046, 1480, 2093, 2794].forEach(function (freq, i) {
          tone(ctx, freq, i * 0.018, 0.34 - i * 0.035, 'triangle', 0.024 / (i + 1));
        });
        tone(ctx, 3136, 0.2, 0.2, 'sine', 0.018);
        tone(ctx, 3520, 0.37, 0.16, 'sine', 0.012);
      } else {
        tone(ctx, 196, 0, 0.16, 'triangle', 0.08);
        tone(ctx, 392, 0, 0.055, 'sine', 0.025);
        tone(ctx, 176, 0.26, 0.14, 'triangle', 0.07);
        tone(ctx, 352, 0.26, 0.05, 'sine', 0.022);
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        playCue(button.getAttribute('data-archive-sound'));
        button.classList.remove('is-playing');
        void button.offsetWidth;
        button.classList.add('is-playing');
        window.setTimeout(function () { button.classList.remove('is-playing'); }, 720);
      });
    });
  }

  initArchiveSounds();

  if (sceneToggle) {
    sceneToggle.addEventListener('click', function () {
      setScene(html.getAttribute('data-scene') === 'night' ? 'dawn' : 'night');
    });
  }

  var nav = $('#nav');
  var toTop = $('#toTop');
  var progress = $('#scrollProgress');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('is-solid', y > 40);
    if (toTop) toTop.classList.toggle('is-show', y > 600);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var menu = $('#navMenu');
  var burger = $('#navBurger');
  var menuOpen = false;
  function closeMenu() {
    if (menu) menu.classList.remove('is-open');
    if (burger) {
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
    menuOpen = false;
  }
  if (menu && burger) {
    burger.addEventListener('click', function () {
      menuOpen = !menuOpen;
      menu.classList.toggle('is-open', menuOpen);
      burger.classList.toggle('is-open', menuOpen);
      burger.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  var reveals = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealIO.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { revealIO.observe(el); });
  }

  var links = $$('.nav__link');
  var sections = links.map(function (a) {
    var href = a.getAttribute('href') || '';
    return href.charAt(0) === '#' ? $(href) : null;
  }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-42% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (section) { navIO.observe(section); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();
