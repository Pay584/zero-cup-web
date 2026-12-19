/* =========================================================
   长街 · 手帐撕纸横向长卷
   - 滚轮 / 拖拽 / 枫叶轨道 三种横向浏览
   - 入口公告栏两级弹窗、进店手卷、人物气泡、橘猫彩蛋
   - 巷尾人间留声板（localStorage 持久化）
   - 音效全部由 Web Audio API 实时合成，无外部音频
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- 数据层 ---------------- */

  var SHOPS = {
    bao: {
      name: '包子铺', time: '清晨 05:30 · 启程与生计', keeper: '张师傅 · 手拍面粉',
      story: '凌晨三点揉面的两万次回捏，三十年老面肥，把儿女供出了读书路。',
      dish: '招牌鲜肉小笼',
      metaphor: '面皮柔韧盛得住滚烫热汤，恰如普通人承载生活的千斤重担。',
      quote: '急着赶早班地铁吧？底下那笼火候最透，揣两个路上吃，胃暖了心就不慌！'
    },
    bbq: {
      name: '烧烤铺', time: '深夜 21:30 · 疲惫解药', keeper: '老陈 · 摇蒲扇扇炭火',
      story: '几十把铁签与深夜小方桌，接住刚下班带回一身疲惫的成年人。',
      dish: '炭火烤肉串',
      metaphor: '让炭火把白天紧绷了一整天的成年人面具悄悄烤软。',
      quote: '炭火正旺，今晚不赶客。吃完这把烤串，天大的难处明天再说！'
    },
    veg: {
      name: '青菜铺', time: '清晨 07:00 · 晨露人情', keeper: '刘婶 · 择菜理葱',
      story: '带露水的竹匾与老杆秤，三十年来抹零抹掉的零头攒成了几万块。',
      dish: '晨露时蔬',
      metaphor: '算法在精算每一分利润，老街的秤却习惯往高翘一点，多给一把葱。',
      quote: '姑娘／小伙子，租房住也要开火。拿两根小葱走，回去下碗热汤面！'
    },
    noodle: {
      name: '面馆', time: '正午 12:00 · 慢下来的港湾', keeper: '李叔 · 抖漏勺',
      story: '牛骨老汤与墙上泛黄的便签——“老陈修鞋欠 14 元，已还。”',
      dish: '红烧牛肉面',
      metaphor: '在外面你是学号、工号，回到这里只要一声“照旧”，就有人记得你的脾胃。',
      quote: '老样子，少葱加辣，坐那儿吹风等着，马上端过来！'
    },
    wine: {
      name: '老酒铺', time: '傍晚 17:30 · 岁月沉淀', keeper: '老掌柜 · 提竹酒吊',
      story: '陶坛泥封与粗陶海碗，守着节气古法一坛一坛慢慢发酵。',
      dish: '原酿黄酒与盐水毛豆',
      metaphor: '快时代都在赶 DDL，老酒铺却教人留出慢下来的喘息空间。',
      quote: '急啥子嘛，酒要慢慢抿，日子要缓缓捱，坐下歇歇脚。'
    },
    stall: {
      name: '大排档', time: '深夜 23:30 · 炽热生活', keeper: '掌勺师傅 · 猛火颠勺',
      story: '火光冲天的大铁锅与折叠桌，代驾司机与夜班工人的深夜聚落。',
      dish: '锅气爆炒河粉',
      metaphor: '猛火快炒里盛的不仅是宵夜，更是用力生活的炽热痕迹。',
      quote: '加个荷包蛋不？锅气够足，趁热吃了才算把今天过完！'
    }
  };

  var PEOPLE = {
    gate: {
      role: '牌坊下 · 祖孙三代',
      quote: '慢点跑，别踩着石板缝里的青苔！你爸小时候就在这牌坊底下跳皮筋呢。',
      note: { title: '岁月的接力', text: '夫妇俩在这住了四十年，青石板磨平了棱角，一代人离开，又带着新一代回来找童年。' }
    },
    youth: {
      role: '包子铺前 · 赶早班的青年',
      quote: '师傅，来两只鲜肉包、一袋甜豆浆！路上吃，还得赶七点半的第一班公交。',
      note: { title: '晨光的步履', text: '刚毕业的租房青年，早起最踏实的就是这袋滚烫包子，肚里有热气，今天就还能再撑一撑。' }
    },
    elder: {
      role: '烧烤铺前 · 看火的大爷',
      quote: '老陈，今儿这炭火生得顺溜啊！晚上给我留两串油渣，我带二两白酒过来。',
      note: { title: '不用客套的熟络', text: '退休工人每天在街上晃悠三趟，没有紧闭的防盗门，聊两句柴米油盐就是一天的正经事。' }
    },
    aunt: {
      role: '青菜铺前 · 挑菜的阿姨',
      quote: '刘婶，今天的小白菜真嫩！多掐两根小葱呗，儿子今晚回家吃饭，我得给他做红烧肉。',
      note: { title: '菜篮里的挂念', text: '菜场的晨露藏着母亲的挂念，超市的保鲜膜太冷，这里的蔬菜带着泥土和寒暄。' }
    },
    noodleman: {
      role: '面馆前 · 等面的汉子',
      quote: '老样子，细面多辣、免香菜！昨晚连夜盘完账，就馋你家这口牛骨热汤面。',
      note: { title: '一碗面的避风港', text: '小五金店老板起早贪黑二十年，一句“老样子”就被李叔记住，做回真实的自己。' }
    },
    daddy: {
      role: '街心 · 买菜回家的父女',
      quote: '抓紧爸爸的手。刚刚刘婶给你的红番茄揣好，回家洗干净了分一半给妈妈。',
      note: { title: '柴米日常', text: '休假的父亲带孩子逛街，手里的红番茄是市井生活给童年最朴素甘甜的记忆底色。' }
    },
    drinker: {
      role: '老酒铺前 · 对酌的老友',
      quote: '当年咱们一起在老码头扛包，一晃四十年过去了……来，走一个，少喝点，回去老伴又该念叨了！',
      note: { title: '岁月不改的老友', text: '几粒花生米与二两温黄酒，老朋友碰碗，过去四十年风雨全在微醺里化开。' }
    },
    diner: {
      role: '大排档 · 大快朵颐的食客',
      quote: '这盘刚出锅的炒牛河锅气真绝！来，加满汽水，吃饱了下午接着去工地上盯进度。',
      note: { title: '热气腾腾的生计', text: '刚跑完工地的工友，汗水浸透衣领，用劳作换来一口热饭时的踏实与从容。' }
    },
    walker: {
      role: '巷尾 · 漫步老人',
      quote: '几百年啦，石板路还是这么长……太阳升高喽，去巷尾老树底下找老孙下盘棋去。',
      note: { title: '慢下来的背影', text: '老街是时间的缓冲带，老人从少年走到白头，背影就是半城活着的历史。' }
    },
    bench: {
      role: '巷尾 · 石凳乘凉的守望老孙',
      quote: '走累了吧？坐这儿歇会儿。看了一下午人来人往，这老街的烟火气啊，还是三十年前那个味儿。',
      note: { title: '石凳上的半日闲', text: '这块老石凳，他坐了三十年。年轻时他骑着二八大杠从街头冲到街尾，老了就坐在这树荫底下看别人奔忙。旁边公告板上的寻猫启事换了三茬，手写便签贴了又揭，唯独他总是每天准时坐在石凳上。年轻人来问路，他总笑眯眯地指点哪家的包子皮最薄、哪口热汤面最地道。对他来说，坐在石凳上看人来人往，就是守护这条街最好的方式。' }
    }
  };

  var CAT = {
    role: '包子铺旁 · 街猫橘子',
    quote: '喵呜~（在青石板上伸了个懒腰，翻身露出肚皮）',
    note: { title: '街长巡街', text: '老街唯一不掏钱的常客，清晨分包子馅，午后打盹，老街慢时光里最自在的生灵。' }
  };

  var BOARD = [
    {
      title: '建街三百九十八年公启', tag: '公启',
      text: '河滩上先有了渡口，后来才聚成了街。三百九十八年，城池越建越高，我们在这条青石板上慢了几个世纪。\n老街不卖大道理，只卖热汤、旧伞与一句“你回来啦”。'
    },
    {
      title: '老街不成文的三条规矩', tag: '规矩',
      text: '① 头汤不卖生客，尾笼不收全价（好汤留给起早的熟人，破皮的包子半卖半送）；\n② 雨天借伞不押钱，门后有伞自取，下一场雨还回来便是；\n③ 听得懂暗号，“老样子”与“照旧”是这儿最好的菜单。'
    },
    {
      title: '寻猫启事：狸花猫 · 橘子', tag: '寻猫',
      text: '常年在包子铺与老酒铺之间讨食的大肥猫，性情温和，听见脚步声会“喵呜”迎上来。\n可摸，不可喂辣椒面。'
    },
    {
      title: '致匆忙路过的年轻人', tag: '致你',
      text: '外面的世界按秒打卡，老街的钟按时辰敲响。若你在高楼写字楼受了委屈，推开门，这里总有一张板凳替你留着。'
    }
  ];

  var PRESET_VOICES = [
    { text: '2003 年在这借过伞，今天带孙子来看看。', name: '街坊 · 老周' },
    { text: '外婆不在了，但刘婶的菜摊还在。', name: '阿念' },
    { text: '小时候五分钱的冰棍，现在买不到了。', name: '老李' }
  ];

  var VOICE_KEY = 'shijing-lane-voices-v1';

  /* ---------------- Web Audio ---------------- */

  var audioCtx = null;

  function ensureAudio() {
    var Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) {
      try { audioCtx = new Ctor(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) { /* ignore */ }
    }
    return audioCtx;
  }

  function noiseBuffer(ctx, dur) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    return buf;
  }

  function playCatMeow() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var t = ctx.currentTime + 0.02;
    var master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(ctx.destination);

    var filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1500, t);
    filter.frequency.linearRampToValueAtTime(900, t + 0.45);
    filter.Q.value = 1.2;
    filter.connect(master);

    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.22, t + 0.06);
    env.gain.exponentialRampToValueAtTime(0.11, t + 0.26);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.58);
    env.connect(filter);

    var o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.setValueAtTime(550, t);
    o1.frequency.linearRampToValueAtTime(850, t + 0.15);
    o1.frequency.linearRampToValueAtTime(420, t + 0.55);

    var o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(1100, t);
    o2.frequency.linearRampToValueAtTime(1500, t + 0.15);
    o2.frequency.linearRampToValueAtTime(840, t + 0.55);

    o1.connect(env);
    o2.connect(env);
    o1.start(t);
    o2.start(t);
    o1.stop(t + 0.62);
    o2.stop(t + 0.62);
  }

  function playPaperRustle() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var t = ctx.currentTime + 0.01;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 0.22);

    var hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;

    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 3200;
    bp.Q.value = 0.8;

    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);

    src.connect(hp).connect(bp).connect(gain).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.24);
  }

  function playWoodTap() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var t = ctx.currentTime + 0.01;
    [172, 118].forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = i ? 'triangle' : 'square';
      osc.frequency.setValueAtTime(freq, t + i * 0.05);
      gain.gain.setValueAtTime(0.0001, t + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.05, t + i * 0.05 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.05 + (i ? 0.1 : 0.08));
      osc.connect(gain).connect(ctx.destination);
      osc.start(t + i * 0.05);
      osc.stop(t + i * 0.05 + 0.13);
    });
  }

  window.playCatMeow = playCatMeow;
  window.playPaperRustle = playPaperRustle;
  window.playWoodTap = playWoodTap;

  /* ---------------- 页面逻辑 ---------------- */

  function init() {
    var stage = $('#lwStage');
    var scroll = $('#lwScroll');
    if (!stage || !scroll) return;

    var painting = $('#lwPainting');
    var range = $('#lwRange');
    var fill = $('#lwFill');
    var knob = $('#lwKnob');
    var count = $('#lwCount');
    var notesBox = $('#lwNotes');
    var form = $('#lwForm');
    var input = $('#lwInput');
    var noteCount = $('#lwNoteCount');
    var modal = $('#lwModal');
    var panel = $('#lwModalPanel');
    var leavesBox = $('#lwLeaves');
    var catPatch = $('#lwCatPatch');
    var lastFocus = null;
    var bubbleTimer = 0;

    /* ---- 底部轨道与计数 ---- */
    function maxScroll() { return Math.max(0, scroll.scrollWidth - scroll.clientWidth); }

    /* 章节刻度：铺子名 + 巷尾，随滚动点亮，轨道同时变成小小的目录 */
    var STOPS = [
      { key: 'cover', label: '巷口', sub: '一九二七' },
      { key: 'bao', label: '包子铺', sub: '清晨 05:30' },
      { key: 'bbq', label: '烧烤铺', sub: '深夜 21:30' },
      { key: 'veg', label: '青菜铺', sub: '清晨 07:00' },
      { key: 'noodle', label: '面馆', sub: '正午 12:00' },
      { key: 'wine', label: '老酒铺', sub: '傍晚 17:30' },
      { key: 'stall', label: '大排档', sub: '深夜 23:30' },
      { key: 'tail', label: '巷尾', sub: '人间留声' }
    ];
    var stopsBox = $('#lwStops');
    var stopPct = [];

    function layoutStops() {
      if (!stopsBox) return;
      var max = maxScroll();
      var scLeft = scroll.getBoundingClientRect().left;
      stopPct = STOPS.map(function (s) {
        var el;
        if (s.key === 'cover') el = scroll.querySelector('.lw__cover-paper');
        else if (s.key === 'tail') el = scroll.querySelector('.lw__seg--tail');
        else el = painting && painting.querySelector('[data-lw-shop="' + s.key + '"]');
        if (!el || !max) return 1;
        var r = el.getBoundingClientRect();
        var cx = r.left + r.width / 2 - scLeft + scroll.scrollLeft;
        var p = (cx - scroll.clientWidth / 2) / max;
        return Math.min(1, Math.max(0, p));
      });
      Array.prototype.forEach.call(stopsBox.children, function (n, i) {
        n.style.left = (stopPct[i] * 100).toFixed(2) + '%';
      });
    }

    function buildStops() {
      if (!stopsBox) return;
      STOPS.forEach(function (s) {
        var dot = document.createElement('b');
        dot.className = 'lw__stop';
        dot.title = s.label;
        stopsBox.appendChild(dot);
      });
      layoutStops();
      buildChapter();
    }

    /* 版面左缘竖排的“当前章节”，像书页边上的手写批注 */
    var chapter = null;
    var chapterAt = -1;

    function buildChapter() {
      if (window.matchMedia && window.matchMedia('(max-width: 900px)').matches) return;
      chapter = document.createElement('div');
      chapter.className = 'lw__chapter';
      chapter.setAttribute('aria-hidden', 'true');
      chapter.innerHTML = '<span class="lw__chapter-no"></span><span class="lw__chapter-name"></span><span class="lw__chapter-sub"></span>';
      stage.appendChild(chapter);
    }

    function updateChapter(i) {
      if (!chapter || i === chapterAt) return;
      chapterAt = i;
      var s = STOPS[i] || STOPS[0];
      chapter.querySelector('.lw__chapter-no').textContent = ('0' + (i + 1)).slice(-2);
      chapter.querySelector('.lw__chapter-name').textContent = s.label;
      chapter.querySelector('.lw__chapter-sub').textContent = s.sub || '';
      chapter.classList.remove('is-swap');
      void chapter.offsetWidth;
      chapter.classList.add('is-swap');
    }

    function activeStop(p) {
      var best = 0;
      var dist = 9;
      for (var i = 0; i < stopPct.length; i++) {
        var d = Math.abs(stopPct[i] - p);
        if (d < dist) { dist = d; best = i; }
      }
      return best;
    }

    function syncRail() {
      var max = maxScroll();
      var p = max ? scroll.scrollLeft / max : 0;
      if (p < 0) p = 0; else if (p > 1) p = 1;
      if (fill) fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (knob) knob.style.left = (p * 100).toFixed(3) + '%';
      if (range && document.activeElement !== range) range.value = String(Math.round(p * 1000));
      // 长卷动了，镜下的画面也要跟着走
      if (lens && lens.classList.contains('is-on')) refreshLens(lastPointer.x, lastPointer.y);
      if (stopsBox && stopsBox.children.length) {
        var active = activeStop(p);
        for (var i = 0; i < stopsBox.children.length; i++) {
          stopsBox.children[i].classList.toggle('is-active', i === active);
        }
        updateChapter(active);
        if (count) {
          var n = active + 1;
          var txt = (n < 10 ? '0' + n : n) + ' / ' + (stopPct.length < 10 ? '0' + stopPct.length : stopPct.length) + ' · ' + STOPS[active].label;
          if (count.textContent !== txt) count.textContent = txt;
        }
      } else if (count) {
        var n2 = Math.min(6, Math.max(1, 1 + Math.floor(p * 5.999)));
        var txt2 = (n2 < 10 ? '0' + n2 : n2) + ' / 06';
        if (count.textContent !== txt2) count.textContent = txt2;
      }
    }

    var railTick = false;
    scroll.addEventListener('scroll', function () {
      if (railTick) return;
      railTick = true;
      window.requestAnimationFrame(function () { railTick = false; syncRail(); });
    }, { passive: true });

    if (range) {
      range.addEventListener('input', function () {
        scroll.scrollLeft = (Number(range.value) / 1000) * maxScroll();
      });
    }

    /* ---- 滚轮转横向，走到尽头还给页面 ---- */
    scroll.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var list = e.target.closest ? e.target.closest('.lw__notes') : null;
      if (list && list.scrollHeight > list.clientHeight + 2) return;
      var max = maxScroll();
      var atStart = scroll.scrollLeft <= 1;
      var atEnd = scroll.scrollLeft >= max - 1;
      if ((e.deltaY > 0 && atEnd) || (e.deltaY < 0 && atStart)) return;
      e.preventDefault();
      scroll.scrollLeft += e.deltaY;
    }, { passive: false });

    /* ---- 拖拽漫步 ---- */
    var drag = null;
    var dragged = false;

    scroll.addEventListener('pointerdown', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (e.button !== 0) return;
      if (e.target.closest('button, input, textarea, a, select, .lw__notes')) return;
      drag = { x: e.clientX, left: scroll.scrollLeft };
      dragged = false;
      stage.classList.add('is-grabbing');
      try { scroll.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });

    scroll.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) dragged = true;
      scroll.scrollLeft = drag.left - dx;
    });

    function endDrag() {
      if (!drag) return;
      drag = null;
      stage.classList.remove('is-grabbing');
    }
    scroll.addEventListener('pointerup', endDrag);
    scroll.addEventListener('pointercancel', endDrag);
    scroll.addEventListener('pointerleave', endDrag);

    scroll.addEventListener('click', function (e) {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    }, true);

    /* ---- 飘叶 ---- */
    var LEAVES = ['assets/leaves/maple-field.png', 'assets/leaves/maple-norway.png', 'assets/leaves/maple-sycamore.png'];
    if (leavesBox && !leavesBox.children.length) {
      for (var li = 0; li < 18; li++) {
        var span = document.createElement('span');
        span.className = 'lw__leaf';
        span.style.left = (2 + Math.random() * 96).toFixed(1) + '%';
        span.style.width = span.style.height = (10 + Math.random() * 12).toFixed(0) + 'px';
        span.style.setProperty('--dur', (14 + Math.random() * 12).toFixed(1) + 's');
        span.style.setProperty('--delay', (-Math.random() * 24).toFixed(1) + 's');
        span.style.backgroundImage = 'url(' + LEAVES[li % LEAVES.length] + ')';
        leavesBox.appendChild(span);
      }
    }

    /* ---- 人物气泡（撕纸便签，含《人间小记》展开） ---- */
    var bubble = document.createElement('div');
    bubble.className = 'lw__bubble';
    bubble.setAttribute('role', 'status');
    bubble.setAttribute('aria-live', 'polite');
    if (painting) painting.appendChild(bubble);

    function renderBubbleQuote(person) {
      bubble.classList.remove('is-memo');
      bubble.textContent = '';
      var p = document.createElement('p');
      p.textContent = person.quote;
      var foot = document.createElement('footer');
      var role = document.createElement('span');
      role.className = 'lw__bubble-role';
      role.textContent = person.role;
      var more = document.createElement('button');
      more.className = 'lw__bubble-more';
      more.type = 'button';
      more.setAttribute('data-lw-memo', '');
      more.textContent = '展开 · 人间小记';
      foot.appendChild(role);
      foot.appendChild(more);
      bubble.appendChild(p);
      bubble.appendChild(foot);
    }

    function renderBubbleMemo(person) {
      bubble.classList.add('is-memo');
      bubble.textContent = '';
      var b = document.createElement('b');
      b.textContent = '《' + person.note.title + '》';
      var p = document.createElement('p');
      p.textContent = person.note.text;
      var foot = document.createElement('footer');
      var role = document.createElement('span');
      role.className = 'lw__bubble-role';
      role.textContent = person.role + ' · 人间小记';
      var back = document.createElement('button');
      back.className = 'lw__bubble-more';
      back.type = 'button';
      back.setAttribute('data-lw-quote', '');
      back.textContent = '收起 ↑';
      foot.appendChild(role);
      foot.appendChild(back);
      bubble.appendChild(b);
      bubble.appendChild(p);
      bubble.appendChild(foot);
    }

    function armBubbleHide(ms) {
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(function () {
        bubble.classList.remove('is-on', 'is-memo');
      }, ms);
    }

    function showBubble(x, yTop, person, silent) {
      if (!bubble) return;
      renderBubbleQuote(person);
      bubble._x = x;
      var pwm = painting ? painting.offsetWidth : 0;
      if (pwm) {
        var xPx = x / 100 * pwm;
        var half = bubble.offsetWidth / 2 + 4;
        xPx = Math.max(half, Math.min(xPx, pwm - half));
        x = xPx / pwm * 100;
        bubble.style.left = x + '%';
      } else {
        bubble.style.left = Math.min(88, Math.max(6, x)) + '%';
      }
      bubble.style.top = Math.max(6, yTop) + '%';
      bubble.classList.remove('is-memo');
      void bubble.offsetWidth;
      bubble.classList.add('is-on');
      armBubbleHide(3500);
      if (!silent) playPaperRustle();
    }
    if (bubble) {
      bubble.addEventListener('click', function (e) {
        var person = bubble._person;
        if (!person) return;
        if (e.target.closest('[data-lw-memo]')) {
          renderBubbleMemo(person);
          if (bubble._x != null) {
            var pwm2 = painting ? painting.offsetWidth : 0;
            if (pwm2) {
              var half2 = bubble.offsetWidth / 2 + 4;
              var xPx2 = Math.max(half2, Math.min(bubble._x / 100 * pwm2, pwm2 - half2));
              bubble.style.left = xPx2 / pwm2 * 100 + '%';
            }
          }
          armBubbleHide(7000);
          playPaperRustle();
        } else if (e.target.closest('[data-lw-quote]')) {
          renderBubbleQuote(person);
          armBubbleHide(3500);
        }
      });
    }

    function spark(x, y, text) {
      if (!painting) return;
      var s = document.createElement('span');
      s.className = 'lw__spark';
      s.textContent = text;
      s.style.left = x + '%';
      s.style.top = y + '%';
      painting.appendChild(s);
      window.setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1200);
    }

    /* ---- 弹窗基础 ---- */
    function closeButton() {
      var btn = document.createElement('button');
      btn.className = 'lw-modal__close';
      btn.type = 'button';
      btn.setAttribute('data-lw-close', '');
      btn.setAttribute('aria-label', '关闭');
      btn.textContent = '×';
      return btn;
    }

    function openModal() {
      lastFocus = document.activeElement;
      hideLens();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      panel.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      var c = $('.lw-modal__close', panel);
      if (c) c.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function head(kicker, title, meta) {
      var f = document.createDocumentFragment();
      var p1 = document.createElement('p');
      p1.className = 'lw-modal__kicker';
      p1.textContent = kicker;
      var h = document.createElement('h3');
      h.className = 'lw-modal__title';
      h.id = 'lwModalTitle';
      h.textContent = title;
      f.appendChild(p1);
      f.appendChild(h);
      if (meta) {
        var p2 = document.createElement('p');
        p2.className = 'lw-modal__meta';
        p2.textContent = meta;
        f.appendChild(p2);
      }
      return f;
    }

    /* ---- 公告栏（两级） ---- */
    function openBoard() {
      panel.textContent = '';
      panel.appendChild(closeButton());
      panel.appendChild(head('入口 · 手帐公告栏', '街坊公告', '四张纸，钉着四条街坊都认的规矩'));

      var cork = document.createElement('div');
      cork.className = 'lw-cork';
      BOARD.forEach(function (note, i) {
        var btn = document.createElement('button');
        btn.className = 'lw-cork__note';
        btn.type = 'button';
        btn.setAttribute('data-note', String(i));
        var b = document.createElement('b');
        b.textContent = note.title;
        btn.appendChild(b);
        var span = document.createElement('span');
        span.textContent = note.text.split('\n')[0].slice(0, 46) + '…';
        btn.appendChild(span);
        var hint = document.createElement('i');
        hint.textContent = '揭开读 →';
        btn.appendChild(hint);
        cork.appendChild(btn);
      });
      panel.appendChild(cork);
      openModal();
      playWoodTap();
    }

    function openNote(i) {
      var note = BOARD[i];
      if (!note) return;
      panel.textContent = '';
      panel.appendChild(closeButton());

      var back = document.createElement('button');
      back.className = 'lw-back';
      back.type = 'button';
      back.setAttribute('data-back', '');
      back.textContent = '← 回到公告栏';
      panel.appendChild(back);

      var view = document.createElement('div');
      view.className = 'lw-noteview';
      var h = document.createElement('h4');
      h.id = 'lwModalTitle';
      h.textContent = note.title;
      var p = document.createElement('p');
      p.textContent = note.text;
      var foot = document.createElement('footer');
      foot.textContent = '— 老街公告 · ' + note.tag;
      view.appendChild(h);
      view.appendChild(p);
      view.appendChild(foot);
      panel.appendChild(view);
      panel.scrollTop = 0;
      var c = $('.lw-modal__close', panel);
      if (c) c.focus();
      playPaperRustle();
    }

    /* ---- 推门进店 ---- */
    function openStore(key) {
      var shop = SHOPS[key];
      if (!shop) return;
      panel.textContent = '';
      panel.appendChild(closeButton());
      panel.appendChild(head('推门进店 · 手卷', shop.name, shop.time));

      var keeper = document.createElement('p');
      keeper.className = 'lw-store__keeper';
      keeper.textContent = shop.keeper;
      panel.appendChild(keeper);

      var story = document.createElement('div');
      story.className = 'lw-store__block';
      var h1 = document.createElement('h5');
      h1.textContent = '老店故事';
      var p1 = document.createElement('p');
      p1.textContent = shop.story;
      story.appendChild(h1);
      story.appendChild(p1);

      var meta = document.createElement('div');
      meta.className = 'lw-store__block lw-store__block--meta';
      var h2 = document.createElement('h5');
      h2.textContent = shop.dish;
      var p2 = document.createElement('p');
      p2.textContent = shop.metaphor;
      meta.appendChild(h2);
      meta.appendChild(p2);

      var row = document.createElement('div');
      row.className = 'lw-store__row';
      row.appendChild(story);
      row.appendChild(meta);
      panel.appendChild(row);

      var quote = document.createElement('blockquote');
      quote.className = 'lw-store__quote';
      var qb = document.createElement('b');
      qb.textContent = shop.keeper.split(' · ')[0] + '的话';
      quote.appendChild(qb);
      quote.appendChild(document.createTextNode('“' + shop.quote + '”'));
      panel.appendChild(quote);

      openModal();
      playWoodTap();
    }

    /* ---- 巷尾留言板 ---- */
    function loadVoices() {
      try {
        var raw = window.localStorage.getItem(VOICE_KEY);
        if (!raw) return [];
        var arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return [];
        return arr.filter(function (v) { return v && typeof v.text === 'string' && v.text.trim(); });
      } catch (e) { return []; }
    }

    function saveVoices(list) {
      try { window.localStorage.setItem(VOICE_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
    }

    var storedVoices = loadVoices();

    function renderVoices() {
      if (!notesBox) return;
      notesBox.textContent = '';
      var all = storedVoices.concat(PRESET_VOICES).slice(0, 9);
      all.forEach(function (v) {
        var li = document.createElement('li');
        li.className = 'lw__note';
        var p = document.createElement('p');
        p.textContent = v.text;
        var foot = document.createElement('footer');
        foot.textContent = '— ' + (v.name || '路人');
        li.appendChild(p);
        li.appendChild(foot);
        notesBox.appendChild(li);
      });
      if (noteCount) {
        noteCount.textContent = '已钉 ' + (storedVoices.length + PRESET_VOICES.length) + ' 张';
      }
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var text = (input && input.value ? input.value : '').trim();
        if (!text) {
          if (input) input.focus();
          return;
        }
        storedVoices.unshift({ text: text.slice(0, 60), name: '今天的你' });
        if (storedVoices.length > 9) storedVoices.length = 9;
        saveVoices(storedVoices);
        renderVoices();
        if (input) input.value = '';
        if (notesBox) notesBox.scrollTop = 0;
        playPaperRustle();
      });
    }

    $$('.lw__tag').forEach(function (tag) {
      tag.addEventListener('click', function () {
        if (!input) return;
        input.value = tag.getAttribute('data-fill') || '';
        input.focus();
      });
    });

    renderVoices();

    /* ---- 点击分发 ---- */
    if (painting) {
      painting.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('[data-lw-shop],[data-lw-person],[data-lw-cat]') : null;
        if (!t) return;

        var shopKey = t.getAttribute('data-lw-shop');
        if (shopKey) { openStore(shopKey); return; }

        var personKey = t.getAttribute('data-lw-person');
        if (personKey) {
          var person = PEOPLE[personKey];
          if (!person) return;
          var x = parseFloat(t.style.getPropertyValue('--x')) || 50;
          var y = parseFloat(t.style.getPropertyValue('--y')) || 50;
          var h = parseFloat(t.style.getPropertyValue('--h')) || 20;
          bubble._person = person;
          showBubble(x, y - h / 2 - 1, person);
          return;
        }

        if (t.hasAttribute('data-lw-cat')) {
          var cx = parseFloat(t.style.getPropertyValue('--x')) || 23;
          var cy = parseFloat(t.style.getPropertyValue('--y')) || 77;
          var ch = parseFloat(t.style.getPropertyValue('--h')) || 10;
          t.classList.remove('is-pet');
          void t.offsetWidth;
          t.classList.add('is-pet');
          window.setTimeout(function () { t.classList.remove('is-pet'); }, 900);
          if (catPatch) {
            catPatch.classList.remove('is-stretch');
            void catPatch.offsetWidth;
            catPatch.classList.add('is-stretch');
            window.setTimeout(function () { catPatch.classList.remove('is-stretch'); }, 980);
          }
          playCatMeow();
          spark(cx, cy - 3, '喵');
          bubble._person = CAT;
          showBubble(cx, cy - ch / 2 - 1, CAT, true);
        }
      });
    }

    stage.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-lw-board],[data-lw-goto]') : null;
      if (!t) return;
      if (t.hasAttribute('data-lw-board')) { openBoard(); return; }
      var to = t.getAttribute('data-lw-goto');
      if (to === 'tail') {
        var max = maxScroll();
        if (scroll.scrollTo) scroll.scrollTo({ left: max, behavior: 'smooth' });
        else scroll.scrollLeft = max;
      }
    });

    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-lw-close]')) { closeModal(); return; }
      var noteBtn = e.target.closest('[data-note]');
      if (noteBtn) { openNote(Number(noteBtn.getAttribute('data-note'))); return; }
      if (e.target.closest('[data-back]')) { openBoard(); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    /* ---- 放大镜：黄铜镜悬停画卷，细节放大 2 倍 ----
       默认收起；点轨栏右端的「放大镜」铭钮才拿出来（仅桌面指针） ---- */
    var lens = null;
    var lensPhoto = painting && painting.querySelector('.lw__photo');
    var lensZ = 2;
    var lensOn = false;
    var lastPointer = { x: 0, y: 0, in: false };

    function hideLens() {
      if (lens) lens.classList.remove('is-on');
      lastPointer.in = false;
    }

    function buildLens() {
      if (window.matchMedia && (window.matchMedia('(hover: none)').matches ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      if (!lensPhoto) return;
      lens = document.createElement('span');
      lens.className = 'lw__lens';
      lens.setAttribute('aria-hidden', 'true');
      lens.style.backgroundImage = 'url("' + lensPhoto.getAttribute('src') + '")';
      stage.appendChild(lens);
      stage.addEventListener('pointermove', onLensMove, { passive: true });
      stage.addEventListener('pointerleave', hideLens);
    }

    function buildLensBtn() {
      var btn = document.getElementById('lwLensBtn');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var on = btn.classList.toggle('is-on');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        lensOn = on;
        stage.classList.toggle('is-lensing', on);
        if (on) buildLens(); else hideLens();
      });
    }

    function refreshLens(x, y) {
      if (!lens || !lensPhoto || !lensOn) return;
      var ir = lensPhoto.getBoundingClientRect();
      var sr = stage.getBoundingClientRect();
      var px = x - ir.left, py = y - ir.top;
      // 仅在画卷本体上出现，走出画面就收起
      if (px < 0 || px > ir.width || py < 0 || py > ir.height) { hideLens(); return; }
      var d = lens.offsetWidth;
      lens.style.backgroundSize = (ir.width * lensZ) + 'px ' + (ir.height * lensZ) + 'px';
      lens.style.backgroundPosition = (d / 2 - px * lensZ) + 'px ' + (d / 2 - py * lensZ) + 'px';
      lens.style.left = (x - sr.left) + 'px';
      lens.style.top = (y - sr.top) + 'px';
      lens.classList.add('is-on');
    }

    function onLensMove(e) {
      lastPointer.x = e.clientX; lastPointer.y = e.clientY;
      if (!lensOn) return;
      refreshLens(e.clientX, e.clientY);
    }

    /* ---- 初始 ---- */
    buildStops();
    buildMotes();
    buildLensBtn();
    scroll.scrollLeft = 0;
    syncRail();

    var resizeTick = false;
    window.addEventListener('resize', function () {
      if (resizeTick) return;
      resizeTick = true;
      window.requestAnimationFrame(function () {
        resizeTick = false;
        layoutStops();
        syncRail();
      });
    }, { passive: true });
  }

  /* 阳光里的浮尘：长卷上方缓缓升起的小光点 */
  function buildMotes() {
    var stage = $('#lwStage');
    if (!stage) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div');
    box.className = 'lw__motes';
    box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 18; i++) {
      var m = document.createElement('i');
      m.style.setProperty('--x', (4 + Math.random() * 92).toFixed(1) + '%');
      m.style.setProperty('--y', (34 + Math.random() * 62).toFixed(1) + '%');
      m.style.setProperty('--s', (2 + Math.random() * 3.4).toFixed(1) + 'px');
      m.style.setProperty('--dur', (11 + Math.random() * 9).toFixed(1) + 's');
      m.style.setProperty('--delay', (-Math.random() * 18).toFixed(1) + 's');
      box.appendChild(m);
    }
    stage.appendChild(box);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
