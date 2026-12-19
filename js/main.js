/* =========================================================
   市井烟火 · 百味人间
   Pure vanilla JavaScript — no framework, no preset UI library.
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var playCue = function () {};

  /* ---------------------------------------------------------
     0. Loader
  --------------------------------------------------------- */
  function hideLoader() {
    var loader = $('#loader');
    if (!loader) return;
    window.setTimeout(function () { loader.classList.add('is-done'); }, 450);
  }
  window.addEventListener('load', hideLoader);
  window.setTimeout(hideLoader, 2600); // safety net

  /* ---------------------------------------------------------
     1. Data
  --------------------------------------------------------- */
  var TIMES = [
    { shichen: '卯时', hour: '05:00 — 07:00', title: '早点铺的第一笼包子',
      desc: '蒸笼一层层摞起来，白汽顺着笼盖往上冒。赶早的人拎着包子，再打一碗热豆浆，蹲在门口就吃。',
      img: 'assets/images/time-1.jpg', alt: '清晨蒸笼里刚出笼的包子' },
    { shichen: '辰时', hour: '07:00 — 09:00', title: '菜市场最热闹的时候',
      desc: '青菜、活鱼、水灵灵的水果摆满了案板。吆喝声、砍价声、秤砣磕在铁盘上的脆响，混成一支早晨的曲子。',
      img: 'assets/images/time-2.jpg', alt: '晨市上挑选蔬菜的街坊' },
    { shichen: '巳时', hour: '09:00 — 11:00', title: '早市收摊，剩菜论堆卖',
      desc: '“便宜啦便宜啦，一堆五块”，刘婶把最后几把菜拢到一起。买完菜的老人蹲在墙根，就着一碗豆浆慢慢歇脚。',
      img: 'assets/images/time-3.jpg', alt: '菜市场里守摊的摊主' },
    { shichen: '午时', hour: '11:00 — 13:00', title: '面馆里坐满了人',
      desc: '李叔的牛肉面锅一直没停过火。打工的人、放学的孩子、附近上班的年轻人，都挤在这几张小桌前。',
      img: 'assets/images/time-4.jpg', alt: '一碗热气腾腾的牛肉面' },
    { shichen: '申时', hour: '15:00 — 17:00', title: '午后是这条街最安静的时刻',
      desc: '太阳斜下来，猫在门槛上打盹。修鞋的老周靠着墙根眯一会儿，剃头挑子挂在一边，风一吹轻轻晃。',
      img: 'assets/images/time-5.jpg', alt: '老屋门槛上打盹的白猫' },
    { shichen: '酉时', hour: '17:00 — 19:00', title: '下班的人顺手带一把菜回家',
      desc: '巷口亮起第一盏灯。人们提着装了半袋菜的塑料袋，穿过老街回家，空气里飘着谁家炒菜的香味。',
      img: 'assets/images/time-6.jpg', alt: '傍晚亮起灯的老街' },
    { shichen: '戌时', hour: '19:00 — 21:00', title: '烧烤摊支起来了',
      desc: '白天卖凉粉的摊子一收，炭火就升了起来。铁签子翻飞，辣椒面和孜然的味道先一步钻进人的鼻子里。',
      img: 'assets/images/time-7.jpg', alt: '夜市里正在翻烤的烧烤摊' },
    { shichen: '亥时', hour: '21:00 — 23:00', title: '越夜越有人情味',
      desc: '啤酒开了瓶，话就多了。白天的委屈、家里的琐事、小小的得意，都在这口烟火里说给认识或不认识的人听。',
      img: 'assets/images/time-8.jpg', alt: '深夜街头爆炒的摊主与围坐的食客' }
  ];

  var ORDERS = [
    { emoji: '🍢', name: '烤羊肉串 · 十串', img: 'assets/images/night-1.jpg',
      desc: '生活就像烤串，得受得住反复翻烤、撒上辛辣，最后才够香。肥瘦相间三串，趁热。',
      symptom: '白天说了太多违心的客套话', yi: '大口吃肉，把刺咽下去', ji: '独自生闷气' },
    { emoji: '🍗', name: '烤鸡翅 · 两对', img: 'assets/images/night-2.jpg',
      desc: '鸡翅要先卤后烤。人也一样，熬过那段没人看见的日子，才撑得起后来的香。',
      symptom: '总觉得自己的努力没被看见', yi: '慢慢啃完，允许好事来得晚一点', ji: '拿别人的进度惩罚自己' },
    { emoji: '🌽', name: '烤玉米 · 一根', img: 'assets/images/night-3.jpg',
      desc: '焦香带甜的一串，留给今晚还在熬夜赶路的你。愿辛苦咽下的每一粒汗，最后都有回甘。',
      symptom: '走了很远，忽然忘了为什么出发', yi: '坐一会儿，数数手里已经拥有的', ji: '把疲惫说成自己不努力' },
    { emoji: '🥔', name: '烤土豆片 · 一份', img: 'assets/images/night-4.jpg',
      desc: '土豆片切得薄，才入味。日子再厚，也得一片一片慢慢过，急不得。',
      symptom: '待办清单太长，心一直悬着', yi: '只挑一件小事，今天先做完它', ji: '一口气吃掉整头大象' },
    { emoji: '🍆', name: '烤茄子 · 一个', img: 'assets/images/night-5.jpg',
      desc: '蒜蓉铺厚一点，心事就淡一点。茄子烤软了，人也该歇一歇了。',
      symptom: '话到嘴边，又咽了回去', yi: '把心事摊开，像蒜蓉一样铺满', ji: '假装自己什么都不需要' },
    { emoji: '🦪', name: '烤生蚝 · 三只', img: 'assets/images/night-6.jpg',
      desc: '生蚝得趁热吃，机会得趁早抓。今晚别想明天，先把这口鲜咽下去。',
      symptom: '总在等一个“准备好了”的时刻', yi: '先咬一口，答案会在路上出现', ji: '把今天也拿去换明天' },
    { emoji: '🍻', name: '冰啤酒 · 一扎', img: 'assets/images/night-7.jpg',
      desc: '开瓶！泡沫漫出来的那一刻，没写完的方案、没想通的心事，全都按暂停键。',
      symptom: '脑子里装满了未完成的进度条', yi: '碰杯听响，允许自己暂停半小时', ji: '看工作群消息' },
    { emoji: '🍜', name: '炒粉 · 加蛋', img: 'assets/images/night-8.jpg',
      desc: '猛火快炒，锅气最足。再晚回家的人，也值得吃上一口刚出锅的烫嘴热乎饭。',
      symptom: '忙到很晚，却忘了自己吃没吃饭', yi: '加个蛋，认真吃完这一盘', ji: '用外卖凑合掉自己的胃' }
  ];

  // scent sets follow TIMES (8 periods); weight 0–1
  var SCENTS = [
    [
      { name: '面香', weight: 0.35, color: '#c9a06a', note: '温热，是清晨第一口的踏实' },
      { name: '麦香', weight: 0.30, color: '#cbb27a', note: '轻软，像刚磨好的新面' },
      { name: '青菜露水味', weight: 0.20, color: '#8fa98a', note: '清冽，带着田埂的潮气' }
    ],
    [
      { name: '青菜露水味', weight: 0.40, color: '#8fa98a', note: '清冽，混着泥土和晨雾' },
      { name: '面香', weight: 0.30, color: '#c9a06a', note: '温热，在巷口慢慢散开' },
      { name: '麦香', weight: 0.20, color: '#cbb27a', note: '轻软，是蒸笼边的气息' }
    ],
    [
      { name: '青菜露水味', weight: 0.35, color: '#8fa98a', note: '清冽，是散市后剩下的鲜' },
      { name: '卤香', weight: 0.30, color: '#a9794f', note: '醇厚，从谁家厨房飘出来' },
      { name: '面香', weight: 0.20, color: '#c9a06a', note: '温热，把上午的饿意勾起来' }
    ],
    [
      { name: '卤香', weight: 0.60, color: '#a9794f', note: '醇厚，是慢火煨出来的耐心' },
      { name: '辣椒香', weight: 0.55, color: '#c26a52', note: '呛辣，把午后的困意赶跑' },
      { name: '面香', weight: 0.30, color: '#c9a06a', note: '温热，一碗面正端上桌' }
    ],
    [
      { name: '卤香', weight: 0.40, color: '#a9794f', note: '余味，在安静的午后慢慢散' },
      { name: '辣椒香', weight: 0.30, color: '#c26a52', note: '淡淡一线，留在舌尖' },
      { name: '青菜露水味', weight: 0.15, color: '#8fa98a', note: '清冽，是风穿过菜筐' }
    ],
    [
      { name: '卤香', weight: 0.50, color: '#a9794f', note: '醇厚，是回家路上的一盏灯' },
      { name: '辣椒香', weight: 0.40, color: '#c26a52', note: '呛辣，混进晚风里' },
      { name: '麦香', weight: 0.20, color: '#cbb27a', note: '轻软，谁家正在和面' }
    ],
    [
      { name: '炭烤香气', weight: 0.80, color: '#b9794a', note: '焦香，是夜晚刚刚点着的信号' },
      { name: '辣椒香', weight: 0.60, color: '#c26a52', note: '呛辣，被炭火烘得更浓' },
      { name: '卤香', weight: 0.30, color: '#a9794f', note: '醇厚，垫在烟火底下' }
    ],
    [
      { name: '炭烤香气', weight: 0.90, color: '#b9794a', note: '厚重，是深夜慰藉的分量' },
      { name: '啤酒的清冽', weight: 0.45, color: '#9db3a8', note: '轻快，把疲惫冲淡' },
      { name: '辣椒香', weight: 0.30, color: '#c26a52', note: '呛辣，是最后一串的余味' }
    ]
  ];

  // scent clouds attached to the page sections that map to a time of day
  // rail: true 只给需要额外展示味道标签的板块；其余板块只供嗅探秤读取
  var SECTION_SCENTS = [
    { target: '#hero', label: '老街的味道', rail: false, scents: [
      { name: '豆香', weight: 0.40, color: '#bfa578', note: '温润，是石磨转开的第一缕' },
      { name: '青菜露水味', weight: 0.25, color: '#8fa98a', note: '清冽，从巷口的菜筐飘来' },
      { name: '炭烤香气', weight: 0.20, color: '#b9794a', note: '很淡，夜里的火已经先亮了' }
    ] },
    { target: '#timeline', label: '午时的味道', rail: false, scents: SCENTS[3] },
    { target: '#data', label: '午后的味道', rail: false, scents: SCENTS[4] },
    { target: '#outro', label: '夜里的味道', rail: false, scents: SCENTS[6] },
    { target: '#night', label: '深夜的味道', rail: true, scents: SCENTS[7] }
  ];
  var SECTION_SCENT_INDEX = {};
  SECTION_SCENTS.forEach(function (cfg, k) { SECTION_SCENT_INDEX[cfg.target.slice(1)] = k; });

  // The scale weighs human warmth, not the strength of a smell.
  var HUMAN_READINGS = {
    hero: { weight: 0.66, note: '天还没亮，生计先醒了。这是城市醒来前，最轻也最重的一口热气。' },
    timeline: { weight: 0.82, note: '从卯时到亥时，指针走得不快，却把一天里的盼头都称了进去。' },
    night: { weight: 0.98, note: '炭火气里掺着成年人的叹息与欢笑，自然比白天的空气更重一些。' },
    data: { weight: 0.92, note: '数字是冷的，可每一个数字背后，都站着一个把日子过热的人。' },
    outro: { weight: 1.00, note: '满格。只要还有人惦记这一口热气，这条街就永远不会消失。' }
  };

  var REGION_READINGS = {
    chronicle: { weight: 0.93, name: '一生的刻度', color: '#d9a441',
      note: '6 岁的硬币、18 岁的行李箱、28 岁的塑料凳、60 岁的搪瓷缸，都在同一条街上留下了重量。' },
    memory: { weight: 1.08, name: '人间留声', color: '#ff9a4a',
      note: '加上你刚刚点亮的那一盏，这里的分量已经装不下啦。' }
  };

  /* ---------------------------------------------------------
     2. Scene toggle (dawn / night)
  --------------------------------------------------------- */
  var html = document.documentElement;
  var sceneToggle = $('#sceneToggle');
  var sceneLabel = $('#sceneToggleLabel');

  function setScene(scene) {
    html.setAttribute('data-scene', scene);
    var isNight = scene === 'night';
    if (sceneToggle) sceneToggle.setAttribute('aria-pressed', isNight ? 'true' : 'false');
    if (sceneLabel) sceneLabel.textContent = isNight ? '天明' : '入夜';
    var heroSub = $('#heroSub');
    if (heroSub) {
      heroSub.textContent = isNight
        ? '灯火亮起，整座城市的疲惫在此靠岸。'
        : '天亮之前，热气腾腾的生计已经开场。';
    }
    buildSkyline(isNight);
    try { window.localStorage.setItem('shijing-scene', scene); } catch (e) { /* ignore */ }
  }

  if (sceneToggle) {
    sceneToggle.addEventListener('click', function () {
      setScene(html.getAttribute('data-scene') === 'night' ? 'dawn' : 'night');
      playCue('toggle');
    });
  }

  /* ---------------------------------------------------------
     3. Procedural skyline (old street silhouette, generated SVG)
  --------------------------------------------------------- */
  function buildSkyline(isNight) {
    var mount = $('#heroSkyline');
    if (!mount) return;
    var far = isNight ? '#241a33' : '#d98a52';
    var mid = isNight ? '#171022' : '#b4612f';
    var near = isNight ? '#0d0914' : '#7a3c1e';

    function roofLine(baseY, seed, color) {
      var x = -40, d = 'M -40 220 L -40 ' + baseY;
      var rnd = mulberry32(seed);
      while (x < 1560) {
        var w = 60 + Math.floor(rnd() * 90);
        var h = 40 + Math.floor(rnd() * 70);
        var y = baseY - h;
        // 屋子主体
        d += ' h ' + (w * 0.12 | 0) + ' L ' + (x + w * 0.12) + ' ' + y;
        // 斜屋顶（返回水平后）
        d += ' l ' + (w * 0.5) + ' ' + (-h * 0.32) + ' l ' + (w * 0.5) + ' ' + (h * 0.32);
        d += ' V ' + baseY + ' h ' + (w * 0.12 | 0);
        x += w + 8;
      }
      d += ' L 1560 220 Z';
      return '<path d="' + d + '" fill="' + color + '"/>';
    }

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1520 220" preserveAspectRatio="none" width="100%" height="100%">' +
        roofLine(210, 7, far) +
        roofLine(220, 21, mid) +
        roofLine(230, 33, near) +
        (isNight ? '' : '<circle cx="1240" cy="52" r="30" fill="#fff3cd" opacity=".85"/>') +
      '</svg>';

    mount.innerHTML = svg;
  }

  // deterministic PRNG so silhouette is stable between renders
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }


  /* 弹层关闭：Esc 收起导航菜单 */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------------------------------------------------------
     7b. 时辰时间轴（拖动 / 点击刻度）
  --------------------------------------------------------- */

  var TIMELINE_ECHO = [
    '6 岁的清晨与 60 岁的清晨，在这里重叠。',
    '18 岁的行李箱，也曾碾过这片刚醒来的青石板。',
    '60 岁的人蹲在墙根，看见 6 岁的自己攥着硬币跑过。',
    '28 岁的午休，只有一碗面那么长。',
    '猫睡着了，像所有忙完半生的人。',
    '下班的脚步里，藏着 18 岁离家和 60 岁归来的影子。',
    '28 岁的深夜，塑料凳接住了疲惫。',
    '60 岁时再想起，28 岁的酒杯还碰得那么响。'
  ];

  function buildTimeline() {
    var range = $('#tlRange');
    var ticksBox = $('#tlTicks');
    if (!range || !ticksBox) return;

    range.max = String(TIMES.length - 1);

    ticksBox.innerHTML = TIMES.map(function (t, i) {
      return '<span class="timeline__tick" data-i="' + i + '">' + t.shichen + '</span>';
    }).join('');

    var imgsBox = $('#tlImgs');
    if (imgsBox) {
      imgsBox.innerHTML = TIMES.map(function (t, i) {
        return '<img class="timeline__img' + (i === 0 ? ' is-active' : '') + '" src="' + t.img + '" alt="' + t.alt + '"' +
          (i === 0 ? '' : ' loading="lazy"') + ' aria-hidden="' + (i === 0 ? 'false' : 'true') + '" decoding="async" />';
      }).join('');
    }
    var timeImgs = imgsBox ? $$('.timeline__img', imgsBox) : [];
    var initialised = false;

    function applyTimelineScene(i) {
      var want = i >= 5 ? 'night' : (i <= 1 ? 'dawn' : '');
      var hint = $('#tlSceneHint');
      if (want) {
        if (html.getAttribute('data-scene') !== want) {
          setScene(want);
          playCue('toggle');
        }
        if (hint) {
          hint.textContent = want === 'night'
            ? (i === 5 ? '酉时了，老街替你点亮了第一盏灯。' : '夜更深了，炭火替你照看着这条街。')
            : '天光回来了。卯时的蒸汽，又把老街叫醒了一次。';
          hint.classList.add('is-live');
        }
      } else if (hint) {
        hint.textContent = '午后的老街不急着换灯，慢慢走就好。';
        hint.classList.remove('is-live');
      }
    }

    function render(i) {
      var t = TIMES[i];
      $('#tlShichen').textContent = t.shichen;
      $('#tlHour').textContent = t.hour;
      $('#tlTitle').textContent = t.title;
      $('#tlDesc').textContent = t.desc;
      var capShichen = $('#tlCapShichen');
      var capHour = $('#tlCapHour');
      if (capShichen) capShichen.textContent = t.shichen;
      if (capHour) capHour.textContent = t.hour;
      var echo = $('#tlEcho');
      if (echo) echo.textContent = TIMELINE_ECHO[i];
      timeImgs.forEach(function (el, k) {
        el.classList.toggle('is-active', k === i);
        el.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      });
      var fill = $('#tlFill');
      if (fill) fill.style.width = ((i / (TIMES.length - 1)) * 100) + '%';
      $$('.timeline__tick', ticksBox).forEach(function (el, k) {
        el.classList.toggle('is-active', k === i);
      });
      setScentSet(i);
      if (initialised) applyTimelineScene(i);
    }

    range.addEventListener('input', function () { render(Number(range.value)); });
    $$('.timeline__tick', ticksBox).forEach(function (el) {
      el.addEventListener('click', function () {
        var i = Number(el.getAttribute('data-i'));
        range.value = String(i);
        render(i);
      });
    });
    render(0);
    initialised = true;
  }

  /* ---------------------------------------------------------
     8. Night order (random dish)
  --------------------------------------------------------- */
  function buildNight() {
    var btn = $('#orderBtn');
    if (!btn) return;
    var name = $('#orderName'), desc = $('#orderDesc'), img = $('#orderImg');
    var detail = $('#orderDetail');
    var plate = $('.night__plate');
    var box = btn.closest('.night__order');
    var shake = btn.closest('.night__shake') || box;
    var flames = $('#nightFlames');
    var tube = $('#qTube');
    var lot = $('#orderLot');
    var hint = $('#qHint');
    var symptom = $('#orderSymptom'), yi = $('#orderYi'), ji = $('#orderJi');
    var last = -1;
    var orders = 0, flareTimer = 0;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sparkHost = null;
    var HINTS = [
      '签筒还在晃，好签沉在底下。',
      '炭火不语，签自己会说话。',
      '摇匀一点，今晚的运气也是。',
      '签落谁家，就吃谁家。'
    ];

    function emberSplash() {
      if (reducedMotion) return;
      if (!sparkHost) {
        sparkHost = document.createElement('i');
        sparkHost.className = 'night__sparks';
        sparkHost.setAttribute('aria-hidden', 'true');
        if (shake) shake.appendChild(sparkHost);
      }
      if (!sparkHost) return;
      var frag = document.createDocumentFragment();
      for (var s = 0; s < 13; s++) {
        var b = document.createElement('b');
        var a = (-64 - Math.random() * 52) * Math.PI / 180; // 朝上的扇形
        var r = 52 + Math.random() * 104;
        b.style.setProperty('--sx', (((Math.random() * 2 - 1) * 128).toFixed(1)) + 'px');
        b.style.setProperty('--sy', (Math.sin(a) * r).toFixed(1) + 'px');
        b.style.setProperty('--t', (0.9 + Math.random() * 0.6).toFixed(2) + 's');
        b.style.setProperty('--d', (Math.random() * 0.18).toFixed(2) + 's');
        b.style.setProperty('--r', ((Math.random() * 2 - 1) * 40).toFixed(1) + 'deg');
        frag.appendChild(b);
      }
      sparkHost.appendChild(frag);
      var fired = sparkHost;
      window.setTimeout(function () { if (fired === sparkHost) sparkHost.innerHTML = ''; }, 1700);
    }
    btn.addEventListener('click', function () {
      var i;
      do { i = Math.floor(Math.random() * ORDERS.length); } while (i === last && ORDERS.length > 1);
      last = i;
      var o = ORDERS[i];
      name.textContent = o.name;
      desc.textContent = o.desc;
      if (symptom) symptom.textContent = o.symptom;
      if (yi) yi.textContent = o.yi;
      if (ji) ji.textContent = o.ji;
      if (detail) {
        detail.hidden = false;
        detail.classList.remove('is-pop');
        void detail.offsetWidth;
        detail.classList.add('is-pop');
      }
      // 点过单后收起小菜单，把版面让给处方详情
      if (plate) plate.classList.add('is-ordered');
      // 炭火：摇一签，灶膛里的火苗旺一签，并在每次抽签瞬间闪一下旺火
      orders += 1;
      if (box) {
        box.style.setProperty('--fire', Math.min(1, (orders - 1) / 5).toFixed(2));
        box.classList.add('is-flare');
        clearTimeout(flareTimer);
        flareTimer = setTimeout(function () { box.classList.remove('is-flare'); }, 950);
      }
      // 签筒晃一晃，抽出一支（签号、签语跟着走）
      if (tube) {
        tube.classList.remove('is-shaking');
        void tube.offsetWidth;
        tube.classList.add('is-shaking');
      }
      if (lot) {
        lot.hidden = false;
        lot.textContent = '第 ' + orders + ' 签';
      }
      if (hint) hint.textContent = HINTS[(orders - 1) % HINTS.length];
      if (flames) flames.classList.add('is-lit');
      emberSplash();
      playCue('wood');
      if (img) {
        img.classList.remove('is-pop');
        img.src = o.img;
        img.alt = o.name;
        void img.offsetWidth; // reflow to restart animation
        img.classList.add('is-pop');
      }
      btn.textContent = '再摇一签';
    });
  }

  /* ---------------------------------------------------------
     9. Counters
  --------------------------------------------------------- */
  /* ---------------------------------------------------------
     8. 视口检测（统一入口）
     不依赖 IntersectionObserver：个别环境/内嵌预览里 IO 回调可能不触发，
     会让数字停在 0、内容一直不出现。这里用滚动 + 定时兜底，行为可预测。
  --------------------------------------------------------- */
  function whenVisible(els, cb) {
    var pending = els.slice();
    var timer = 0;
    function test() {
      if (!pending.length) return;
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      for (var i = pending.length - 1; i >= 0; i--) {
        var el = pending[i];
        var r = el.getBoundingClientRect();
        if (!r.width && !r.height) continue;
        if (r.top < vh * 0.92 && r.bottom > vh * 0.02) {
          pending.splice(i, 1);
          cb(el);
        }
      }
    }
    function onScroll() {
      if (timer) return;
      timer = window.setTimeout(function () { timer = 0; test(); }, 90);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    test();
    window.setTimeout(test, 700);
    return test;
  }

  function initCounters() {
    var counters = $$('.counter');
    if (!counters.length) return;
    whenVisible(counters, animateCounter);
  }
  function animateCounter(el) {
    var target = Number(el.getAttribute('data-target')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1500, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(step);
      else { el.textContent = target.toLocaleString('en-US') + suffix; el.classList.add('is-counted'); }
    }
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------
     9b. Memory wall (localStorage persistence)
  --------------------------------------------------------- */
  var MEMORY_KEY = 'shijing-memory-wall-v1';
  var MEMORY_BASE = 1024;
  var MEMORY_MAX = 60;
  var PRESET_MEMORIES = [
    { text: '外婆家楼下的磨刀爷爷，每次都会给我留块糖。', from: '老街旧灯' },
    { text: '大一熬夜写完代码，校门口那碗加蛋的牛肉面。', from: '前人的灯' },
    { text: '加班到十一点，烧烤摊老板总说：还是老样子？', from: '街坊留灯' }
  ];
  var memories = loadMemories();

  function loadMemories() {
    var raw = null;
    try { raw = window.localStorage.getItem(MEMORY_KEY); } catch (e) { return []; }
    if (!raw) return [];
    try {
      var list = JSON.parse(raw);
      if (!Array.isArray(list)) return [];
      return list.map(function (item) {
        if (typeof item === 'string') return { text: item.trim().slice(0, 48), ts: 0 };
        if (item && typeof item.text === 'string') {
          return { text: item.text.trim().slice(0, 48), ts: Number(item.ts) || 0 };
        }
        return null;
      }).filter(function (item) { return item && item.text; }).slice(-MEMORY_MAX);
    } catch (e) {
      return [];
    }
  }

  function saveMemories() {
    try {
      window.localStorage.setItem(MEMORY_KEY, JSON.stringify(memories));
      return true;
    } catch (e) {
      return false;
    }
  }

  function memoryTotal() {
    return MEMORY_BASE + memories.length;
  }

  function syncMemoryStats(forceText) {
    var mainCounter = $('.counter[data-memory-base]');
    var total = memoryTotal();
    if (mainCounter) {
      mainCounter.setAttribute('data-target', String(total));
      if (mainCounter.classList.contains('is-counted') || forceText) {
        mainCounter.textContent = total.toLocaleString('en-US');
        if (forceText) mainCounter.classList.add('is-counted');
      }
    }
    var count = $('#memoryCount');
    if (count) count.textContent = String(memories.length);
    var all = $('#memoryTotal');
    if (all) all.textContent = total.toLocaleString('en-US');
  }

  function makeMemoryNote(memory, i, opts) {
    var seed = opts && opts.seed;
    var note = document.createElement('li');
    note.className = 'memory-note' + (seed ? ' memory-note--seed' : '');
    note.style.setProperty('--tilt', (((i % 5) - 2) * 0.7).toFixed(2) + 'deg');
    note.style.setProperty('--delay', (-(i % 7) * 0.6).toFixed(2) + 's');
    var lamp = document.createElement('span');
    lamp.className = 'memory-note__lamp';
    lamp.setAttribute('aria-hidden', 'true');
    var text = document.createElement('p');
    text.className = 'memory-note__text';
    text.textContent = memory.text;
    note.appendChild(lamp);
    note.appendChild(text);
    if (seed) {
      var from = document.createElement('span');
      from.className = 'memory-note__from';
      from.textContent = memory.from || '老街旧灯';
      note.appendChild(from);
    } else {
      var mine = document.createElement('span');
      mine.className = 'memory-note__from memory-note__from--mine';
      mine.textContent = '你点的灯 · 可收起';
      note.appendChild(mine);
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'memory-note__remove';
      remove.setAttribute('aria-label', '收起这盏灯');
      remove.title = '收起这盏灯';
      remove.textContent = '×';
      remove.addEventListener('click', function () { removeMemory(opts.index); });
      note.appendChild(remove);
    }
    return note;
  }

  function renderMemories() {
    var list = $('#memoryLights');
    var empty = $('#memoryEmpty');
    if (!list) return;
    list.textContent = '';
    list.hidden = false;
    if (empty) empty.hidden = true;
    var frag = document.createDocumentFragment();
    memories.slice().reverse().forEach(function (memory, i) {
      frag.appendChild(makeMemoryNote(memory, i, { index: memories.length - 1 - i }));
    });
    PRESET_MEMORIES.forEach(function (memory, i) {
      frag.appendChild(makeMemoryNote(memory, memories.length + i, { seed: true }));
    });
    list.appendChild(frag);
  }

  function addMemory(raw) {
    var text = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!text) return 'empty';
    if (memories.length >= MEMORY_MAX) return 'full';
    memories.push({ text: text.slice(0, 48), ts: Date.now() });
    var saved = saveMemories();
    renderMemories();
    syncMemoryStats(true);
    playCue('chime');
    return saved ? 'ok' : 'local-only';
  }

  function removeMemory(index) {
    if (!Number.isInteger(index) || index < 0 || index >= memories.length) return;
    memories.splice(index, 1);
    saveMemories();
    renderMemories();
    syncMemoryStats(true);
    playCue('paper');
    var hint = $('#memoryHint');
    if (hint) hint.textContent = '那盏灯收起来了。想它的时候，再点一盏。';
  }

  function initMemoryWall() {
    var form = $('#memoryForm');
    if (!form) { syncMemoryStats(); return; }
    var input = $('#memoryInput');
    var countText = $('#memoryCountText');
    var hint = $('#memoryHint');
    var lights = $('#memoryLights');

    function updateCountText() {
      if (countText && input) countText.textContent = input.value.length + ' / 48';
    }

    function setHint(text) {
      if (hint) hint.textContent = text;
    }

    input.addEventListener('input', updateCountText);

    $$('.memory-tag', form).forEach(function (tag) {
      tag.addEventListener('click', function () {
        input.value = tag.getAttribute('data-memory-fill') || '';
        updateCountText();
        input.focus();
        setHint('这是别人的记忆，也可以改成你自己的那一句。');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var result = addMemory(input.value);
      if (result === 'empty') {
        setHint('先写下一句话吧，哪怕只有几个字。');
        input.focus();
        return;
      }
      if (result === 'full') {
        setHint('留声墙已经挂满 60 盏灯了。谢谢你愿意停下来。');
        return;
      }
      input.value = '';
      updateCountText();
      if (lights) {
        lights.classList.remove('is-new');
        void lights.offsetWidth;
        lights.classList.add('is-new');
      }
      var total = memoryTotal();
      var added = total === 1025
        ? '第 1,025 盏灯已亮起。谢谢你，替这条老街多续了一秒钟的烟火。'
        : '第 ' + total.toLocaleString('en-US') + ' 盏灯已亮起。谢谢你，替这条老街多续了一秒钟的烟火。';
      setHint(result === 'ok'
        ? added
        : added + ' 浏览器不允许本地保存，这盏灯只在本次浏览里亮着。');
      input.focus({ preventScroll: true });
    });

    renderMemories();
    syncMemoryStats();
    updateCountText();
  }

  /* ---------------------------------------------------------
     10. Reveal on scroll
  --------------------------------------------------------- */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    whenVisible(items, function (el) {
      var delay = Number(el.getAttribute('data-delay') || 0);
      window.setTimeout(function () { el.classList.add('is-in'); }, delay);
    });
  }

  /* ---------------------------------------------------------
     11. Bars
  --------------------------------------------------------- */
  function initBars() {
    var rows = $$('.bar__row');
    if (!rows.length) return;
    whenVisible(rows, function (row) { row.classList.add('is-in'); });
  }

  /* ---------------------------------------------------------
     12. Nav: solid state, active link, mobile menu, smooth focus
  --------------------------------------------------------- */
  function initNav() {
    var nav = $('#nav');
    var links = $$('.nav__link');
    var sections = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle('is-solid', y > 40);
      var tt = $('#toTop');
      if (tt) tt.classList.toggle('is-show', y > 600);

      // 身处长卷时收起浮动工具，避免压住长卷自己的底部轨道与计数
      var lane = $('#street');
      if (lane) {
        var lr = lane.getBoundingClientRect();
        var inLane = lr.top < window.innerHeight * 0.55 && lr.bottom > window.innerHeight * 0.45;
        document.body.classList.toggle('is-street', inLane);
      }

      var sp = $('#scrollProgress');
      if (sp) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        sp.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // active link
    if ('IntersectionObserver' in window && sections.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = '#' + entry.target.id;
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(function (s) { io.observe(s); });
    }

    var tt = $('#toTop');
    if (tt) tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  var menuOpen = false;
  function closeMenu() {
    var menu = $('#navMenu'), burger = $('#navBurger');
    if (menu) menu.classList.remove('is-open');
    if (burger) { burger.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
    menuOpen = false;
  }
  function initMenu() {
    var menu = $('#navMenu'), burger = $('#navBurger');
    if (!menu || !burger) return;
    burger.addEventListener('click', function () {
      menuOpen = !menuOpen;
      menu.classList.toggle('is-open', menuOpen);
      burger.classList.toggle('is-open', menuOpen);
      burger.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    });
    $$('.nav__link', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* ---------------------------------------------------------
     13. Twelve two-hour periods clock (十二时辰)
  --------------------------------------------------------- */
  var SHICHEN = [
    { name: '子时', from: 23 }, { name: '丑时', from: 1 }, { name: '寅时', from: 3 },
    { name: '卯时', from: 5 }, { name: '辰时', from: 7 }, { name: '巳时', from: 9 },
    { name: '午时', from: 11 }, { name: '未时', from: 13 }, { name: '申时', from: 15 },
    { name: '酉时', from: 17 }, { name: '戌时', from: 19 }, { name: '亥时', from: 21 }
  ];
  function initClock() {
    var timeEl = $('#clockTime'), nameEl = $('#shichenName');
    if (!timeEl) return;
    function tick() {
      var d = new Date();
      var h = d.getHours(), m = d.getMinutes();
      timeEl.textContent = pad(h) + ':' + pad(m);
      var label;
      if (h >= 23 || h < 1) label = '子时';
      else label = SHICHEN[Math.floor((h + 1) / 2)].name;
      nameEl.textContent = label;
    }
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    tick();
    window.setInterval(tick, 1000 * 20);
  }

  /* ---------------------------------------------------------
     13b. Optional micro-sounds (Web Audio, no external files)
  --------------------------------------------------------- */
  function initSound() {
    var btn = $('#soundToggle');
    var label = $('#soundToggleLabel');
    if (!btn) return;
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) { btn.hidden = true; return; }
    var ctx = null;
    var enabled = false;

    function ensureContext() {
      if (!ctx) {
        try { ctx = new AudioCtor(); } catch (e) { return null; }
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(freq, at, dur, type, vol) {
      if (!ctx) return;
      var t = ctx.currentTime + at;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol || 0.035, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    }

    playCue = function (cue) {
      if (!enabled || !ensureContext()) return;
      if (cue === 'chime') {
        tone(880, 0, 0.5, 'sine', 0.028);
        tone(1318.5, 0.08, 0.46, 'sine', 0.018);
        tone(1760, 0.17, 0.4, 'sine', 0.012);
      } else if (cue === 'toggle') {
        tone(440, 0, 0.16, 'sine', 0.025);
        tone(660, 0.07, 0.2, 'sine', 0.02);
      } else if (cue === 'wood') {
        tone(172, 0, 0.07, 'square', 0.022);
        tone(118, 0.045, 0.08, 'triangle', 0.018);
      } else if (cue === 'paper') {
        tone(620, 0, 0.13, 'triangle', 0.018);
      } else {
        tone(760, 0, 0.055, 'square', 0.016);
      }
    };

    btn.addEventListener('click', function () {
      enabled = !enabled;
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btn.classList.toggle('is-on', enabled);
      btn.title = enabled ? '关闭市井微声' : '开启市井微声';
      if (label) label.textContent = enabled ? '有声' : '声音';
      if (enabled) {
        if (!ensureContext()) {
          enabled = false;
          btn.setAttribute('aria-pressed', 'false');
          btn.classList.remove('is-on');
          if (label) label.textContent = '声音';
          return;
        }
        playCue('toggle');
      }
    });
  }

  /* ---------------------------------------------------------
     14. Scent rail (follows the timeline)
  --------------------------------------------------------- */
  var currentScentSet = 0;
  var boostTimer = null;
  var sniffDragging = false;

  function topScentOf(list) {
    if (!list || !list.length) return null;
    return list.reduce(function (a, b) { return b.weight > a.weight ? b : a; });
  }

  function topScent(i) {
    return topScentOf(SCENTS[i] || SCENTS[0]);
  }

  function withHumanWeight(scent, key) {
    if (!scent) return null;
    var human = HUMAN_READINGS[key];
    if (!human) return scent;
    return { name: scent.name, color: scent.color, weight: human.weight, note: human.note };
  }

  function scentForRegion(region) {
    if (!region) return null;
    var key = region.getAttribute('data-sniff-region');
    var cfg = REGION_READINGS[key];
    if (!cfg) return null;
    var note = cfg.note;
    var weight = cfg.weight;
    if (key === 'memory') {
      if (memories.length) {
        weight = 1.08;
        note = '加上你刚刚点亮的那一盏，这里的分量已经装不下啦。';
      } else {
        weight = 1.00;
        note = '墙上已经有老街坊留下的灯。写下你的那一句，这里会更重一点。';
      }
    }
    return { name: cfg.name, color: cfg.color, weight: weight, note: note };
  }

  function scentForSection(section) {
    if (!section) return null;
    if (section.id === 'timeline') return withHumanWeight(topScent(currentScentSet), 'timeline');
    if (section.id === 'hero') {
      var first = SECTION_SCENTS[0];
      return withHumanWeight(first ? topScentOf(first.scents) : topScent(currentScentSet), 'hero');
    }
    var idx = SECTION_SCENT_INDEX[section.id];
    if (idx !== undefined) return withHumanWeight(topScentOf(SECTION_SCENTS[idx].scents), section.id);
    var fallback = SECTION_SCENTS[SECTION_SCENTS.length - 1];
    return withHumanWeight(fallback ? topScentOf(fallback.scents) : topScent(currentScentSet), section.id);
  }

  function scentOf(el) {
    var set = el.getAttribute('data-set');
    if (set !== null && set !== '') {
      var cfg = SECTION_SCENTS[Number(set)];
      return cfg ? cfg.scents[Number(el.getAttribute('data-j'))] : null;
    }
    var i = el.getAttribute('data-i');
    if (i === null) return null;
    var group = SCENTS[Number(i)] || [];
    return group[Number(el.getAttribute('data-j'))] || null;
  }

  function cloudMarkup(s, attrs) {
    return '<button class="scent-cloud" type="button" ' + attrs + ' style="--scent:' + s.color + '"' +
      ' aria-label="' + s.name + '，香味浓度 ' + s.weight.toFixed(1) + '">' +
      '<span class="scent-blob" aria-hidden="true"></span>' +
      '<span class="scent-tag">' + s.name + '</span>' +
    '</button>';
  }

  function bindScentButtons(root) {
    $$('.scent-cloud', root || document).forEach(function (btn) {
      if (btn.getAttribute('data-bound') === '1') return;
      var s = scentOf(btn);
      if (!s) return;
      btn.setAttribute('data-bound', '1');
      var enter = function () { previewScent(s); };
      var leave = function () { endPreview(); };
      btn.addEventListener('mouseenter', enter);
      btn.addEventListener('mouseleave', leave);
      btn.addEventListener('focus', enter);
      btn.addEventListener('blur', leave);
      btn.addEventListener('click', function () { captureScent(s, btn); });
    });
  }

  function revealRail(rail) {
    if (!rail) return;
    whenVisible([rail], function () { rail.classList.add('is-live'); });
  }

  function setScentSet(i) {
    currentScentSet = i;
    var box = $('#scentSets');
    if (box) {
      $$('.scent-set', box).forEach(function (el, k) {
        el.classList.toggle('is-active', k === i);
      });
    }
    if (!sniffDragging) {
      var top = topScent(i);
      html.style.setProperty('--steam-color', top.color);
    }
  }

  function buildScents() {
    var setsBox = $('#scentSets');
    var rail = $('#scentRail');
    if (!setsBox) return;
    setsBox.innerHTML = SCENTS.map(function (set, i) {
      var tags = set.map(function (s, j) {
        return cloudMarkup(s, 'data-i="' + i + '" data-j="' + j + '"');
      }).join('');
      return '<div class="scent-set' + (i === 0 ? ' is-active' : '') + '">' + tags + '</div>';
    }).join('');

    bindScentButtons(setsBox);
    revealRail(rail);
  }

  function buildSectionScents() {
    SECTION_SCENTS.forEach(function (cfg, k) {
      if (cfg.rail === false) return;
      var section = $(cfg.target);
      if (!section) return;
      var rail = document.createElement('div');
      rail.className = 'scent-rail scent-rail--section';
      rail.setAttribute('aria-label', cfg.label);
      var tags = cfg.scents.map(function (s, j) {
        return cloudMarkup(s, 'data-set="' + k + '" data-j="' + j + '"');
      }).join('');
      rail.innerHTML =
        '<p class="scent-rail__hint">' + cfg.label + '</p>' +
        '<div class="scent-sets"><div class="scent-set is-active">' + tags + '</div></div>';
      var head = section.querySelector('.section__head');
      (head || section).appendChild(rail);
      revealRail(rail);
    });
    bindScentButtons(document);
  }

  function previewScent(s) {
    if (sniffDragging) return;
    document.body.classList.add('scent-boost');
    html.style.setProperty('--steam-color', s.color);
  }

  function endPreview() {
    if (sniffDragging) return;
    var card = $('#sniffCard');
    if (card && card.classList.contains('is-open') && boostTimer) return;
    document.body.classList.remove('scent-boost');
    resetAmbient();
  }

  function resetAmbient() {
    html.style.setProperty('--steam-color', topScent(currentScentSet).color);
  }

  function closeSniffHelp() {
    var help = $('#sniffHelp');
    if (!help) return;
    help.classList.remove('is-open');
    help.setAttribute('aria-hidden', 'true');
    var tool = $('#sniff');
    if (tool) tool.setAttribute('aria-expanded', 'false');
  }

  function openSniffHelp() {
    var help = $('#sniffHelp');
    if (!help) return;
    closeSniffCard();
    help.classList.add('is-open');
    help.setAttribute('aria-hidden', 'false');
    var tool = $('#sniff');
    if (tool) tool.setAttribute('aria-expanded', 'true');
  }

  function toggleSniffHelp() {
    var help = $('#sniffHelp');
    if (!help) return;
    if (help.classList.contains('is-open')) closeSniffHelp();
    else openSniffHelp();
  }

  function captureScent(s, btn) {
    var card = $('#sniffCard');
    if (!card || !s) return;
    closeSniffHelp();
    var rawWeight = Math.max(0, Number(s.weight) || 0);
    var w = Math.min(1, rawWeight);
    var name = $('#sniffName'), weight = $('#sniffWeight'), note = $('#sniffNote');
    var meter = $('#sniffMeter'), needle = $('#sniffNeedle'), max = $('#sniffMax');
    if (name) name.textContent = s.name;
    if (weight) weight.textContent = rawWeight > 1 ? '1.00+' : w.toFixed(2);
    if (max) max.textContent = rawWeight > 1 ? '已爆表' : '/ 1.0';
    if (note) note.textContent = s.note;
    if (meter) meter.style.width = (w * 100) + '%';
    if (needle) needle.style.transform = 'rotate(' + (-55 + w * 110) + 'deg)';
    card.classList.add('is-open');
    card.setAttribute('aria-hidden', 'false');
    playCue('tick');

    html.style.setProperty('--steam-color', s.color);
    document.body.classList.add('scent-boost');
    if (boostTimer) window.clearTimeout(boostTimer);
    boostTimer = window.setTimeout(function () {
      boostTimer = null;
      if (!sniffDragging) {
        document.body.classList.remove('scent-boost');
        resetAmbient();
      }
    }, 2800);

    if (btn && btn.classList.contains('scent-cloud')) {
      btn.classList.add('is-caught');
      window.setTimeout(function () { btn.classList.remove('is-caught'); }, 950);
    }
  }

  function closeSniffCard() {
    var card = $('#sniffCard');
    if (!card) return;
    card.classList.remove('is-open');
    card.setAttribute('aria-hidden', 'true');
    if (boostTimer) { window.clearTimeout(boostTimer); boostTimer = null; }
    if (!sniffDragging) {
      document.body.classList.remove('scent-boost');
      resetAmbient();
    }
  }

  function initSniff() {
    var tool = $('#sniff');
    if (!tool) return;
    var startX = 0, startY = 0, offsetX = 0, offsetY = 0, moved = false;

    function cloudAtPoint(x, y) {
      var stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [document.elementFromPoint(x, y)];
      for (var k = 0; k < stack.length; k++) {
        var el = stack[k];
        var c = el && el.closest ? el.closest('.scent-cloud') : null;
        if (c) return c;
      }
      var best = null, bestD = 120 * 120;
      $$('.scent-cloud').forEach(function (c) {
        if (c.offsetParent === null) return;
        var r = c.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
        var d = dx * dx + dy * dy;
        if (d < bestD) { bestD = d; best = c; }
      });
      return best;
    }

    function sectionAtPoint(x, y) {
      var stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [document.elementFromPoint(x, y)];
      for (var k = 0; k < stack.length; k++) {
        var sec = stack[k] && stack[k].closest ? stack[k].closest('section') : null;
        if (sec && sec.id) return sec;
      }
      var sections = $$('section');
      for (var i = 0; i < sections.length; i++) {
        var r = sections[i].getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return sections[i];
      }
      return null;
    }

    function regionAtPoint(x, y) {
      var stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [document.elementFromPoint(x, y)];
      for (var k = 0; k < stack.length; k++) {
        var el = stack[k];
        var region = el && el.closest ? el.closest('[data-sniff-region]') : null;
        if (region && region !== tool) return region;
      }
      return null;
    }

    function targetAtPoint(x, y) {
      var cloud = cloudAtPoint(x, y);
      if (cloud) {
        var cloudScent = scentOf(cloud);
        if (cloudScent) return { el: cloud, scent: cloudScent };
      }
      var region = regionAtPoint(x, y);
      var regionScent = scentForRegion(region);
      if (region && regionScent) return { el: region, scent: regionScent };
      var section = sectionAtPoint(x, y);
      var sectionScent = scentForSection(section);
      return section && sectionScent ? { el: section, scent: sectionScent } : null;
    }

    function markTarget(target) {
      $$('.scent-cloud.is-target').forEach(function (el) { el.classList.remove('is-target'); });
      $$('.is-sniff-target').forEach(function (el) { el.classList.remove('is-sniff-target'); });
      if (!target) return;
      if (target.el.classList.contains('scent-cloud')) target.el.classList.add('is-target');
      else target.el.classList.add('is-sniff-target');
      if (target.scent) html.style.setProperty('--steam-color', target.scent.color);
    }

    tool.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      var r = tool.getBoundingClientRect();
      startX = e.clientX; startY = e.clientY;
      offsetX = e.clientX - r.left; offsetY = e.clientY - r.top;
      moved = false;
      sniffDragging = true;
      try { if (tool.setPointerCapture) tool.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events */ }
      e.preventDefault();
    });

    tool.addEventListener('pointermove', function (e) {
      if (!sniffDragging) return;
      if (!moved && Math.sqrt(Math.pow(e.clientX - startX, 2) + Math.pow(e.clientY - startY, 2)) > 4) {
        moved = true;
        closeSniffHelp();
        var r0 = tool.getBoundingClientRect();
        tool.classList.add('is-dragging');
        document.body.classList.add('is-sniffing');
        tool.style.left = r0.left + 'px';
        tool.style.top = r0.top + 'px';
        tool.style.bottom = 'auto';
      }
      if (!moved) return;
      var maxX = window.innerWidth - tool.offsetWidth - 4;
      var maxY = window.innerHeight - tool.offsetHeight - 4;
      var x = Math.max(4, Math.min(e.clientX - offsetX, maxX));
      var y = Math.max(4, Math.min(e.clientY - offsetY, maxY));
      tool.style.left = x + 'px';
      tool.style.top = y + 'px';
      var tr = tool.getBoundingClientRect();
      markTarget(targetAtPoint(tr.left + tr.width / 2, tr.top + tr.height / 2));
    });

    function finish(e, cancelled) {
      if (!sniffDragging) return;
      try {
        if (tool.releasePointerCapture && tool.hasPointerCapture && tool.hasPointerCapture(e.pointerId)) {
          tool.releasePointerCapture(e.pointerId);
        }
      } catch (err) { /* synthetic events */ }
      var captured = false;
      if (!cancelled) {
        if (moved) {
          var tr = tool.getBoundingClientRect();
          var target = targetAtPoint(tr.left + tr.width / 2, tr.top + tr.height / 2);
          if (target) { captureScent(target.scent, target.el); captured = true; }
        } else {
          toggleSniffHelp();
        }
      }
      markTarget(null);
      tool.classList.remove('is-dragging');
      document.body.classList.remove('is-sniffing');
      tool.style.left = '';
      tool.style.top = '';
      tool.style.bottom = '';
      sniffDragging = false;
      if (!captured) {
        document.body.classList.remove('scent-boost');
        resetAmbient();
      }
    }

    tool.addEventListener('pointerup', function (e) { finish(e, false); });
    tool.addEventListener('pointercancel', function (e) { finish(e, true); });

    tool.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSniffHelp();
      }
    });

    var close = $('#sniffClose');
    if (close) close.addEventListener('click', closeSniffCard);
    var helpClose = $('#sniffHelpClose');
    if (helpClose) helpClose.addEventListener('click', closeSniffHelp);

    document.addEventListener('pointerdown', function (e) {
      var help = $('#sniffHelp');
      if (!help || !help.classList.contains('is-open')) return;
      if (tool.contains(e.target) || help.contains(e.target)) return;
      closeSniffHelp();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      closeSniffCard();
      closeSniffHelp();
    });
    setScentSet(currentScentSet);
  }

  /* ---------------------------------------------------------
     15. Scene decorations: night sky, fireworks, lanterns & leaves
  --------------------------------------------------------- */
  var FW_COLORS = ['#ffd27a', '#ff9a6a', '#ffb3c1', '#9fd6c8', '#ffcf8a'];

  function addBursts(mount, count, minTop, maxTop) {
    if (!mount) return;
    var frag = document.createDocumentFragment();
    for (var b = 0; b < count; b++) {
      var fw = document.createElement('div');
      fw.className = 'fw';
      fw.style.left = (8 + Math.random() * 84) + '%';
      fw.style.top = (minTop + Math.random() * (maxTop - minTop)) + '%';
      fw.style.setProperty('--fw', FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)]);
      fw.style.setProperty('--delay', (-Math.random() * 3.8).toFixed(2) + 's');
      for (var p = 0; p < 16; p++) {
        var dot = document.createElement('i');
        dot.style.setProperty('--a', (p * 22.5 + Math.random() * 8) + 'deg');
        dot.style.setProperty('--d', (40 + Math.random() * 36) + 'px');
        fw.appendChild(dot);
      }
      frag.appendChild(fw);
    }
    mount.appendChild(frag);
  }

  var LEAF_ART = [
    'assets/leaves/maple-norway.png',
    'assets/leaves/maple-field.png',
    'assets/leaves/maple-sycamore.png'
  ];

  function addLeaves(mount, count) {
    if (!mount) return;
    var fall = Math.max(mount.offsetHeight * 1.08, window.innerHeight * 1.1);
    var baseDur = 18 + fall / 900 * 8;
    mount.style.setProperty('--fall', Math.round(fall) + 'px');
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var dur = baseDur + Math.random() * 8;
      var leaf = document.createElement('span');
      leaf.className = 'leaf' + (i % 4 === 0 ? ' leaf--left' : i % 4 === 2 ? ' leaf--right' : ' leaf--center');
      leaf.style.setProperty('--x', (((i + .5) / count) * 100 + Math.random() * 6 - 3).toFixed(2) + '%');
      leaf.style.setProperty('--t', dur.toFixed(2) + 's');
      leaf.style.setProperty('--d', (-Math.random() * dur).toFixed(2) + 's');
      leaf.style.setProperty('--s', (.58 + Math.random() * .72).toFixed(2));
      leaf.style.setProperty('--sway', (12 + Math.random() * 30).toFixed(0) + 'px');
      leaf.style.setProperty('--r0', (-70 + Math.random() * 140).toFixed(0) + 'deg');
      leaf.style.setProperty('--r1', (-70 + Math.random() * 140).toFixed(0) + 'deg');
      leaf.style.setProperty('--flip', Math.random() < .5 ? '-1' : '1');
      leaf.style.setProperty('--o', (.7 + Math.random() * .22).toFixed(2));
      var art = document.createElement('img');
      art.className = 'leaf__art';
      art.src = LEAF_ART[i % LEAF_ART.length];
      art.alt = '';
      art.draggable = false;
      art.decoding = 'async';
      leaf.appendChild(art);
      frag.appendChild(leaf);
    }
    mount.appendChild(frag);
  }

  function addStars(mount, count, maxTop) {
    if (!mount) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var star = document.createElement('span');
      star.className = 'night-star';
      star.style.setProperty('--x', (1 + Math.random() * 98).toFixed(2) + '%');
      star.style.setProperty('--y', (1 + Math.random() * (maxTop - 1)).toFixed(2) + '%');
      star.style.setProperty('--s', (1.2 + Math.random() * 2.1).toFixed(2) + 'px');
      star.style.setProperty('--o', (.28 + Math.random() * .5).toFixed(2));
      star.style.setProperty('--t', (3.8 + Math.random() * 4.2).toFixed(2) + 's');
      star.style.setProperty('--d', (-Math.random() * 8).toFixed(2) + 's');
      frag.appendChild(star);
    }
    mount.appendChild(frag);
  }

  function addEmbers(mount, count, minTop, maxTop) {
    if (!mount) return;
    var lo = minTop == null ? 32 : minTop;
    var hi = maxTop == null ? 92 : maxTop;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var dur = 9 + Math.random() * 7;
      var ember = document.createElement('span');
      ember.className = 'night-ember';
      ember.style.setProperty('--x', (2 + Math.random() * 96).toFixed(2) + '%');
      ember.style.setProperty('--y', (lo + Math.random() * (hi - lo)).toFixed(2) + '%');
      ember.style.setProperty('--s', (2 + Math.random() * 1.8).toFixed(2) + 'px');
      ember.style.setProperty('--drift', (-28 + Math.random() * 56).toFixed(0) + 'px');
      ember.style.setProperty('--o', (.38 + Math.random() * .4).toFixed(2));
      ember.style.setProperty('--t', dur.toFixed(2) + 's');
      ember.style.setProperty('--d', (-Math.random() * dur).toFixed(2) + 's');
      frag.appendChild(ember);
    }
    mount.appendChild(frag);
  }

  var LANTERN_SCALES = [1, .84, .95, .79, .9, .84, .92, .8];
  var LANTERN_ZONES = [
    { x: [48, 53], y: [.6, 3.2], s: [.86, 1.02] },
    { x: [54, 58], y: [1.2, 5.2], s: [.78, .96] },
    { x: [58, 62], y: [.5, 3.6], s: [.84, 1.02] }
  ];

  function randIn(range) {
    return range[0] + Math.random() * (range[1] - range[0]);
  }

  function randomLanternConfig() {
    var zone = LANTERN_ZONES[Math.floor(Math.random() * LANTERN_ZONES.length)];
    return {
      x: randIn(zone.x).toFixed(2),
      y: randIn(zone.y).toFixed(2),
      xm: (4 + Math.random() * 40).toFixed(2),
      ym: (.2 + Math.random() * 1.1).toFixed(2),
      s: randIn(zone.s).toFixed(2),
      count: 4 + Math.floor(Math.random() * 3)
    };
  }

  function lanternStringMarkup(x, y, s, count, xm, ym) {
    var n = count || 6;
    var mobileX = xm == null ? x : xm;
    var mobileY = ym == null ? y : ym;
    var lanterns = '';
    for (var i = 0; i < n; i++) {
      var px = 44 + i * (512 / Math.max(1, n - 1));
      var t = px / 600;
      var py = 30 * (1 - t) * (1 - t) + 2 * 94 * t * (1 - t) + 34 * t * t;
      var sc = LANTERN_SCALES[i % LANTERN_SCALES.length];
      lanterns +=
        '<g transform="translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ') scale(' + sc + ')">' +
          '<g class="deco-lantern" style="--delay:' + (-(i * 0.83)).toFixed(2) + 's">' +
            '<title>点亮这盏灯笼</title>' +
            '<g class="deco-lantern__brush">' +
              '<circle class="deco-lantern__hit" cx="0" cy="45" r="40" fill="transparent"/>' +
              '<ellipse class="deco-lantern__halo" cx="0" cy="43" rx="39" ry="38" fill="#ffc46a"/>' +
              '<g class="deco-lantern__body">' +
                '<line x1="0" y1="0" x2="0" y2="18" stroke="#7a4d2c" stroke-width="1.4"/>' +
                '<rect x="-12" y="17" width="24" height="4" rx="1.5" fill="#b57432"/>' +
                '<ellipse cx="0" cy="43" rx="26" ry="25" fill="var(--lantern)"/>' +
                '<ellipse cx="-8" cy="36" rx="9" ry="12" fill="#e59a68" opacity=".28"/>' +
                '<path d="M-26 39q26-9 52 0M-26 47q26 8 52 0" fill="none" stroke="var(--lantern-deep)" stroke-width="1.4" opacity=".5"/>' +
                '<rect x="-10" y="66" width="20" height="4" rx="1.5" fill="#b57432"/>' +
                '<line x1="0" y1="70" x2="0" y2="84" stroke="#b57432" stroke-width="1.3"/>' +
                '<path d="M0 84l-5 7 5 10 5-10Z" fill="var(--lantern-deep)"/>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>';
    }
    return '<span class="deco-lanterns" style="--x:' + x + '%;--xm:' + mobileX + '%;--y:' + y + '%;--ym:' + mobileY + '%;--s:' + s + '" aria-hidden="true">' +
      '<svg viewBox="0 0 600 180" focusable="false">' +
        '<path d="M-6 29Q300 99 606 33" fill="none" stroke="#7a4d2c" stroke-width="1.6" opacity=".55"/>' +
        lanterns +
      '</svg>' +
    '</span>';
  }

  function initLanterns() {
    function lanternOf(node) {
      while (node && node !== document) {
        if (node.classList && node.classList.contains('deco-lantern')) return node;
        node = node.parentNode;
      }
      return null;
    }
    function isInteractive(node) {
      return !!(node && node.closest && node.closest(
        'a, button, input, textarea, select, label, summary, [role="button"], .timeline__range, .scene-toggle, .nav, .sniff, .memory-tag'
      ));
    }
    function lanternBehindPoint(x, y) {
      if (!document.elementsFromPoint) return null;
      var stack = document.elementsFromPoint(x, y);
      for (var i = 0; i < stack.length; i++) {
        var owner = lanternOf(stack[i]);
        if (owner) return owner;
      }
      return null;
    }
    function toggleLantern(el) {
      var lit = el.classList.toggle('is-lit');
      var title = el.querySelector('title');
      if (title) title.textContent = lit ? '熄灭这盏灯笼' : '点亮这盏灯笼';
      playCue(lit ? 'chime' : 'paper');
    }
    function brushLantern(el, e) {
      if (e.pointerType === 'touch') return;
      var rect = el.getBoundingClientRect();
      var x = typeof e.clientX === 'number' ? e.clientX : rect.left + rect.width / 2;
      el.style.setProperty('--brush-dir', x < rect.left + rect.width / 2 ? '1' : '-1');
      el.classList.remove('is-brushed');
      void el.getBoundingClientRect();
      el.classList.add('is-brushed');
      window.clearTimeout(el._brushTimer);
      el._brushTimer = window.setTimeout(function () {
        el.classList.remove('is-brushed');
      }, 950);
    }

    document.addEventListener('pointerover', function (e) {
      var el = lanternOf(e.target);
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      brushLantern(el, e);
    });

    document.addEventListener('click', function (e) {
      var el = lanternOf(e.target);
      if (!el && html.getAttribute('data-scene') === 'dawn' && !isInteractive(e.target)) {
        el = lanternBehindPoint(e.clientX, e.clientY);
      }
      if (el) toggleLantern(el);
    });
  }

  var SCENE_DECOR = [
    { target: '#timeline', bursts: 2 },
    { target: '#night', bursts: 1, stars: 22, embers: 7 },
    { target: '#data', bursts: 1 },
    { target: '#outro', bursts: 2 }
  ];

  function buildSceneDecor() {
    SCENE_DECOR.forEach(function (cfg) {
      var section = $(cfg.target);
      if (!section) return;
      section.classList.add('scene-host');

      var lc = randomLanternConfig();
      var dawn = document.createElement('div');
      dawn.className = 'scene-deco scene-deco--dawn';
      dawn.setAttribute('aria-hidden', 'true');
      dawn.innerHTML = lanternStringMarkup(lc.x, lc.y, lc.s, lc.count, lc.xm, lc.ym);
      addLeaves(dawn, window.innerWidth <= 720 ? 4 : 6);
      section.appendChild(dawn);

      var night = document.createElement('div');
      night.className = 'scene-deco scene-deco--night';
      night.setAttribute('aria-hidden', 'true');
      section.appendChild(night);
      addStars(night, cfg.stars || 14, 26);
      addEmbers(night, cfg.embers || 4, 5, 30);
      addBursts(night, cfg.bursts, 5, 28);
    });

    var heroBg = $('.hero__bg');
    if (heroBg) {
      var heroDawn = document.createElement('div');
      heroDawn.className = 'scene-deco scene-deco--dawn hero-deco';
      heroDawn.setAttribute('aria-hidden', 'true');
      heroDawn.innerHTML = lanternStringMarkup(
        (67 + Math.random() * 5).toFixed(2),
        (5.2 + Math.random() * 1.2).toFixed(2),
        (.72 + Math.random() * .08).toFixed(2),
        4 + Math.floor(Math.random() * 2)
      );
      addLeaves(heroDawn, window.innerWidth <= 720 ? 6 : 9);
      heroBg.appendChild(heroDawn);

      var heroNight = document.createElement('div');
      heroNight.className = 'hero-night';
      heroNight.setAttribute('aria-hidden', 'true');
      heroNight.innerHTML = '<span class="night-moon"></span>';
      addStars(heroNight, 30, 58);
      addEmbers(heroNight, 9, 55, 92);
      heroBg.appendChild(heroNight);
    }
  }

  function buildFireworks() {
    addBursts($('#heroFireworks'), 5, 8, 38);
    addBursts($('#nightFireworks'), 3, 5, 26);
    buildSceneDecor();
  }

  /* ---------------------------------------------------------
     13. Pointer spotlight: cards get a warm light under the cursor
  --------------------------------------------------------- */  function initSpotlight() {
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
    var cards = $$('.data__item');
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      });
    });
  }

  /* ---------------------------------------------------------
     14. 人夜提灯：入夜后，一盏暖光跟着光标在整条街上走
  --------------------------------------------------------- */
  function initLantern() {
    var glow = $('#lanternGlow');
    if (!glow) return;
    var finePointer = !(window.matchMedia && window.matchMedia('(hover: none)').matches);
    if (!finePointer) return; // 触屏走 CSS 传统版的中央夜灯
    var tx = -340, ty = -340, cx = -340, cy = -340, raf = 0;
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!raf) { cx = tx; cy = ty; raf = requestAnimationFrame(tick); }
    }, { passive: true });
    function tick() {
      cx += (tx - cx) * .14; cy += (ty - cy) * .14; // 小滞后，像提着灯笼走路
      glow.style.setProperty('--lx', cx.toFixed(1) + 'px');
      glow.style.setProperty('--ly', cy.toFixed(1) + 'px');
      raf = (Math.abs(tx - cx) > .6 || Math.abs(ty - cy) > .6) ? requestAnimationFrame(tick) : 0;
    }
  }

  /* ---------------------------------------------------------
     Init
  --------------------------------------------------------- */
  function init() {
    // restore scene
    var saved = null;
    try { saved = window.localStorage.getItem('shijing-scene'); } catch (e) { saved = null; }
    if (saved === 'night') setScene('night'); else setScene('dawn');

    buildScents();
    buildSectionScents();
    buildTimeline();
    buildNight();
    buildFireworks();
    initLanterns();
    initSniff();
    initMemoryWall();
    initCounters();
    initReveal();
    initBars();
    initNav();
    initMenu();
    initClock();
    initSound();
    initSpotlight();
    initLantern();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
