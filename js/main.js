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
  var STALLS = [
    { name: '刘婶青菜摊', time: '05:30 — 10:00', price: '2 元 / 把', accent: '#5a7d4f', mark: '鲜', badge: '今晨现摘',
      quote: '“今早的青菜还带着露水，没打药。看你一个人住，拿两根小葱回去，晚上煮面搁里头。”',
      desc: '天不亮就去城郊拉菜，三轮车在青石板上颠得叮当响。摊子不大，青菜、小葱、水萝卜码得齐齐整整，老主顾来了不用开口，她就知道你要哪一把。' },
    { name: '老陈水产', time: '05:00 — 09:30', price: '时价', accent: '#3f6f8a', mark: '海', badge: '刚上岸',
      quote: '“秤杆子挑了一辈子，挑的是良心。多给你的那二两不算什么，是街坊邻里的交情。”',
      desc: '泡沫箱里养着凌晨刚到的活鱼，增氧泵咕嘟咕嘟响了一早上。老陈不爱多说话，杀鱼、去鳞、装袋，手上利落，秤杆子也从不打马虎眼。' },
    { name: '张记早点铺', time: '05:30 — 09:00', price: '8 元 / 笼', accent: '#c88a2e', mark: '早', badge: '现蒸现卖',
      quote: '“刚下夜班吧？笼屉最底下那笼给你留着呢。趁热吃，吃饱了回去睡个好觉。”',
      desc: '一口大蒸笼从四点半烧到九点，白汽把半条街都熏暖了。张记只卖三样：包子、花卷、豆浆，街坊吃了二十年也没吃腻。' },
    { name: '王姐咸鱼档', time: '06:00 — 11:00', price: '15 元 / 斤', accent: '#4f7d78', mark: '咸', badge: '老手艺',
      quote: '“腌鱼跟过日子一样，盐多了苦，盐少了坏。半辈子就学着把这一把盐，撒得刚刚好。”',
      desc: '屋檐下挂着一排风干的咸鱼，咸香混着巷子里的潮气。王姐守着这口老坛子，谁家想腌个菜、配碗粥，来她这里准能找着对味的那一条。' },
    { name: '西南调味铺', time: '06:30 — 12:00', price: '按两称', accent: '#c8402f', mark: '辣', badge: '现磨现卖',
      quote: '“辣子不骗人，心里有火就多放一勺。辣得掉眼泪也没人笑你，擦擦汗，明天还得接着过。”',
      desc: '石臼从早响到晚，辣椒、花椒、八角按老方子配。铺子门口常排着队，有人买一勺辣子，也有人只是来闻一闻这口霸道的香。' },
    { name: '李叔牛肉面', time: '06:00 — 13:00', price: '12 元 / 碗', accent: '#a4552a', mark: '面', badge: '熬足六小时',
      quote: '“面要趁热吃，人要是累了就多坐会儿。汤不够言语一声，叔给你续，不收钱。”',
      desc: '牛骨汤在灶上熬了六个钟头，汤色清亮，面上卧着几片厚牛肉。李叔记得每个熟客的口味，多辣、少葱、要不要香菜，从不用问。' },
    { name: '赵家山货', time: '07:00 — 12:00', price: '5 元 / 袋', accent: '#7a7d3f', mark: '山', badge: '自家后山',
      quote: '“后山的菜长得不好看，有虫眼，可没打过药。日子也一样，不体面不要紧，踏实就行。”',
      desc: '后山采来的笋干、菌子、野核桃，用粗布袋一袋袋码在门口。品相不算好看，可赵家从不掺假，老街人都知道。' },
    { name: '豆腐坊', time: '04:30 — 08:30', price: '3 元 / 块', accent: '#a8905f', mark: '豆', badge: '天不亮就起',
      quote: '“豆腐嫩，碰不得，得轻拿轻放。日子也是，急不得，一急就碎了。”',
      desc: '四点半磨豆子，五点出第一板豆腐。石磨慢，豆浆香，豆腐嫩得用刀背托着走。来晚了，就只剩一勺豆腐脑。' }
  ];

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

  var VENDORS = [
    { name: '刘婶', trade: '卖菜 · 二十三年', cry: '青菜露水鲜，两元一把！',
      quote: '“这条街上的孩子，我看着长大的没有一百也有八十个了。”',
      story: '墙上的收款码换了好几茬，抽屉里却总备着一沓五毛、一块。遇到耳背不会扫码的老人，她还是掀开铁皮盒找零；遇到忘带手机的学生，摆摆手：“下次路过再给。”',
      avatar: { bg: '#e4eddf', skin: '#f2c9a0', hair: '#2f2119', shirt: '#5a7d4f', style: 'scarf', hat: '#c8402f' } },
    { name: '老周', trade: '修鞋 · 四十年', cry: '修鞋补锅，配钥匙——',
      quote: '“鞋底磨穿了还能补，人心散了就难喽。”',
      story: '儿女在 CBD 上班，接他去住过半个月，他又偷偷跑回来。“我走了，这半条街谁给老太太配钥匙、给小孩改校服裤脚？被人需要着，这把老骨头才不算生锈。”',
      avatar: { bg: '#efe6d6', skin: '#e9bd94', hair: '#4a3a2c', shirt: '#6b5442', style: 'cap', hat: '#5b4a3a', hat2: '#443528', glasses: true, beard: 'stubble' } },
    { name: '李叔', trade: '牛肉面 · 十八年', cry: '牛肉面，热乎的！',
      quote: '“谁来吃面我都认得，不用问，多放辣少放葱我记着呢。”',
      story: '外面铺子涨了三轮价，他的豆浆还是两块。“都是看着长大的孩子，和端着搪瓷缸的老人。涨一块钱发不了财，倒会断了街坊几十年的念想。”',
      avatar: { bg: '#f4e7d2', skin: '#e8b98c', hair: '#33241b', shirt: '#efe6d6', style: 'chef', beard: 'mustache' } },
    { name: '王姐', trade: '咸鱼铺 · 十五年', cry: '老咸鱼，腌得正香！',
      quote: '“腌了半辈子鱼，手上有味儿，可我闻着踏实。”',
      story: '咸鱼铺的账本里还夹着泛黄的粮票。有人劝她改卖网红零食，她摇头：“老味道不多了，总得有人替这条街守着。”',
      avatar: { bg: '#e2eeea', skin: '#f1c49c', hair: '#3a2a20', shirt: '#4f7d78', style: 'bun', earrings: true } },
    { name: '老陈', trade: '水产 · 三十年', cry: '刚上岸的活鱼！',
      quote: '“天不亮就出门，风里雨里，图的就是个实在。”',
      story: '凌晨四点去码头，回来时裤脚还是湿的。收款码贴在泡沫箱上，旁边压着一杆用了三十年的秤。“秤可以旧，心不能偏。”',
      avatar: { bg: '#e3ebf1', skin: '#d9a877', hair: '#4a3a2c', shirt: '#3f6f8a', style: 'bucket', hat: '#6b5e49', hat2: '#7d6e55', beard: 'full' } },
    { name: '张奶奶', trade: '针线 · 半辈子', cry: '改裤脚，补衣服——',
      quote: '“孩子们的衣服破了别急着扔，拿来我给你缝，还能穿。”',
      story: '缝纫机踩了半辈子，改裤脚只收三块。年轻人要把破洞牛仔裤扔了，她拦住：“东西旧了不丢人，缝一缝，还能陪你走一段。”',
      avatar: { bg: '#eee7f0', skin: '#ecc3a2', hair: '#b9b0a5', shirt: '#7d6a8a', style: 'graybun', glasses: true } }
  ];

  var FLAVORS = [
    { emoji: '🥟', name: '鲜肉小笼', taste: '鲜 · 咸', lifeTitle: '鲜 · 破晓的孤勇', tone: ['#e9b46a', '#a34a2c'], img: 'assets/images/flavor-1.jpg',
      tag: '清晨限定', desc: '皮薄馅大，咬开一口汤。张记的老规矩：出笼三分钟必须端上桌。',
      life: '咬开薄皮涌出的第一口滚烫肉汤，是凌晨五点早起讨生活的人，在寒风里给自己发的头彩。只要胃里是暖的，日子就还有盼头。' },
    { emoji: '🍜', name: '红烧牛肉面', taste: '香 · 辣', lifeTitle: '咸 · 异乡的落脚处', tone: ['#d98b3a', '#7a2f18'], img: 'assets/images/flavor-2.jpg',
      tag: '三十七年老汤', desc: '牛骨大火烧开转小火，六个钟头的耐心，换来一碗清亮见底的汤。',
      life: '一勺熬了六小时的老卤，接住了无数拖着行李箱初来乍到的年轻人。咸味最重，是因为里面融进了奔波的汗水，也稳住了漂泊的心。' },
    { emoji: '🌶️', name: '现磨辣椒面', taste: '辛 · 烈', lifeTitle: '辣 · 成年人的掩护', tone: ['#e94b2b', '#8c1c10'], img: 'assets/images/flavor-3.jpg',
      tag: '香得很霸道', desc: '西南调味铺的石臼从早响到晚，隔了夜的香气就跑掉了。',
      life: '热油浇下“刺啦”炸开的辛香，给所有不便言说的委屈找好了借口。哪怕吃得眼眶通红、泪流满面，也可以体面地笑着说一句：“老板，你家今天的辣子真够劲。”' },
    { emoji: '🍢', name: '炭火烤串', taste: '焦 · 香', lifeTitle: '焦 · 白昼与黑夜的和解', tone: ['#b5651d', '#3a1a0a'], img: 'assets/images/flavor-4.jpg',
      tag: '深夜的安慰', desc: '铁签翻飞，刷一层酱撒一把孜然，烟一起，一天就卸下了。',
      life: '油脂滴在果木炭上腾起的青烟，把白天的工牌、西装和拘谨一寸寸烤化。到了炭火前，众生平等。' },
    { emoji: '🍡', name: '手工糯米糍', taste: '甜 · 软', lifeTitle: '甜 · 岁月留的一点偏爱', tone: ['#f0d29b', '#c99a53'], img: 'assets/images/flavor-5.jpg',
      tag: '老街的甜', desc: '蒸熟的糯米捶打上千次，裹上黄豆粉，甜得不腻人。',
      life: '滚满黄豆粉与白糖的软糯，是阿婆留给放学忘带钥匙小孩的零嘴，也是生活苦涩底色上最温柔的缓冲。' },
    { emoji: '🥣', name: '石磨豆腐脑', taste: '嫩 · 滑', lifeTitle: '淡 · 甜咸皆宜的包容', tone: ['#efe6cf', '#b8a06a'], img: 'assets/images/flavor-6.jpg',
      tag: '咸党甜党都爱', desc: '一勺下去颤巍巍的，白的像云。加葱花还是加糖，看你是哪一派。',
      life: '加糖是少年的欢喜，淋卤是半生的笃定。一条街能活近四百年，靠的从来不是整齐划一，而是容得下南来北往的口味，装得下快慢不一的人生。' },
    { emoji: '🫖', name: '盖碗茶', taste: '醇 · 回甘', lifeTitle: '苦回甘 · 慢下来的半生', tone: ['#c79a4e', '#6b4a1e'], img: 'assets/images/flavor-7.jpg',
      tag: '檐下午后', desc: '三块钱坐一下午，茶续了又续，闲话也说了又一段。',
      life: '初入口是微苦，咽下去舌根却泛起清甜。就像檐下晒太阳的老人，年轻时趟过风浪，如今把几十年的悲喜都泡成了茶汤里的从容。' },
    { emoji: '🍢', name: '深夜关东煮', taste: '鲜 · 暖', lifeTitle: '暖 · 末班车后的收容所', tone: ['#d98a4a', '#8a3b1c'], img: 'assets/images/flavor-8.jpg',
      tag: '冬天的守候', desc: '一口大锅咕嘟着，萝卜、豆腐、鱼丸，越煮越入味。',
      life: '烧烤摊散场后，只有巷尾的小推车还亮着灯。深夜两点独归的人捧着热汤喝下一口，寒夜就往后退了一步。' }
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
  var SECTION_SCENTS = [
    { target: '#intro', label: '老街的味道', scents: [
      { name: '豆香', weight: 0.40, color: '#bfa578', note: '温润，是石磨转开的第一缕' },
      { name: '青菜露水味', weight: 0.25, color: '#8fa98a', note: '清冽，从巷口的菜筐飘来' },
      { name: '炭烤香气', weight: 0.20, color: '#b9794a', note: '很淡，夜里的火已经先亮了' }
    ] },
    { target: '#morning', label: '晨市的味道', scents: SCENTS[1] },
    { target: '#vendors', label: '午后的味道', scents: SCENTS[4] },
    { target: '#flavors', label: '午时的味道', scents: SCENTS[3] },
    { target: '#night', label: '深夜的味道', scents: SCENTS[7] }
  ];
  var SECTION_SCENT_INDEX = {};
  SECTION_SCENTS.forEach(function (cfg, k) { SECTION_SCENT_INDEX[cfg.target.slice(1)] = k; });

  // The scale weighs human warmth, not the strength of a smell.
  var HUMAN_READINGS = {
    hero: { weight: 0.66, note: '天还没亮，生计先醒了。这是城市醒来前，最轻也最重的一口热气。' },
    intro: { weight: 0.68, note: '一条老街贴着地面生长，替这座奔跑的城市，接住每一个想慢下来的人。' },
    morning: { weight: 0.75, note: '露水与面香混在一起，是整座城市苏醒时最踏实的份量。' },
    timeline: { weight: 0.82, note: '从卯时到亥时，指针走得不快，却把一天里的盼头都称了进去。' },
    vendors: { weight: 0.95, note: '指针快压到底了——因为这里装满了半辈子的老茧、汗水和街坊间不设防的信任。' },
    flavors: { weight: 0.88, note: '酸甜苦辣都熬进了汤里。一口下去，尝到的是别人不肯说出口的日子。' },
    night: { weight: 0.98, note: '炭火气里掺着成年人的叹息与欢笑，自然比白天的空气更重一些。' },
    data: { weight: 0.92, note: '数字是冷的，可每一个数字背后，都站着一个把日子过热的人。' },
    outro: { weight: 1.00, note: '满格。只要还有人惦记这一口热气，这条街就永远不会消失。' }
  };

  var REGION_READINGS = {
    ledger: { weight: 0.97, name: '旧物与新手艺', color: '#b9794a',
      note: '旧物没有退场，只是换了个样子继续被人需要。搪瓷缸、竹算盘和老面肥，都还在替奔波的人留一口热乎气。' },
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

  /* ---------------------------------------------------------
     4. 长街 · one continuous street, built in CSS 3D
  --------------------------------------------------------- */
  var STREET_PATH = 'assets/street/photos/';

  var STALL_IMG = [
    'assets/images/time-2.jpg',
    'assets/street/photos/st-market-vendors.jpg',
    'assets/images/flavor-1.jpg',
    'assets/images/time-3.jpg',
    'assets/images/flavor-3.jpg',
    'assets/images/flavor-2.jpg',
    'assets/street/photos/st-alley.jpg',
    'assets/images/intro-1.jpg'
  ];
  var STALL_POS = ['center 55%', '12% 60%', 'center 35%', 'center 60%', 'center 42%', 'center 30%', '50% 80%', 'center 55%'];

  var STALL_FLAVOR = [6, 7, 0, 3, 2, 1, 4, 5];

  var FOOD_SHOPS = [
    { name: '小笼汤包', flavor: 0, tone: 1,
      quote: '“皮薄馅大，汤要烫嘴才算数。你一笼我一笼，日子就热乎起来了。”',
      desc: '蒸汽从竹笼缝里挤出来，一掀盖，白胖的汤包卧在松针上。店里只有四张桌，来晚了就得端着碟子在门口吃。' },
    { name: '老汤面馆', flavor: 1, tone: 3,
      quote: '“汤是昨晚就开始熬的。人要是累了，就多坐一会儿。”',
      desc: '门脸不大，灶台却占了半间屋。牛骨汤在锅里翻着小泡，案板上的面条码得整整齐齐，一碗下肚，寒气就退了。' },
    { name: '辛香调料行', flavor: 2, tone: 0,
      quote: '“辣子不骗人，心里有火就多放一勺。”',
      desc: '麻袋敞着口，红辣椒堆成小山。石臼一响，半条街都打喷嚏。老板说，调料行做的就是良心买卖，掺不得假。' },
    { name: '炭火小院', flavor: 3, tone: 4,
      quote: '“火一起，白天的事就先放一放。”',
      desc: '傍晚才支起的炭炉，几张小桌摆到巷子深处。肉串在火上滋滋冒油，路过的人闻着味儿，脚就挪不动了。' },
    { name: '糯米甜担', flavor: 4, tone: 1,
      quote: '“小孩忘带钥匙，就先来我这儿吃一口甜的。”',
      desc: '蒸熟的糯米在石臼里捶得发亮，裹上黄豆粉和白糖，软糯得粘牙。阿婆的担子不大，却是放学路上最甜的一段。' },
    { name: '石磨豆花', flavor: 5, tone: 2,
      quote: '“甜的咸的都好，日子哪有那么多讲究。”',
      desc: '石磨慢悠悠地转，豆香从门缝里飘出来。一勺豆花颤颤巍巍，淋上卤子或撒把白糖，各有各的踏实。' },
    { name: '老茶馆', flavor: 6, tone: 1,
      quote: '“茶续了又续，话也就说不完了。”',
      desc: '几张竹椅，一壶盖碗茶，三块钱能坐一下午。茶客们不聊大事，只说谁家孩子回来了、哪条巷子又修了路。' },
    { name: '巷尾煮物', flavor: 7, tone: 4,
      quote: '“夜里冷，喝口热的再走。”',
      desc: '巷子最深处的一口大锅，萝卜、豆腐、鱼丸在汤里咕嘟着。凌晨两点，摊主还给末班车回来的人留着一盏灯。' }
  ];

  function laneThumb(src) {
    return 'assets/images/lane/' + src.split('/').pop();
  }

  var LANE_SHOP_PHOTOS = {
    grocery: { src: 'assets/images/lane/shops/shop-grocery.jpg', pos: 'center 58%' },
    wood: { src: 'assets/images/lane/shops/shop-wood.jpg', pos: 'center 62%' },
    warm: { src: 'assets/images/lane/shops/shop-warm.jpg', pos: 'center 50%' },
    olddoor: { src: 'assets/images/lane/shops/shop-olddoor.jpg', pos: 'center 46%' },
    hotpot: { src: 'assets/images/lane/shops/shop-hotpot.jpg', pos: 'center 42%' },
    lantern: { src: 'assets/images/lane/shops/shop-lantern.jpg', pos: 'center 56%' },
    moongate: { src: 'assets/images/lane/shops/shop-moongate.jpg', pos: 'center 52%' },
    white: { src: 'assets/images/lane/shops/shop-white.jpg', pos: 'center 48%' },
    stonegate: { src: 'assets/images/lane/shops/shop-stonegate.jpg', pos: 'center 58%' }
  };
  var STALL_SHOP_PHOTO = ['grocery', 'wood', 'warm', 'olddoor', 'hotpot', 'lantern', 'wood', 'moongate'];
  var FOOD_SHOP_PHOTO = ['warm', 'lantern', 'hotpot', 'olddoor', 'moongate', 'wood', 'stonegate', 'olddoor'];

  var LANE_SHOPS = [];
  STALLS.forEach(function (s, i) {
    LANE_SHOPS.push({
      id: 'stall-' + i, kind: 'stall', name: s.name, mark: s.mark,
      meta: s.time + ' · ' + s.price, sub: s.badge, accent: s.accent,
      img: laneThumb(STALL_IMG[i]), pos: STALL_POS[i], quote: s.quote, desc: s.desc,
      flavor: STALL_FLAVOR[i], tone: i % 5
    });
  });
  FOOD_SHOPS.forEach(function (s, i) {
    var f = FLAVORS[s.flavor];
    LANE_SHOPS.push({
      id: 'food-' + i, kind: 'food', name: s.name, mark: f.emoji,
      meta: f.taste + ' · ' + f.tag, sub: f.tag, accent: f.tone[1],
      img: laneThumb(f.img), pos: 'center', quote: s.quote, desc: s.desc,
      flavor: s.flavor, tone: s.tone
    });
  });

  LANE_SHOPS.forEach(function (shop, i) {
    var key = i < STALLS.length ? STALL_SHOP_PHOTO[i] : FOOD_SHOP_PHOTO[i - STALLS.length];
    var photo = LANE_SHOP_PHOTOS[key];
    if (!photo) return;
    shop.img = photo.src;
    shop.pos = photo.pos;
  });

  var LANE_SHIRTS = ['#7b3a2c', '#3d5a63', '#6b6b3a', '#8a6a3a', '#5a4a63', '#4a6a5a', '#9a5a3a', '#3a4a63', '#8a3a30', '#5d5142'];
  var LANE_PANTS = ['#2f2a24', '#3a3630', '#4a3a2c', '#2c3038'];
  var LANE_SKINS = ['#e8b98c', '#d9a877', '#f1c49c', '#c99566'];
  var LANE_HAIRS = ['#2f2119', '#3a2a20', '#4a3a2c', '#1f1712'];

  function laneCfg(W, H) {
    if (W <= 640) {
      var mh = H * .42;
      return {
        wallX: W * .46, shopH: mh, shopW: W * .5, groundY: H * .35,
        spacing: H * .7, persp: H * .82, start: H * .55, ry: 2.5,
        people: 8, stalls: 4, trees: 0, strands: 3, maples: 10, personH: H * .075
      };
    }
    if (W <= 1100) {
      var th = H * .46;
      return {
        wallX: W * .36, shopH: th, shopW: th * .9, groundY: H * .38,
        spacing: H * .75, persp: H * .9, start: H * .55, ry: 3,
        people: 12, stalls: 7, trees: 0, strands: 4, maples: 14, personH: H * .11
      };
    }
    var sh = Math.min(H * .5, W * .34);
    return {
      wallX: Math.min(W * .34, H * .6), shopH: sh, shopW: sh * .92,
      groundY: H * .4, spacing: H * .78, persp: H * .94, start: H * .6, ry: 3.5,
      people: 14, stalls: 8, trees: 0, strands: 4, maples: 18, personH: H * .135
    };
  }

  function laneShopHTML(shop, idx, side, z, cfg) {
    var x = (side === 'l' ? -1 : 1) * cfg.wallX;
    var ry = (side === 'l' ? 1 : -1) * cfg.ry;
    var y = cfg.groundY - cfg.shopH / 2;
    return '<button class="lane-obj lane-shop" type="button" data-shop="' + idx + '" data-tone="' + shop.tone + '" data-z="' + z.toFixed(1) + '" ' +
        'aria-label="' + shop.name + '，' + shop.meta + '。点击进店看看" ' +
        'style="--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--z:' + z.toFixed(1) + 'px;--w:' + cfg.shopW.toFixed(1) + 'px;--h:' + cfg.shopH.toFixed(1) + 'px;--ry:' + ry + 'deg">' +
        '<span class="lane-shop__body">' +
          '<span class="lane-shop__roof" aria-hidden="true"></span>' +
          '<span class="lane-shop__upper" aria-hidden="true"></span>' +
          '<span class="lane-shop__sign"><b>' + shop.name + '</b><i>' + shop.mark + ' · ' + shop.sub + '</i></span>' +
          '<span class="lane-shop__lantern" aria-hidden="true"></span>' +
          '<span class="lane-shop__awning" aria-hidden="true"></span>' +
          '<span class="lane-shop__front"><img src="' + shop.img + '" alt="" loading="lazy" decoding="async" style="object-position:' + shop.pos + '" /></span>' +
          '<span class="lane-shop__door" aria-hidden="true"></span>' +
          '<span class="lane-shop__step" aria-hidden="true"></span>' +
          '<span class="lane-shop__tag" aria-hidden="true">进店看看 →</span>' +
        '</span>' +
      '</button>';
  }

  function lanePersonSVG(o) {
    var hat = '';
    if (o.hat === 'cap') {
      hat = '<path d="M19 27c1-9 6-14 13-14s12 5 13 14Z" fill="' + o.hatColor + '"/>' +
        '<path d="M16 27h32v4c-7 3-25 3-32 0Z" fill="' + o.hatColor2 + '"/>';
    } else if (o.hat === 'straw') {
      hat = '<path d="M7 28 32 7l25 21c-8 4-42 4-50 0Z" fill="#d9b06a"/>' +
        '<path d="M32 7v21" stroke="#b78a4a" stroke-width="2" opacity=".65"/>';
    } else if (o.hat === 'chef') {
      hat = '<path d="M19 26c-4 0-6-3-6-6s3-6 6-5c1-4 4-7 8-7s7 3 8 7c3-1 6 2 6 5s-3 6-6 6Z" fill="#fff8ea"/>' +
        '<rect x="21" y="24" width="20" height="4" rx="1.5" fill="#efe0c6"/>';
    } else if (o.hat === 'scarf') {
      hat = '<path d="M18 32c0-11 6-18 14-18s14 7 14 18c-3-6-8-9-14-9s-11 3-14 9Z" fill="' + o.hatColor + '"/>' +
        '<path d="M45 30l9 7-4 8-8-8Z" fill="' + o.hatColor + '"/>';
    } else if (o.hat === 'bun') {
      hat = '<circle cx="32" cy="13" r="7" fill="' + o.hair + '"/>' +
        '<path d="M20 30c0-9 5-15 12-15s12 6 12 15c-3-5-7-7-12-7s-9 2-12 7Z" fill="' + o.hair + '"/>';
    } else if (o.hat === 'graybun') {
      hat = '<circle cx="32" cy="12" r="7.5" fill="#cfc6b8"/>' +
        '<path d="M20 30c0-9 5-15 12-15s12 6 12 15c-3-5-7-7-12-7s-9 2-12 7Z" fill="#cfc6b8"/>';
    } else {
      hat = '<path d="M20 30c0-9 5-15 12-15s12 6 12 15c-3-5-7-7-12-7s-9 2-12 7Z" fill="' + o.hair + '"/>';
    }

    var face = '<circle cx="28.5" cy="35" r="1.15" fill="#2b1a12"/><circle cx="35.5" cy="35" r="1.15" fill="#2b1a12"/>' +
      '<path d="M29.5 40.5q2.5 1.8 5 0" fill="none" stroke="#8a4a3a" stroke-width="1.1" stroke-linecap="round"/>';
    if (o.glasses) {
      face += '<g fill="none" stroke="#3a2a20" stroke-width="1.1"><circle cx="28.5" cy="35" r="4"/><circle cx="35.5" cy="35" r="4"/><path d="M32.5 35h-1"/></g>';
    }
    if (o.earring) {
      face += '<circle cx="21" cy="38" r="1.4" fill="#d9a441"/><circle cx="43" cy="38" r="1.4" fill="#d9a441"/>';
    }

    var apron = o.apron
      ? '<path d="M24 57h16v37H24Z" fill="#efe6d6" opacity=".9"/><path d="M27 57l5 7 5-7" fill="none" stroke="#b9a888" stroke-width="1.2"/>'
      : '';
    var basket = o.basket
      ? '<ellipse cx="49" cy="76" rx="8.5" ry="4" fill="#8a5a34" opacity=".95"/>' +
        '<path d="M40.8 76c0-7.5 3.5-11 8.2-11s8.2 3.5 8.2 11" fill="none" stroke="#6b432a" stroke-width="2.4"/>' +
        '<circle cx="46" cy="73" r="2" fill="#c8402f"/><circle cx="52" cy="72" r="1.7" fill="#7a8a4a"/>'
      : '';

    return '<svg viewBox="0 0 64 128" aria-hidden="true">' +
      '<rect x="23" y="88" width="8" height="34" rx="3.5" fill="' + o.pants + '"/>' +
      '<rect x="33" y="88" width="8" height="34" rx="3.5" fill="' + o.pants + '"/>' +
      '<path d="M21 118h11v6H20c-2 0-2-3 1-6Z" fill="#241a13"/>' +
      '<path d="M32 118h11v6H31c-2 0-2-3 1-6Z" fill="#241a13"/>' +
      '<path d="M23 44c-5 2-8 8-9 15l-2 35h40l-2-35c-1-7-4-13-9-15Z" fill="' + o.shirt + '"/>' +
      '<path d="M32 44h7c5 2 8 8 9 15l2 35H32Z" fill="#000" opacity=".13"/>' +
      apron +
      '<path d="M22 48c-4 7-6 16-6 27" fill="none" stroke="' + o.shirt + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M42 48c4 7 6 16 6 27" fill="none" stroke="' + o.shirt + '" stroke-width="7" stroke-linecap="round"/>' +
      basket +
      '<circle cx="16" cy="77" r="3.2" fill="' + o.skin + '"/><circle cx="48" cy="77" r="3.2" fill="' + o.skin + '"/>' +
      '<rect x="28" y="42" width="8" height="8" rx="3" fill="' + o.skin + '"/>' +
      '<circle cx="21.5" cy="34" r="2.6" fill="' + o.skin + '"/><circle cx="42.5" cy="34" r="2.6" fill="' + o.skin + '"/>' +
      '<circle cx="32" cy="34" r="11" fill="' + o.skin + '"/>' +
      hat + face +
      '</svg>';
  }

  function lanePersonHTML(o, box, cfg) {
    var w = box.h * .5;
    var y = cfg.groundY - box.h / 2;
    return '<div class="lane-obj lane-person" aria-hidden="true" data-z="' + box.z.toFixed(1) + '" ' +
        'style="--x:' + box.x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--z:' + box.z.toFixed(1) + 'px;--w:' + w.toFixed(1) + 'px;--h:' + box.h.toFixed(1) + 'px;--delay:' + box.delay + '">' +
        '<span class="lane-person__body">' + lanePersonSVG(o) + '</span>' +
        '<span class="lane-person__shadow"></span>' +
        (o.umbrella ? '<span class="lane-person__umbrella"></span>' : '') +
      '</div>';
  }

  function laneVendorHTML(v, vi, x, z, cfg) {
    var a = v.avatar || {};
    var style = a.style;
    var o = {
      shirt: a.shirt || '#7b3a2c', pants: '#3a332b',
      skin: a.skin || '#e8b98c', hair: a.hair || '#3a2a20',
      hat: style === 'cap' ? 'cap' : style === 'chef' ? 'chef' : style === 'bucket' ? 'straw' : style === 'scarf' ? 'scarf' : style === 'graybun' ? 'graybun' : 'bun',
      hatColor: a.hat || '#5b4a3a', hatColor2: a.hat2 || '#443528',
      apron: style === 'scarf' || style === 'chef',
      glasses: !!a.glasses,
      earring: !!a.earrings,
      basket: vi % 2 === 0
    };
    var h = cfg.personH * 1.16;
    var w = h * .5;
    var y = cfg.groundY - h / 2;
    return '<button class="lane-obj lane-person lane-person--vendor" type="button" data-vendor="' + vi + '" data-z="' + z.toFixed(1) + '" ' +
        'aria-label="' + v.name + '，' + v.trade + '。点击听他的故事" ' +
        'style="--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--z:' + z.toFixed(1) + 'px;--w:' + w.toFixed(1) + 'px;--h:' + h.toFixed(1) + 'px;--delay:' + (vi * .3).toFixed(1) + 's">' +
        '<span class="lane-person__body">' + lanePersonSVG(o) + '</span>' +
        '<span class="lane-person__shadow" aria-hidden="true"></span>' +
        '<span class="lane-person__name" aria-hidden="true">' + v.name + ' · ' + v.trade.split(' · ')[0] + '</span>' +
      '</button>';
  }

  function laneStallHTML(side, z, cfg, k) {
    var h = cfg.shopH * .52;
    var w = h * .72;
    var x = (side === 'l' ? -1 : 1) * cfg.wallX * .82;
    var y = cfg.groundY - h / 2;
    return '<div class="lane-obj lane-stall" aria-hidden="true" data-z="' + z.toFixed(1) + '" ' +
        'style="--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--z:' + z.toFixed(1) + 'px;--w:' + w.toFixed(1) + 'px;--h:' + h.toFixed(1) + 'px">' +
        '<span class="lane-stall__umbrella"></span>' +
        '<span class="lane-stall__pole"></span>' +
        '<span class="lane-stall__table"></span>' +
        '<span class="lane-stall__steam" style="animation-delay:' + ((k % 4) * .5).toFixed(1) + 's"></span>' +
      '</div>';
  }

  function laneTreeHTML(side, z, cfg, k) {
    var h = cfg.shopH * (.92 + (k % 3) * .06);
    var w = h * .64;
    var x = (side === 'l' ? -1 : 1) * cfg.wallX * 1.1;
    var y = cfg.groundY - h / 2;
    var leafPalette = [
      ['#cf7a3e', '#a84624', '#792c16'],
      ['#c66a37', '#9c3b1f', '#6f2513'],
      ['#d99049', '#b25428', '#822d17']
    ];
    var rnd = mulberry32(4200 + k * 131 + (side === 'l' ? 7 : 0));
    var leaves = '';
    for (var i = 0; i < 16; i++) {
      var ang = rnd() * Math.PI * 2;
      var rad = .3 + rnd() * .7;
      var lx = 50 + Math.cos(ang) * rad * 38;
      var ly = 36 + Math.sin(ang) * rad * 27;
      var lw = 15 + rnd() * 19;
      var lh = 12 + rnd() * 15;
      var pal = leafPalette[i % 3];
      leaves += '<i style="left:' + (lx - lw / 2).toFixed(1) + '%;top:' + (ly - lh / 2).toFixed(1) + '%;width:' + lw.toFixed(1) + '%;height:' + lh.toFixed(1) + '%;' +
        '--leaf-1:' + pal[0] + ';--leaf-2:' + pal[1] + ';--leaf-3:' + pal[2] + '"></i>';
    }
    return '<div class="lane-obj lane-tree" aria-hidden="true" data-z="' + z.toFixed(1) + '" ' +
        'style="--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--z:' + z.toFixed(1) + 'px;--w:' + w.toFixed(1) + 'px;--h:' + h.toFixed(1) + 'px">' +
        '<span class="lane-tree__trunk"></span>' +
        '<span class="lane-tree__canopy">' + leaves + '</span>' +
      '</div>';
  }

  function laneMapleHTML(side, z, cfg, k) {
    var h = cfg.shopH * (1.34 + (k % 3) * .14);
    var w = h * .7;
    var x = (side === 'l' ? -1 : 1) * cfg.wallX * (1.32 + (k % 3) * .16);
    var y = cfg.groundY - h * .5;
    var tex = ['maple-canopy', 'maple-canopy-2', 'maple-canopy-3'][k % 3];
    var flip = (k % 4 > 1) ? -1 : 1;
    return '<div class="lane-obj lane-maple" aria-hidden="true" data-z="' + z.toFixed(1) + '" ' +
        'style="--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--z:' + z.toFixed(1) + 'px;--w:' + w.toFixed(1) + 'px;--h:' + h.toFixed(1) + 'px;--mh:' + ((k % 4) * 6 - 9) + 'deg;--mr:' + (((k % 3) - 1) * 2.6).toFixed(1) + 'deg;--mx:' + flip + ';--mtex:url(../assets/images/lane/maples/' + tex + '.png)">' +
        '<span class="lane-maple__trunk"></span>' +
        '<span class="lane-maple__canopy"></span>' +
      '</div>';
  }

  function laneStrandHTML(z, cfg) {
    var w = cfg.wallX * 1.9;
    var h = cfg.shopH * .24;
    var y = cfg.groundY - cfg.shopH - h * .4;
    var sag = [.03, .1, .15, .17, .15, .1, .03];
    var glns = '';
    for (var i = 0; i < 7; i++) {
      glns += '<i class="lane-gln" style="--gy:' + (sag[i] * h).toFixed(1) + 'px;--delay:' + (i * .18).toFixed(2) + 's"></i>';
    }
    return '<div class="lane-obj lane-strand" aria-hidden="true" data-z="' + z.toFixed(1) + '" ' +
        'style="--x:0px;--y:' + y.toFixed(1) + 'px;--z:' + z.toFixed(1) + 'px;--w:' + w.toFixed(1) + 'px;--h:' + h.toFixed(1) + 'px">' +
        '<span class="lane-strand__wire"><svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 2Q50 24 100 2" fill="none" stroke="rgba(58,34,18,.55)" stroke-width=".7"/></svg></span>' +
        '<span class="lane-strand__lanterns">' + glns + '</span>' +
      '</div>';
  }

  /* legacy 3D builder kept for reference; the page now uses the flat scene below */
  function initLaneLegacy() {
    var lane = $('#street');
    var stage = $('#laneStage');
    var world = $('#laneWorld');
    if (!lane || !stage || !world) return;

    var caps = $$('.lane__cap', lane);
    var endBox = $('#laneEnd');
    var intro = $('.lane__intro', lane);
    var veil = $('.lane__veil', lane);
    var fill = $('#laneHudFill');
    var count = $('#laneHudCount');
    var hint = $('#laneHint');
    var cfg = null;
    var travel = 0;
    var shopEls = [];
    var raf = 0;
    var lastCam = -999;
    var lastPass = -999;
    var lastN = -1;
    var lastFill = -1;
    var scrollable = 1;
    var laneTop = 0;

    function markPassed(cam) {
      for (var i = 0; i < shopEls.length; i++) {
        var el = shopEls[i];
        var z = Number(el.getAttribute('data-z')) + cam;
        var passed = z > cfg.persp * .52;
        if (el.classList.contains('is-passed') !== passed) el.classList.toggle('is-passed', passed);
      }
    }

    function update() {
      var p = (window.pageYOffset - laneTop) / scrollable;
      p = p < 0 ? 0 : p > 1 ? 1 : p;
      var cam = p * travel;
      if (Math.abs(cam - lastCam) < .5) return;
      lastCam = cam;

      world.style.transform = 'translate3d(0,0,' + cam.toFixed(1) + 'px)';

      var ps = p.toFixed(3);
      if (intro) intro.style.setProperty('--p', ps);
      if (endBox) endBox.style.setProperty('--p', ps);
      if (veil) veil.style.setProperty('--p', ps);
      if (hint) hint.style.setProperty('--p', ps);

      if (Math.abs(cam - lastPass) > 12) { markPassed(cam); lastPass = cam; }

      var fw = Math.round(p * 1000) / 10;
      if (fill && fw !== lastFill) { fill.style.transform = 'scaleX(' + (p).toFixed(4) + ')'; lastFill = fw; }
      if (count) {
        var n = Math.max(1, Math.min(LANE_SHOPS.length, 1 + Math.floor(p * LANE_SHOPS.length)));
        if (n !== lastN) {
          count.textContent = (n < 10 ? '0' + n : n) + ' / ' + LANE_SHOPS.length;
          lastN = n;
        }
      }
      caps.forEach(function (el, i) {
        var on = (i === 0 && p > .10 && p < .36) || (i === 1 && p > .42 && p < .64) || (i === 2 && p > .70 && p < .94);
        el.classList.toggle('is-on', on);
      });
      if (endBox) endBox.classList.toggle('is-on', p > .9);
      lane.classList.toggle('is-ended', p > .93);
    }

    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; update(); });
    }

    function buildWorld() {
      var W = stage.clientWidth || 1200;
      var H = stage.clientHeight || 800;
      cfg = laneCfg(W, H);
      lane.style.setProperty('--groundY', cfg.groundY.toFixed(1) + 'px');
      lane.style.setProperty('--wallX', cfg.wallX.toFixed(1) + 'px');
      lane.style.setProperty('--shopH', cfg.shopH.toFixed(1) + 'px');
      lane.style.setProperty('--shopW', cfg.shopW.toFixed(1) + 'px');
      lane.style.setProperty('--persp', cfg.persp.toFixed(1) + 'px');

      travel = cfg.start + cfg.spacing * 7.5;
      scrollable = Math.max(1, lane.offsetHeight - stage.offsetHeight);
      laneTop = lane.getBoundingClientRect().top + window.pageYOffset;
      lastCam = -999; lastPass = -999; lastN = -1;
      var html = '';
      var t, z;

      for (t = 0; t < cfg.trees; t++) {
        z = -(cfg.start * .82 + t * cfg.spacing * 1.08 + (t % 2) * 140);
        html += laneTreeHTML(t % 2 ? 'r' : 'l', z, cfg, t);
      }

      for (t = 0; t < cfg.maples; t++) {
        z = -(cfg.start * .18 + t * cfg.spacing * .46 + 120);
        html += laneMapleHTML(t % 2 ? 'r' : 'l', z, cfg, Math.floor(t / 2));
      }

      var leftShops = [0, 1, 2, 3, 8, 9, 10, 11];
      var rightShops = [4, 5, 6, 7, 12, 13, 14, 15];
      leftShops.forEach(function (idx, k) {
        html += laneShopHTML(LANE_SHOPS[idx], idx, 'l', -(cfg.start + k * cfg.spacing), cfg);
      });
      rightShops.forEach(function (idx, k) {
        html += laneShopHTML(LANE_SHOPS[idx], idx, 'r', -(cfg.start + (k + .5) * cfg.spacing), cfg);
      });

      for (t = 0; t < cfg.stalls; t++) {
        html += laneStallHTML(t % 2 ? 'r' : 'l', -(cfg.start + (t + .5) * cfg.spacing), cfg, t);
      }

      for (t = 0; t < cfg.strands; t++) {
        html += laneStrandHTML(-(cfg.start * 1.05 + t * cfg.spacing * 1.28), cfg);
      }

      var spots = [
        { vi: 0, side: 'l', k: 1.0 }, { vi: 1, side: 'r', k: 2.1 }, { vi: 2, side: 'l', k: 3.2 },
        { vi: 3, side: 'r', k: 4.0 }, { vi: 4, side: 'l', k: 5.1 }, { vi: 5, side: 'r', k: 6.2 }
      ];
      spots.forEach(function (spot) {
        var v = VENDORS[spot.vi];
        if (!v) return;
        var vx = (spot.side === 'l' ? -1 : 1) * cfg.wallX * .62;
        html += laneVendorHTML(v, spot.vi, vx, -(cfg.start + spot.k * cfg.spacing + 120), cfg);
      });

      var rnd = mulberry32(20261022);
      for (t = 0; t < cfg.people; t++) {
        var side = rnd() > .5 ? 1 : -1;
        var pz = -(cfg.start * .8 + t * (cfg.spacing * 7.4 / cfg.people) + rnd() * cfg.spacing * .4);
        var px = side * (.1 + rnd() * .56) * cfg.wallX;
        var person = {
          shirt: LANE_SHIRTS[Math.floor(rnd() * LANE_SHIRTS.length)],
          pants: LANE_PANTS[Math.floor(rnd() * LANE_PANTS.length)],
          skin: LANE_SKINS[Math.floor(rnd() * LANE_SKINS.length)],
          hair: LANE_HAIRS[Math.floor(rnd() * LANE_HAIRS.length)],
          hat: rnd() < .2 ? 'straw' : rnd() < .2 ? 'cap' : rnd() < .26 ? 'bun' : 'none',
          hatColor: '#4a4030', hatColor2: '#3a3226',
          basket: rnd() < .18,
          umbrella: rnd() < .17,
          child: rnd() < .18
        };
        var ph = cfg.personH * (person.child ? .72 : 1) * (.92 + rnd() * .16);
        html += lanePersonHTML(person, { x: px, z: pz, h: ph, delay: (rnd() * 3).toFixed(2) + 's' }, cfg);
      }

      world.innerHTML = html;
      shopEls = $$('.lane-obj', world);
      lastCam = -1;

      $$('.lane-shop', world).forEach(function (el) {
        el.addEventListener('click', function () {
          openShop(LANE_SHOPS[Number(el.getAttribute('data-shop'))]);
          playCue('wood');
        });
      });
      $$('.lane-person--vendor', world).forEach(function (el) {
        el.addEventListener('click', function () {
          openVendor(VENDORS[Number(el.getAttribute('data-vendor'))]);
          playCue('paper');
        });
      });

      update();
    }

    var resizeTimer = 0;
    function onResize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildWorld, 180);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    buildWorld();
    requestAnimationFrame(update);
  }

  /* ==========================================================
     长街 · 平面插画版
     一张与参考图同构的竖幅老街：朱红枫树夹道、两层木楼、
     蓝灰石板路、摊棚与行人。页面往下滑，就是在这幅画里往下走。
     ========================================================== */
  var LSC_W = 1500, LSC_H = 2200, LSC_CX = 750;

  function lscN(v) { return Math.round(v * 10) / 10; }

  function lscScale(y) {
    var t = Math.max(0, Math.min(1, y / 1800));
    return 0.18 + 1.02 * Math.pow(t, 1.4);
  }

  function lscCX(y) {
    return LSC_CX + Math.sin(y * 0.0019) * 42 + Math.sin(y * 0.0007 + 1.2) * 26;
  }

  function lscHalfW(y) {
    var t = Math.max(0, Math.min(1, y / LSC_H));
    return 44 + 470 * Math.pow(t, 1.28);
  }

  var LSC_TONES = [
    { wall: '#d5b788', beam: '#6b4023', roof: '#4a4f52', tile: '#3a3f42', front: '#3a2312', door: '#5c3418', glow: '#f0b45a' },
    { wall: '#cbaa79', beam: '#5d341c', roof: '#464b4f', tile: '#373c3f', front: '#33200f', door: '#533017', glow: '#e8a94e' },
    { wall: '#ddc195', beam: '#734626', roof: '#50565a', tile: '#3d4245', front: '#3d2615', door: '#63391b', glow: '#f6c168' },
    { wall: '#c2a06f', beam: '#573019', roof: '#42474b', tile: '#33383b', front: '#2e1c0d', door: '#4e2d15', glow: '#e7a447' }
  ];

  var LSC_CLOTH = ['#5b6b63', '#8a4a34', '#4a5568', '#7a6a52', '#a4563a', '#3f4a52', '#6b5a7a', '#8f6a44'];
  var LSC_PANTS = ['#3a3730', '#4a3a2c', '#2f3238', '#5a4a3a'];
  var LSC_SKIN = ['#e8b98c', '#d8a273', '#c98a5e'];
  var LSC_HAIR = ['#2a1e16', '#3a2a20', '#4a3a2c'];

  function lscMaple(cx, cy, r, seed, alpha) {
    var rr = mulberry32(seed);
    var cols = ['#7a150e', '#8f1c12', '#a5261a', '#b93320', '#c8402a'];
    var op = alpha || 1;
    var out = '<g class="lsc-maple"' + (op < 1 ? ' opacity="' + op + '"' : '') + '>';
    for (var i = 0; i < 46; i++) {
      var a = rr() * 6.2832;
      var d = Math.sqrt(rr());
      var px = cx + Math.cos(a) * d * r * 1.2;
      var py = cy + Math.sin(a) * d * r * 0.68;
      var pr = r * (0.1 + rr() * 0.09);
      out += '<circle cx="' + lscN(px) + '" cy="' + lscN(py) + '" r="' + lscN(pr) + '" fill="' + cols[Math.floor(rr() * cols.length)] + '"/>';
    }
    for (var j = 0; j < 12; j++) {
      var a2 = rr() * 6.2832;
      var d2 = Math.sqrt(rr());
      out += '<circle cx="' + lscN(cx + Math.cos(a2) * d2 * r * 1.3) + '" cy="' + lscN(cy + Math.sin(a2) * d2 * r * 0.7) +
        '" r="' + lscN(r * (0.035 + rr() * 0.04)) + '" fill="#e07a3c" opacity=".6"/>';
    }
    return out + '</g>';
  }

  function lscWindow(x, y, w, h, tone) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#33200f"/>' +
      '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" fill="' + tone.glow + '" opacity=".55"/>' +
      '<g stroke="#5c3a1f" stroke-width="2" opacity=".85">';
    for (var gx = x + 14; gx < x + w - 6; gx += 15) out += '<path d="M' + gx + ' ' + (y + 4) + 'V' + (y + h - 4) + '"/>';
    for (var gy = y + 14; gy < y + h - 6; gy += 16) out += '<path d="M' + (x + 4) + ' ' + gy + 'H' + (x + w - 4) + '"/>';
    return out + '</g>';
  }

  function lscShop(side, y, s, idx) {
    var shop = LANE_SHOPS[idx % LANE_SHOPS.length];
    var edge = side === 'l' ? lscCX(y) - lscHalfW(y) : lscCX(y) + lscHalfW(y);
    var dir = side === 'l' ? 1 : -1;
    var tone = LSC_TONES[idx % LSC_TONES.length];
    var rr = mulberry32(900 + idx * 37);
    var body = '';

    body += '<rect x="-238" y="-100" width="236" height="100" fill="' + tone.front + '"/>';
    body += '<rect x="-232" y="-94" width="206" height="94" fill="#221207"/>';
    body += '<rect x="-230" y="-92" width="200" height="74" fill="' + tone.glow + '" opacity=".12"/>';
    body += '<rect x="-230" y="-46" width="148" height="9" fill="#6b3f22"/>';
    body += '<rect x="-230" y="-37" width="148" height="27" fill="#3a2312"/>';
    for (var gi = 0; gi < 10; gi++) {
      body += '<circle cx="' + lscN(-220 + (gi % 5) * 27) + '" cy="' + (gi < 5 ? -58 : -50) + '" r="6.5" fill="' +
        ['#d9772f', '#c8402f', '#e0b25a', '#8a9a4a', '#b45a2a'][gi % 5] + '" opacity=".92"/>';
    }
    body += '<rect x="-74" y="-94" width="50" height="94" fill="' + tone.door + '"/>';
    body += '<rect x="-69" y="-88" width="40" height="82" fill="#2a170c"/>';
    body += '<rect x="-65" y="-82" width="32" height="26" fill="' + tone.glow + '" opacity=".26"/>';
    body += '<rect x="-16" y="-100" width="12" height="100" fill="' + tone.beam + '"/>';
    body += '<rect x="-242" y="-102" width="14" height="102" fill="' + tone.beam + '"/>';

    body += '<rect x="-246" y="-118" width="254" height="18" fill="' + (idx % 4 === 1 ? '#7d2a1a' : '#8f2f1e') + '"/>';
    body += '<rect x="-242" y="-115" width="246" height="2" fill="#e0b25a" opacity=".75"/>';
    body += '<rect x="-242" y="-101" width="246" height="2" fill="#4a1d10" opacity=".7"/>';
    for (var di = 0; di < 5; di++) {
      body += '<circle cx="' + (-30 - di * 34) + '" cy="-109" r="2.6" fill="#e0b25a" opacity=".55"/>';
    }

    body += '<rect x="-242" y="-192" width="248" height="76" fill="' + tone.wall + '"/>';
    body += '<rect x="-242" y="-196" width="8" height="80" fill="' + tone.beam + '"/>';
    body += '<rect x="-166" y="-194" width="7" height="78" fill="' + tone.beam + '"/>';
    body += '<rect x="-2" y="-194" width="8" height="78" fill="' + tone.beam + '"/>';
    body += '<rect x="-242" y="-146" width="248" height="6" fill="' + tone.beam + '"/>';
    body += lscWindow(-232, -186, 62, 36, tone);
    body += lscWindow(-154, -186, 62, 36, tone);
    body += lscWindow(-70, -186, 62, 36, tone);
    if (idx % 5 === 2) {
      body += '<rect x="-238" y="-118" width="242" height="6" fill="#c8402f" opacity=".8"/>';
      for (var bxi = -232; bxi < 0; bxi += 12) {
        body += '<rect x="' + bxi + '" y="-114" width="4" height="12" fill="#8f2f1e"/>';
      }
    }

    body += '<rect x="-262" y="-200" width="290" height="11" fill="#262b2d"/>';
    body += '<path d="M-256 -228 L12 -212 L4 -199 L-262 -199 Z" fill="' + tone.roof + '"/>';
    for (var tx = -248; tx <= 0; tx += 15) {
      body += '<path d="M' + tx + ' -224 L' + (tx - 8) + ' -201" stroke="' + tone.tile + '" stroke-width="3.4"/>';
    }
    body += '<rect x="-260" y="-233" width="272" height="7" rx="3" fill="#464b4f"/>';
    body += '<path d="M12 -212q14 -9 24 1l-4 7q-10 -8 -20 -1Z" fill="#33383b"/>';

    body += '<path d="M-10 -118V-96" stroke="#3a2414" stroke-width="1.5" opacity=".5"/>';
    body += '<circle cx="-10" cy="-88" r="21" fill="url(#lscGlow)" opacity=".5"/>';
    body += '<circle cx="-10" cy="-88" r="8.5" fill="url(#lscLantern)"/>';
    if (idx % 2 === 0) {
      body += '<path d="M-120 -118V-96" stroke="#3a2414" stroke-width="1.5" opacity=".5"/>';
      body += '<circle cx="-120" cy="-88" r="21" fill="url(#lscGlow)" opacity=".42"/>';
      body += '<circle cx="-120" cy="-88" r="8.5" fill="url(#lscLantern)"/>';
    }

    if (idx % 3 === 1) {
      body += '<rect x="-132" y="-112" width="18" height="74" fill="#a8291a"/>';
      body += '<rect x="-130" y="-108" width="14" height="66" fill="none" stroke="#e0b25a" stroke-width="1.2" opacity=".7"/>';
    }
    body += '<rect x="-246" y="-4" width="258" height="7" fill="#3a281a"/>';
    body += '<rect x="-252" y="3" width="268" height="7" fill="#2b1d12"/>';

    var bh = 228 * s;
    var yTop = Math.max(0, y - bh);
    var dh = lscHalfW(y) - lscHalfW(yTop);
    var shear = Math.atan2(-dir * dh, 228 * s) * 180 / Math.PI;
    var tf = 'translate(' + lscN(edge) + ',' + lscN(y) + ') skewX(' + shear.toFixed(3) + ') scale(' + (dir * s).toFixed(4) + ',' + s.toFixed(4) + ')';
    var label = '';
    if (s > 0.4) {
      var chars = shop.name.replace(/[·\s]/g, '').slice(0, 4).split('');
      var lx = edge + dir * (-28) * s;
      for (var ci = 0; ci < chars.length; ci++) {
        label += '<text x="' + lscN(lx) + '" y="' + lscN(y + (-152 + ci * 21) * s) + '" font-size="' + lscN(15 * s) +
          '" fill="#5e2112" text-anchor="middle" font-family="serif">' + chars[ci] + '</text>';
      }
    }

    return {
      body: '<g class="lane-scene__shop" data-shop="' + (idx % LANE_SHOPS.length) + '" role="button" aria-label="' + shop.name + '">' +
        '<g transform="' + tf + '">' + body + '</g>' + label + '<title>' + shop.name + '</title></g>'
    };
  }

  function lscUmbrella(cx, cy, r, red) {
    var cols = red ? ['#b83a24', '#d05434'] : ['#d9853a', '#e8a054'];
    var out = '<g class="lsc-umbrella">';
    for (var i = 0; i < 8; i++) {
      var a1 = Math.PI + i * Math.PI / 8;
      var a2 = a1 + Math.PI / 8;
      var x1 = cx + Math.cos(a1) * r, y1 = cy + Math.sin(a1) * r;
      var x2 = cx + Math.cos(a2) * r, y2 = cy + Math.sin(a2) * r;
      out += '<path d="M' + lscN(cx) + ' ' + lscN(cy) + 'L' + lscN(x1) + ' ' + lscN(y1) +
        'A' + lscN(r) + ' ' + lscN(r) + ' 0 0 1 ' + lscN(x2) + ' ' + lscN(y2) + 'Z" fill="' + cols[i % 2] + '"/>';
    }
    out += '<path d="M' + lscN(cx - r) + ' ' + lscN(cy) + 'A' + lscN(r) + ' ' + lscN(r) + ' 0 0 1 ' + lscN(cx + r) + ' ' + lscN(cy) +
      '" fill="none" stroke="#7a2a18" stroke-width="2" opacity=".45"/>';
    out += '<circle cx="' + lscN(cx) + '" cy="' + lscN(cy - r * 0.94) + '" r="' + lscN(r * 0.07) + '" fill="#7a2a18"/>';
    out += '<path d="M' + lscN(cx) + ' ' + lscN(cy) + 'V' + lscN(cy + r * 2) + '" stroke="#4a2a18" stroke-width="' + lscN(r * 0.07) + '"/>';
    return out + '</g>';
  }

  function lscPerson(cx, baseY, k, opts) {
    var o = opts || {};
    var svg = lanePersonSVG({
      shirt: o.shirt || LSC_CLOTH[0], pants: o.pants || LSC_PANTS[0],
      skin: o.skin || LSC_SKIN[0], hair: o.hair || LSC_HAIR[0],
      hat: o.hat || 'none', hatColor: '#4a3a2a', hatColor2: '#3a2c1e',
      basket: !!o.basket, apron: !!o.apron, glasses: false, earring: false
    });
    svg = svg.replace('<svg ', '<svg width="64" height="128" ');
    var shadow = '<ellipse cx="' + lscN(cx) + '" cy="' + lscN(baseY) + '" rx="' + lscN(24 * k) + '" ry="' + lscN(6 * k) + '" fill="#2a1a10" opacity=".22"/>';
    return shadow + '<g transform="translate(' + lscN(cx) + ',' + lscN(baseY) + ') scale(' + k.toFixed(3) + ') translate(-32,-128)">' + svg + '</g>';
  }

  function lscStall(cx, baseY, s, seed, vendorIndex) {
    var rr = mulberry32(seed);
    var out = '';
    out += lscUmbrella(cx, baseY - 168 * s, 84 * s, seed % 2 === 0);
    if (vendorIndex !== null && vendorIndex !== undefined) {
      var v = VENDORS[vendorIndex];
      var a = (v && v.avatar) || {};
      var style = a.style;
      out += '<g class="lane-scene__vendor" data-vendor="' + vendorIndex + '" role="button" aria-label="' + (v ? v.name : '摊主') + '，点击听他的故事">' +
        '<ellipse cx="' + lscN(cx) + '" cy="' + lscN(baseY) + '" rx="' + lscN(40 * s) + '" ry="' + lscN(10 * s) + '" fill="none" stroke="#b7402c" stroke-width="' + lscN(2.2 * s) + '" opacity=".5"/>' +
        lscPerson(cx, baseY, 0.66 * s, {
          shirt: a.shirt, skin: a.skin, hair: a.hair, apron: style === 'chef' || style === 'scarf',
          hat: style === 'cap' ? 'cap' : style === 'chef' ? 'chef' : style === 'bucket' ? 'straw' : style === 'graybun' ? 'graybun' : 'bun'
        }) +
        (v ? '<title>' + v.name + ' · ' + v.trade + '</title>' : '') +
      '</g>';
    }
    var w = 100 * s;
    out += '<g class="lsc-stall">';
    out += '<rect x="' + lscN(cx - w / 2) + '" y="' + lscN(baseY - 54 * s) + '" width="' + lscN(w) + '" height="' + lscN(28 * s) + '" fill="#7a4a28"/>';
    out += '<rect x="' + lscN(cx - w / 2) + '" y="' + lscN(baseY - 60 * s) + '" width="' + lscN(w) + '" height="' + lscN(9 * s) + '" rx="2" fill="#5a3418"/>';
    out += '<rect x="' + lscN(cx - w / 2 + 5 * s) + '" y="' + lscN(baseY - 26 * s) + '" width="' + lscN(7 * s) + '" height="' + lscN(26 * s) + '" fill="#4a2a16"/>';
    out += '<rect x="' + lscN(cx + w / 2 - 12 * s) + '" y="' + lscN(baseY - 26 * s) + '" width="' + lscN(7 * s) + '" height="' + lscN(26 * s) + '" fill="#4a2a16"/>';
    for (var i = 0; i < 7; i++) {
      out += '<circle cx="' + lscN(cx - w / 2 + 11 * s + i * 13 * s) + '" cy="' + lscN(baseY - 64 * s) + '" r="' + lscN(5.5 * s) +
        '" fill="' + (['#d9772f', '#c8402f', '#8a9a4a', '#e0b25a', '#b45a2a'][i % 5]) + '"/>';
    }
    out += '</g>';
    return out;
  }

  function laneSceneSVG() {
    var out = '<defs>' +
      '<linearGradient id="lscSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e4c6"/><stop offset=".4" stop-color="#f0d6b0"/><stop offset="1" stop-color="#e8c79c"/></linearGradient>' +
      '<linearGradient id="lscStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93a9b8"/><stop offset=".55" stop-color="#7f98a9"/><stop offset="1" stop-color="#6a8496"/></linearGradient>' +
      '<linearGradient id="lscSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ddbd" stop-opacity=".55"/><stop offset=".5" stop-color="#e6c79f" stop-opacity=".3"/><stop offset="1" stop-color="#c98a5a" stop-opacity=".28"/></linearGradient>' +
      '<linearGradient id="lscFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ddbd" stop-opacity=".82"/><stop offset="1" stop-color="#f3ddbd" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="lscLantern"><stop offset="0" stop-color="#ffd79a"/><stop offset=".55" stop-color="#d8481f"/><stop offset="1" stop-color="#8f1f10"/></radialGradient>' +
      '<radialGradient id="lscGlow"><stop offset="0" stop-color="#ffc46e" stop-opacity=".85"/><stop offset="1" stop-color="#ffc46e" stop-opacity="0"/></radialGradient>' +
      '</defs>';

    out += '<rect width="' + LSC_W + '" height="' + LSC_H + '" fill="url(#lscSky)"/>';

    var pts = [];
    for (var sy = 0; sy <= LSC_H; sy += 40) {
      pts.push({ y: sy, cx: lscCX(sy), hw: lscHalfW(sy) });
    }

    out += '<rect width="' + LSC_W + '" height="' + LSC_H + '" fill="url(#lscSide)"/>';

    out += '<g opacity=".26">';
    for (var bx = -40; bx < LSC_W + 60; bx += 104) {
      var bh2 = 108 + ((bx * 37) % 46 + 46) % 46;
      out += '<path d="M' + bx + ' ' + bh2 + 'L' + (bx + 62) + ' ' + (bh2 - 42) + 'L' + (bx + 120) + ' ' + bh2 + 'Z" fill="#5f5245"/>';
    }
    out += '</g>';

    var stTop = 'M' + lscN(pts[0].cx - pts[0].hw) + ' -20';
    for (var b = 0; b < pts.length; b++) stTop += 'L' + lscN(pts[b].cx - pts[b].hw) + ' ' + pts[b].y;
    for (var c = pts.length - 1; c >= 0; c--) stTop += 'L' + lscN(pts[c].cx + pts[c].hw) + ' ' + pts[c].y;
    out += '<path d="' + stTop + 'L' + lscN(pts[0].cx + pts[0].hw) + ' -20Z" fill="url(#lscStone)"/>';

    var y = 0, row = 0;
    while (y < LSC_H + 100) {
      var cx0 = lscCX(y), hw = lscHalfW(y), sc = lscScale(y);
      var step = 104 * sc;
      var y2 = Math.min(LSC_H, y + step);
      var cx1 = lscCX(y2), hw2 = lscHalfW(y2);
      out += '<path d="M' + lscN(cx0 - hw) + ' ' + lscN(y) + 'L' + lscN(cx1 - hw2) + ' ' + lscN(y2) +
        'L' + lscN(cx1 + hw2) + ' ' + lscN(y2) + 'L' + lscN(cx0 + hw) + ' ' + lscN(y) + 'Z" fill="' +
        (row % 3 === 0 ? '#a1b5c2' : row % 3 === 1 ? '#8ba3b1' : '#95abba') + '" opacity=".26"/>';
      out += '<path d="M' + lscN(cx0 - hw) + ' ' + lscN(y) + 'Q' + lscN(cx0) + ' ' + lscN(y + 5 * sc) + ' ' + lscN(cx0 + hw) + ' ' + lscN(y) +
        '" stroke="#5f7d90" stroke-width="' + lscN(.8 + sc * 1.1) + '" fill="none" opacity=".34"/>';
      var off = (row % 2) ? .5 : 0;
      for (var j = 0; j <= 4; j++) {
        var fx = -1 + 2 * ((j + off) / 4);
        out += '<path d="M' + lscN(cx0 + fx * hw) + ' ' + lscN(y) + 'L' + lscN(cx1 + fx * hw2) + ' ' + lscN(y2) +
          '" stroke="#5f7d90" stroke-width="' + lscN(.5 + sc * .8) + '" opacity=".16"/>';
      }
      y += step; row++;
    }

    var centerLight = '<path d="M' + lscN(pts[0].cx - 60) + ' 0L' + lscN(pts[0].cx + 60) + ' 0L' + lscN(pts[pts.length - 1].cx + 260) + ' ' + LSC_H +
      'L' + lscN(pts[pts.length - 1].cx - 260) + ' ' + LSC_H + 'Z" fill="#ffe7bf" opacity=".1"/>';
    out += centerLight;

    var ptStrL = '', ptStrR = '';
    for (var e = 0; e < pts.length; e++) {
      ptStrL += 'L' + lscN(pts[e].cx - pts[e].hw) + ' ' + pts[e].y;
      ptStrR += 'L' + lscN(pts[e].cx + pts[e].hw) + ' ' + pts[e].y;
    }
    out += '<path d="M' + lscN(pts[0].cx - pts[0].hw) + ' 0' + ptStrL + '" fill="none" stroke="#56707f" stroke-width="9" opacity=".42"/>';
    out += '<path d="M' + lscN(pts[0].cx + pts[0].hw) + ' 0' + ptStrR + '" fill="none" stroke="#56707f" stroke-width="9" opacity=".42"/>';

    var rows = [];
    y = 0; row = 0;
    while (y < LSC_H + 300) {
      rows.push({ y: y, s: lscScale(y), idx: row });
      y += 172 * lscScale(y) + 38;
      row++;
    }

    var frameTrees = [
      { x: 62, y: 980, r: 210, sd: 5001 }, { x: 40, y: 1460, r: 240, sd: 5002 },
      { x: 96, y: 1930, r: 220, sd: 5003 }, { x: 1438, y: 1020, r: 220, sd: 5004 },
      { x: 1462, y: 1500, r: 250, sd: 5005 }, { x: 1400, y: 1960, r: 230, sd: 5006 }
    ];
    frameTrees.forEach(function (ft) {
      out += lscMaple(ft.x, ft.y, ft.r, ft.sd, 1);
    });

    rows.forEach(function (r) {
      var bh = 228 * r.s;
      var cx = lscCX(r.y), hw = lscHalfW(r.y);
      var edgeL = cx - hw, edgeR = cx + hw;
      out += lscMaple(edgeL - 26 * r.s, r.y - bh * 1.08, 122 * r.s, 1100 + r.idx * 17, 1);
      out += lscMaple(edgeR + 26 * r.s, r.y - bh * 1.08, 122 * r.s, 2100 + r.idx * 19, 1);
      out += lscShop('l', r.y, r.s, r.idx).body;
      out += lscShop('r', r.y, r.s, r.idx + 1).body;
    });

    var stalls = [
      { y: 760, side: -1, v: 0 }, { y: 1010, side: 1, v: 1 }, { y: 1260, side: -1, v: 2 },
      { y: 1500, side: 1, v: 3 }, { y: 1740, side: -1, v: 4 }, { y: 1970, side: 1, v: 5 }
    ];
    stalls.forEach(function (st, i) {
      var s = lscScale(st.y);
      var x = lscCX(st.y) + st.side * lscHalfW(st.y) * .5;
      out += lscStall(x, st.y, s, 3300 + i * 41, st.v);
    });

    var rr = mulberry32(20261023);
    var people = [];
    for (var pi = 0; pi < 126; pi++) {
      var py = 160 + rr() * 2020;
      var phw = lscHalfW(py) * .78;
      var px = lscCX(py) + (rr() * 2 - 1) * phw;
      people.push({ y: py, x: px, s: lscScale(py), i: pi });
    }
    people.sort(function (a, b) { return a.y - b.y; });
    people.forEach(function (pp) {
      var k = .5 * pp.s;
      var umbrella = rr() < .22;
      if (umbrella) out += lscUmbrella(pp.x, pp.y - 118 * k, 58 * k, rr() < .5);
      out += lscPerson(pp.x, pp.y, k, {
        shirt: LSC_CLOTH[Math.floor(rr() * LSC_CLOTH.length)],
        pants: LSC_PANTS[Math.floor(rr() * LSC_PANTS.length)],
        skin: LSC_SKIN[Math.floor(rr() * LSC_SKIN.length)],
        hair: LSC_HAIR[Math.floor(rr() * LSC_HAIR.length)],
        hat: rr() < .16 ? 'straw' : rr() < .16 ? 'bun' : 'none',
        basket: rr() < .2
      });
    });

    out += lscMaple(10, 60, 300, 5001, 1);
    out += lscMaple(250, -30, 180, 5011, 1);
    out += lscMaple(1490, 40, 300, 5002, 1);
    out += lscMaple(1250, -40, 180, 5012, 1);
    out += lscMaple(0, 2120, 280, 5003, 1);
    out += lscMaple(1500, 2090, 270, 5004, 1);
    out += '<path d="M34 2200q10 -132 34 -204l26 5q-24 92 -26 199Z" fill="#3a271a"/>';
    out += '<path d="M1466 2200q-12 -140 -38 -210l-26 7q24 96 30 203Z" fill="#3a271a"/>';

    out += '<rect width="' + LSC_W + '" height="460" fill="url(#lscFade)"/>';
    return out;
  }

  function initLaneZones() {
    var lane = $('#street');
    var scene = $('#laneScene');
    if (!lane || !scene) return;

    var wrap = $('#laneSceneWrap');
    var fill = $('#laneHudFill');
    var count = $('#laneHudCount');
    var hint = $('#laneHint');
    var endBox = $('#laneEnd');
    var range = $('#laneRange');
    var knob = $('.lane__rail-leaf');
    var chapters = [$('#intro'), $('#morning'), $('#vendors'), $('#flavors')].filter(Boolean);
    var raf = 0;
    var lastP = -1;
    var span = 1;
    var travel = 1;
    var dragMoved = false;

    var LANE_REWRITES = [
      { from: '王姐咸鱼档', name: '陈婆糖水铺', sub: '冰镇绿豆沙', meta: '午后 · 一碗', mark: '糖', accent: '#7a8a4a', flavor: null,
        desc: '糖水在锅里熬到起沙，绿豆一颗颗都开了花。下午三点最热的时候，门口的小板凳总是不够坐。',
        quote: '“先喝口凉的，话慢慢说。天热，人也燥。”' },
      { from: '西南调味铺', name: '老裁缝铺', sub: '改衣补裤', meta: '量体 · 三十年', mark: '剪', accent: '#8a6a3a', flavor: null,
        desc: '一台缝纫机踩了三十年，抽屉里全是扣子与线轴。谁家孩子的裤脚长了，都往这儿送。',
        quote: '“衣服旧不要紧，合身就好。人也一样。”' },
      { from: '辛香调料行', name: '杂货小卖部', sub: '酱油火柴', meta: '街坊 · 赊账', mark: '杂', accent: '#b9794a', flavor: null,
        desc: '酱油、火柴、针线、汽水，货架挤到门口。赊账记在烟盒背面，年底一起算，从没红过脸。',
        quote: '“缺什么喊一声，我给你留着。”' }
    ];
    LANE_REWRITES.forEach(function (w) {
      for (var i = LANE_SHOPS.length - 1; i >= 0; i--) {
        if (LANE_SHOPS[i].name === w.from) {
          var s = LANE_SHOPS[i];
          s.name = w.name; s.sub = w.sub; s.meta = w.meta; s.mark = w.mark;
          s.accent = w.accent; s.flavor = w.flavor; s.desc = w.desc; s.quote = w.quote;
          break;
        }
      }
    });

    var ZONES = [      {
        key: 'gate', w: 100,
        plate: { src: 'assets/images/lane/scenes/alley-green.jpg', inset: '0 0 0 0', pos: '48% 54%', rot: 0 },
        deco:
          '<div class="lane-titlecard"><b>市井老街</b><small>慢走 · 慢慢读</small><span>巷口 · 一九二七</span></div>' +
          '<span class="lane-stamp" style="right:9%;top:15%">街坊<br>留念</span>' +
          '<div class="lane-doodle" style="left:62%;bottom:21%;--r:-2deg">往里走，还有热气</div>' +
          '<div class="lane-tape" style="left:1.6rem;top:2rem;--r:-7deg"></div>' +
          '<div class="lane-tape lane-tape--small" style="left:44%;bottom:9%;--r:4deg"></div>',
        tapes: [],
        signs: []
      },
      {
        key: 'market', w: 150,
        plate: { src: 'assets/images/lane/scenes/market.jpg', inset: '6% 0 11% 0', pos: '50% 52%', rot: -.5 },
        deco:
          '<div class="lane-doodle" style="right:4.5%;bottom:15%;--r:2deg">早市 · 六点半</div>' +
          '<span class="lane-stamp" style="left:6%;top:10%">人间<br>烟火</span>',
        tapes: [[4.6, 9.5, -8], [96.2, 10, 7], [4.2, 86, -6], [96, 84.5, 6]],
        signs: [[12, 34, -2], [26, 27.5, 1.6], [39.5, 33, -1], [53, 27, 2], [67, 33.5, -1.6], [81, 28, 1]]
      },
      {
        key: 'shops', w: 108, cls: 'lane-zone--kraft',
        plate: { src: 'assets/images/lane/scenes/shop-ink.jpg', inset: '6% 6% 14% 0', pos: '50% 48%', rot: -1 },
        plate2: { src: 'assets/images/lane/scenes/street-lantern.jpg', inset: '57% 15% 8% 65%', pos: '50% 50%', rot: 2.4 },
        deco:
          '<span class="lane-stamp" style="right:7%;bottom:12%">手作<br>老街</span>' +
          '<div class="lane-doodle" style="left:6%;bottom:13%;--r:-3deg">老铺速写 · 壹</div>',
        tapes: [[7, 9, -8], [88, 10, 7], [63, 57, -6], [86, 57, 6]],
        signs: [[15, 24, -2], [29, 31, 1.6], [21, 43, -1], [44, 27, 2], [58, 36, -1.6], [70, 23, 1]]
      },
      {
        key: 'tail', w: 146, cls: 'lane-zone--tail',
        plate: { src: 'assets/images/lane/scenes/maple.png', inset: '0% 30% -1% 0%', pos: '46% 44%', rot: 0, blend: true },
        deco:
          '<aside class="lane-board">' +
            '<span class="lane-board-note" style="left:6%;top:18%;--r:-2deg"><b>今日天气</b>晴，微风，适合坐在门口晒太阳。</span>' +
            '<span class="lane-board-note" style="left:52%;top:13%;--r:2.4deg"><b>停电通知</b>周六 8:00—11:00 线路检修，早点铺照常生火。</span>' +
            '<span class="lane-board-note" style="left:9%;top:47%;--r:1.2deg"><b>招领</b>谁家的小橘猫又蹲在糖水铺门口了，来领。</span>' +
            '<span class="lane-board-note lane-board-note--photo" style="left:54%;top:45%;--r:-1.6deg"><i></i>槐树下 · 乘凉的老街坊</span>' +
            '<span class="lane-board-note" style="left:30%;top:73%;--r:-2deg"><b>慢慢生活</b>修鞋摊周五出摊，老地方。</span>' +
          '</aside>' +
          '<span class="lane-stamp" style="left:60%;top:12%">岁月<br>留痕</span>',
        tapes: [[3.5, 7, -7], [72, 6, 6]],
        signs: [[63, 31, -2], [63, 41, 1.6], [63, 51, -1.4], [63, 61, 1.8]]
      }
    ];

    function seeded(seed) {
      var a = seed | 0;
      return function () {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function tornClip(seed) {
      var r = seeded(seed);
      var pts = [];
      var n = 24;
      var i;
      var amp = 1.5;
      for (i = 0; i <= n; i++) pts.push((i / n * 100).toFixed(2) + '% ' + (r() * amp).toFixed(2) + '%');
      for (i = 1; i <= n; i++) pts.push((100 - r() * amp).toFixed(2) + '% ' + (i / n * 100).toFixed(2) + '%');
      for (i = n - 1; i >= 0; i--) pts.push((i / n * 100).toFixed(2) + '% ' + (100 - r() * amp).toFixed(2) + '%');
      for (i = n - 1; i >= 1; i--) pts.push((r() * amp).toFixed(2) + '% ' + (i / n * 100).toFixed(2) + '%');
      return 'polygon(' + pts.join(',') + ')';
    }

    function addPlate(zone, cfg, seed) {
      if (!cfg) return;
      var d = document.createElement('div');
      d.className = 'lane-plate' + (cfg.blend ? ' lane-plate--blend' : '');
      d.style.backgroundImage = 'url("' + cfg.src + '")';
      d.style.inset = cfg.inset;
      d.style.backgroundPosition = cfg.pos || '50% 50%';
      d.style.transform = 'rotate(' + (cfg.rot || 0) + 'deg)';
      d.style.clipPath = tornClip(seed);
      zone.appendChild(d);
    }

    function addLeaves(zone, seed, n) {
      var box = document.createElement('div');
      box.className = 'lane__leaves';
      var r = seeded(seed);
      var hues = ['#c0522c', '#b2451f', '#d07a3c', '#a83a1c'];
      for (var i = 0; i < n; i++) {
        var s = document.createElement('span');
        s.className = 'lane-leaf';
        s.style.setProperty('--x', (r() * 96 + 2).toFixed(1) + '%');
        s.style.setProperty('--s', (8 + r() * 7).toFixed(1) + 'px');
        s.style.setProperty('--c', hues[i % hues.length]);
        s.style.setProperty('--dur', (13 + r() * 10).toFixed(1) + 's');
        s.style.setProperty('--delay', (-r() * 18).toFixed(1) + 's');
        box.appendChild(s);
      }
      zone.appendChild(box);
    }

    var shopIndex = 0;

    ZONES.forEach(function (cfg, zi) {
      var zone = document.createElement('section');
      zone.className = 'lane-zone' + (cfg.cls ? ' ' + cfg.cls : '');
      zone.style.width = cfg.w + 'vw';
      zone.setAttribute('data-zone', cfg.key);
      zone.style.clipPath = tornClip(2200 + zi * 17);
      if (zi) {
        zone.style.marginLeft = '-4.5vw';
        zone.style.zIndex = String(zi + 1);
      }

      addPlate(zone, cfg.plate, 900 + zi * 37);
      addPlate(zone, cfg.plate2, 1700 + zi * 53);

      (cfg.tapes || []).forEach(function (t) {
        var tape = document.createElement('span');
        tape.className = 'lane-tape';
        tape.style.left = t[0] + '%';
        tape.style.top = t[1] + '%';
        tape.style.setProperty('--r', t[2] + 'deg');
        zone.appendChild(tape);
      });

      if (cfg.deco) zone.insertAdjacentHTML('beforeend', cfg.deco);
      addLeaves(zone, 400 + zi * 91, zi === 0 ? 5 : 7);

      (cfg.signs || []).forEach(function (pos) {
        var idx = shopIndex++;
        var shop = LANE_SHOPS[idx];
        if (!shop) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lane-sign';
        b.setAttribute('data-shop', String(idx));
        b.style.left = pos[0] + '%';
        b.style.top = pos[1] + '%';
        b.style.setProperty('--r', pos[2] + 'deg');
        b.setAttribute('aria-label', '走进 ' + shop.name + ' · ' + shop.meta);
        b.innerHTML =
          '<i>' + (idx < 9 ? '0' : '') + (idx + 1) + '</i>' +
          '<b>' + shop.name + '</b>' +
          '<em>' + shop.sub + '</em>';
        zone.appendChild(b);
      });

      scene.appendChild(zone);
    });

    scene.addEventListener('click', function (e) {
      if (dragMoved) { dragMoved = false; return; }
      var shopEl = e.target.closest ? e.target.closest('[data-shop]') : null;
      if (shopEl) {
        openShop(LANE_SHOPS[Number(shopEl.getAttribute('data-shop'))]);
        playCue('wood');
        return;
      }
      var vendorEl = e.target.closest ? e.target.closest('[data-vendor]') : null;
      if (vendorEl) {
        openVendor(VENDORS[Number(vendorEl.getAttribute('data-vendor'))]);
        playCue('paper');
      }
    });

    /* 拖拽画卷：鼠标按住左右拖，映射成页面纵向进度 */
    var drag = null;
    if (wrap) {
      wrap.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || e.pointerType !== 'mouse') return;
        drag = { x: e.clientX, moved: 0 };
        dragMoved = false;
      });
      window.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x;
        drag.x = e.clientX;
        drag.moved += Math.abs(dx);
        if (drag.moved > 8) {
          dragMoved = true;
          wrap.classList.add('is-dragging');
          jump(window.pageYOffset - dx * (span / travel));
        }
      });
      window.addEventListener('pointerup', function () {
        if (!drag) return;
        drag = null;
        wrap.classList.remove('is-dragging');
        window.setTimeout(function () { dragMoved = false; }, 60);
      });
    }

    function laneTop() {
      return lane.getBoundingClientRect().top + window.pageYOffset;
    }

    var docEl = document.documentElement;
    function jump(y) {
      var prev = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      docEl.style.scrollBehavior = prev;
    }

    function seek(p) {
      jump(laneTop() + p * span);
    }

    if (range) {
      range.addEventListener('input', function () {
        seek(Number(range.value) / 1000);
      });
    }

    function measure() {
      span = Math.max(1, lane.offsetHeight - window.innerHeight);
      travel = Math.max(1, scene.getBoundingClientRect().width - window.innerWidth);
    }

    function update() {
      raf = 0;
      var rect = lane.getBoundingClientRect();
      var p = span > 0 ? (-rect.top) / span : 0;
      if (p < 0) p = 0; else if (p > 1) p = 1;
      if (Math.abs(p - lastP) < .0008) return;
      lastP = p;

      scene.style.transform = 'translate3d(' + (-p * travel).toFixed(2) + 'px,0,0)';
      if (fill) fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (knob) knob.style.left = (p * 100).toFixed(3) + '%';
      if (range && document.activeElement !== range) range.value = String(Math.round(p * 1000));
      if (count) {
        var n = Math.max(1, Math.min(LANE_SHOPS.length, 1 + Math.floor(p * LANE_SHOPS.length)));
        var txt = (n < 10 ? '0' + n : n) + ' / ' + LANE_SHOPS.length;
        if (count.textContent !== txt) count.textContent = txt;
      }
      var step = p < .2 ? 0 : p < .49 ? 1 : p < .74 ? 2 : 3;
      if (lane.getAttribute('data-step') !== String(step)) lane.setAttribute('data-step', String(step));
      chapters.forEach(function (ch, ci) { ch.classList.toggle('is-here', ci === step); });
      if (endBox) {
        var endOn = p > .84;
        endBox.classList.toggle('is-on', endOn);
        endBox.style.opacity = endOn ? '1' : '0';
        endBox.style.transform = endOn ? 'translate(-50%, 0) rotate(-.6deg)' : 'translate(-50%, 16px) rotate(-.6deg)';
      }
      if (hint) hint.style.opacity = p > .92 ? '0' : '';
    }

    function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
    function onResize() { measure(); lastP = -1; onScroll(); }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    measure();
    update();
  }

  /* ---------------------------------------------------------
     4b. Single-image horizontal old street (the approved painting)
  --------------------------------------------------------- */
  function initLane() {
    var lane = $('#street');
    var scene = $('#laneScene');
    if (!lane || !scene) return;

    var wrap = $('#laneSceneWrap');
    var fill = $('#laneHudFill');
    var count = $('#laneHudCount');
    var hint = $('#laneHint');
    var endBox = $('#laneEnd');
    var range = $('#laneRange');
    var knob = $('.lane__rail-leaf');
    var chapters = [$('#intro'), $('#morning'), $('#vendors'), $('#flavors')].filter(Boolean);
    var raf = 0;
    var lastP = -1;
    var span = 1;
    var travel = 1;
    var dragMoved = false;
    var drag = null;

    /* 新长卷上的 11 家铺子。坐标按 2064×512 原图比例标定。 */
    var LANE_SHOPS_NEW = [
      { x: .169, y: .56, r: 1.8, name: '包子铺', keeper: '李桂芳', mark: '包', meta: '寅时生火 · 三十七年', accent: '#b9794a',
        quote: '“趁热吃，凉了就少一口香。”',
        story: '李桂芳十六岁进这条街，先在包子铺帮工，后来把铺子接了下来。每天寅时起面，天刚亮第一笼就出笼。她说自己没离开过这条街，街坊的口味倒是一茬一茬地记住了。',
        goods: '鲜肉包 · 现磨豆浆',
        goodsStory: '前腿肉手工剁馅，面皮要发到按下去能慢慢回弹。配一碗现磨豆浆，是赶早的人最稳妥的一顿。' },
      { x: .221, y: .56, r: -1.4, name: '烧烤铺', keeper: '赵德顺', mark: '烤', meta: '申时出摊 · 二十年', accent: '#c8402f',
        quote: '“火别急，肉要慢慢烤。”',
        story: '赵师傅白天备料，傍晚把炭炉推到门口。老街的夜从他点火开始，下了班的人围着小桌坐，烤串的油滴在炭上，滋啦一声，话就多了。',
        goods: '炭火羊肉串',
        goodsStory: '羊肉提前用洋葱和孜然腌透，现穿现烤，火候全看手上那把扇子。' },
      { x: .278, y: .56, r: 1.2, name: '青菜铺', keeper: '阿珍', mark: '菜', meta: '卯时开摊 · 两代人', accent: '#6f8a4a',
        quote: '“菜叶子上的水，骗不了人。”',
        story: '阿珍每天四点到批发市场，把带着露水的菜挑回老街。谁家今天想吃什么，她比自家人还清楚。摊子不大，却把半条街的饭桌都接住了。',
        goods: '时令青菜 · 本地瓜果',
        goodsStory: '菜不图好看，图个新鲜。雨天少进一点，晴天多摆两筐，卖完就收摊。' },
      { x: .371, y: .56, r: -.8, name: '杂货铺', keeper: '周伯', mark: '杂', meta: '辰时开门 · 四十一年', accent: '#8a6a3a',
        quote: '“缺什么喊一声，我给你留着。”',
        story: '周伯的铺子里什么都有：酱油、火柴、针线、电池，还有小孩舍不得买的玻璃弹珠。赊账记在烟盒背面，年底一起算，几十年没红过脸。',
        goods: '油盐酱醋 · 日用杂货',
        goodsStory: '货架挤到门口，找东西得侧着身。周伯总说，别急着买，先想想家里是不是还有。' },
      { x: .463, y: .56, r: 1.6, name: '面馆', keeper: '陈叔', mark: '面', meta: '巳时开火 · 二十八年', accent: '#c88a2e',
        quote: '“面要趁热，话要慢慢说。”',
        story: '陈叔的面馆只有六张桌子，中午却要翻好几轮。面是凌晨和的，汤是前一晚吊的。老街人吃面不讲排场，坐下、吃完、抹嘴，前后不过一刻钟。',
        goods: '红烧牛肉面',
        goodsStory: '牛腱子小火炖到筷子一戳就透，面条下锅前现抻。最后一勺辣油，是陈叔从老家带来的方子。' },
      { x: .539, y: .56, r: -1.1, name: '老裁缝铺', keeper: '沈师傅', mark: '剪', meta: '量体 · 三十三年', accent: '#8a6a3a',
        quote: '“衣服旧不要紧，合身就好。”',
        story: '沈师傅的缝纫机踩了三十三年，抽屉里全是扣子、线轴和旧纸样。谁家孩子的裤脚长了，谁家老人的棉袄要改，都往这儿送。',
        goods: '改衣补裤 · 手工盘扣',
        goodsStory: '沈师傅量体不用软尺，眼睛一看，手一摸，尺寸就差不了多少。盘扣是一针一线绕出来的，急不得。' },
      { x: .606, y: .56, r: 1.9, name: '老酒铺', keeper: '沈家', mark: '酒', meta: '酉时 · 一盅', accent: '#b9794a',
        quote: '“酒是慢的，话也是。”',
        story: '酒坛在墙角码了半人高，红布封口，绳子一解，米香就漫出来。下工的人爱在这儿站一会儿，一盅酒，几句闲话，把一天的乏卸下来。',
        goods: '自酿米酒 · 桂花酿',
        goodsStory: '米酒是自家蒸的糯米，酒曲也是老方子。桂花酿要等秋天，桂花落进酒坛，封到过年才开。' },
      { x: .676, y: .56, r: -1.6, name: '大排档', keeper: '阿强', mark: '档', meta: '戌时开灶 · 十八年', accent: '#c8402f',
        quote: '“再坐一会儿，汤还热。”',
        story: '阿强的灶台支在铺子门口，火一开，半条街都闻得到。白天他买菜备料，晚上和媳妇一个炒菜一个收桌，忙到最后一桌客人走。',
        goods: '爆炒腰花 · 砂锅粥',
        goodsStory: '腰花要大火快炒，晚几秒就老；砂锅粥从下午就开始煨，米粒开了花，海鲜的鲜味才肯出来。' },
      { x: .748, y: .56, r: 1.3, name: '糖水铺', keeper: '陈婆', mark: '糖', meta: '午后 · 一碗', accent: '#7a8a4a',
        quote: '“先喝口凉的，话慢慢说。”',
        story: '陈婆的糖水在锅里熬到起沙，绿豆一颗颗都开了花。下午三点最热的时候，门口的小板凳总是不够坐。她一边盛糖水，一边听街坊说家常。',
        goods: '冰镇绿豆沙 · 红豆双皮奶',
        goodsStory: '绿豆要提前泡，火候到了才起沙；双皮奶只用当天送来的水牛奶，甜味放得轻，吃完不腻。' },
      { x: .824, y: .56, r: -1.2, name: '修鞋摊', keeper: '老孙', mark: '鞋', meta: '街角 · 三十年', accent: '#a8905f',
        quote: '“还能穿，就再走一段。”',
        story: '老孙的摊子只有一张矮凳、一架手摇补鞋机。鞋底磨了、拉链坏了、包带断了，街坊都拿来找他。他话不多，手上的活却从不糊弄。',
        goods: '补鞋 · 修包 · 换拉链',
        goodsStory: '老孙说，现在买新鞋容易，可一双鞋穿久了，脚认它。能补的，就别急着扔。' },
      { x: .913, y: .56, r: 1.7, name: '茶馆', keeper: '张奶奶', mark: '茶', meta: '午后 · 一壶', accent: '#7a8d5a',
        quote: '“坐下歇歇，茶还热。”',
        story: '茶馆在街尾的大树下，几张旧木桌，一壶茶能坐一下午。张奶奶不催客，谁来都添水。下棋的、听戏的、躲太阳的，都把这儿当半个家。',
        goods: '茉莉花茶 · 盖碗茶',
        goodsStory: '茶叶不求贵，水要滚，壶要烫。张奶奶说，茶好不好，喝的人心里有数。' }
    ];

    var SPOTS = LANE_SHOPS_NEW.map(function (s) {
      return { type: 'shop', x: s.x, y: s.y, label: s.name, hint: s.keeper, r: s.r, size: 'l', shop: s };
    });
    SPOTS.push({ type: 'board', x: .122, y: .59, label: '街坊留言', hint: '点开看便签', r: -2, size: 'm' });

    var spotsHTML = SPOTS.map(function (sp, i) {
      return '<button class="lane-spot lane-spot--' + sp.type + (sp.size === 'l' ? ' lane-spot--wide' : '') + '" type="button" data-i="' + i + '"' +
        ' style="left:' + (sp.x * 100).toFixed(2) + '%;top:' + (sp.y * 100).toFixed(2) + '%;--r:' + (sp.r || 0) + 'deg"' +
        ' aria-label="' + sp.label + '，点开看看">' +
        '<span class="lane-spot__ring" aria-hidden="true"></span>' +
        '<span class="lane-spot__tag"><b>' + sp.label + '</b><i>' + sp.hint + '</i></span>' +
      '</button>';
    }).join('');

    var walkerSVG =
      '<svg class="lane-actor__fig" viewBox="0 0 40 72" aria-hidden="true">' +
        '<ellipse class="lane-actor__shadow" cx="20" cy="69" rx="11" ry="2.2"/>' +
        '<circle cx="20" cy="10" r="5" fill="#5f4029"/>' +
        '<path class="lane-actor__coat" d="M14 17h12l3 19-4 6v20h-4l-2-16-2 16h-4V42l-4-6 3-19z" fill="#8a5a3a"/>' +
        '<path class="lane-actor__leg lane-actor__leg--a" d="M17 44 14 68" stroke="#4b3323" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path class="lane-actor__leg lane-actor__leg--b" d="M23 44 27 68" stroke="#4b3323" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path class="lane-actor__arm" d="M13 23c-4 4-5 8-4 12" stroke="#6b4a32" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '</svg>';
    var catSVG =
      '<svg class="lane-actor__fig" viewBox="0 0 54 38" aria-hidden="true">' +
        '<ellipse class="lane-actor__shadow" cx="26" cy="35" rx="15" ry="2.1"/>' +
        '<path class="lane-actor__tail" d="M38 26c8 1 11-5 9-11" stroke="#c88a2e" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="25" cy="26" rx="14" ry="8" fill="#c88a2e"/>' +
        '<circle cx="12" cy="20" r="7" fill="#d99a3e"/>' +
        '<path d="M6 14l2 6 5-4zM17 14l-2 6-4-4z" fill="#d99a3e"/>' +
        '<circle cx="9.5" cy="19" r="1" fill="#3a2418"/>' +
        '<circle cx="14.5" cy="19" r="1" fill="#3a2418"/>' +
        '<path d="M11 23l1.5-.5 1.5.5" stroke="#3a2418" stroke-width=".8" stroke-linecap="round" fill="none"/>' +
      '</svg>';

    scene.innerHTML =
      '<div class="lane__single">' +
        '<img class="lane__photo" src="assets/images/street-long.jpg" alt="手绘旧街长卷：旧街牌坊、包子铺、烧烤铺、青菜铺、杂货铺、面馆、老裁缝铺、老酒铺、大排档、糖水铺、修鞋摊与茶馆" draggable="false" decoding="async" />' +
        '<div class="lane__ambient" aria-hidden="true">' +
          '<span class="lane__light"></span>' +
          '<span class="lane-steam" style="left:16.6%;top:33%;--s:1;--delay:-1s"></span>' +
          '<span class="lane-steam" style="left:46%;top:34%;--s:.86;--delay:-3.2s"></span>' +
          '<span class="lane-steam" style="left:67.2%;top:35%;--s:1.08;--delay:-4.4s"></span>' +
          '<div class="lane__actors">' +
            '<div class="lane-actor lane-actor--walker" style="left:33.6%;bottom:7.4%;--dur:19s;--delay:-5s">' + walkerSVG + '</div>' +
            '<div class="lane-actor lane-actor--child" style="left:57.8%;bottom:7.1%;--dur:15s;--delay:-2s">' + walkerSVG + '</div>' +
            '<div class="lane-actor lane-actor--cat" style="left:47.2%;bottom:8.2%;--dur:9s;--delay:-4s">' + catSVG + '</div>' +
            '<div class="lane-actor lane-actor--cat lane-actor--cat-b" style="left:86.8%;bottom:7.8%;--dur:11s;--delay:-1.4s">' + catSVG + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="lane__spots" id="laneSpots">' + spotsHTML + '</div>' +
      '</div>';

    var leafImgs = ['assets/leaves/maple-field.png', 'assets/leaves/maple-norway.png', 'assets/leaves/maple-sycamore.png'];
    var leaves = '';
    for (var li = 0; li < 22; li++) {
      var near = li % 3 === 0;
      var lsize = (near ? 13 + Math.random() * 9 : 6 + Math.random() * 6).toFixed(1);
      leaves += '<span class="lane-fall ' + (near ? 'lane-fall--near' : 'lane-fall--far') + '" style="left:' + (-4 + Math.random() * 108).toFixed(1) + '%;width:' + lsize + 'px;height:' + lsize + 'px;' +
        '--dur:' + (near ? 13 + Math.random() * 6 : 22 + Math.random() * 12).toFixed(1) + 's;--delay:' + (-Math.random() * 30).toFixed(1) + 's;' +
        'background-image:url(' + leafImgs[li % leafImgs.length] + ')"></span>';
    }
    if (wrap && !$('.lane__leaves', wrap)) {
      wrap.insertAdjacentHTML('beforeend',
        '<div class="lane__leaves" aria-hidden="true">' + leaves + '</div>'
      );
    }

    $$('.lane-spot', scene).forEach(function (el) {
      var sp = SPOTS[Number(el.getAttribute('data-i'))];
      el.addEventListener('click', function () {
        if (dragMoved) { dragMoved = false; return; }
        if (sp.type === 'board') { openBoard(); playCue('paper'); }
        else { openShop(sp.shop); playCue('wood'); }
      });
    });

    if (wrap) {
      wrap.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || e.pointerType !== 'mouse') return;
        drag = { x: e.clientX, moved: 0 };
        dragMoved = false;
      });
      window.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x;
        drag.x = e.clientX;
        drag.moved += Math.abs(dx);
        if (drag.moved > 8) {
          dragMoved = true;
          wrap.classList.add('is-dragging');
          jump(window.pageYOffset - dx * (span / travel));
        }
      });
      window.addEventListener('pointerup', function () {
        if (!drag) return;
        drag = null;
        wrap.classList.remove('is-dragging');
        window.setTimeout(function () { dragMoved = false; }, 60);
      });
    }

    function laneTop() {
      return lane.getBoundingClientRect().top + window.pageYOffset;
    }

    var docEl = document.documentElement;
    function jump(y) {
      var prev = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      docEl.style.scrollBehavior = prev;
    }
    function seek(p) {
      jump(laneTop() + p * span);
    }

    if (range) {
      range.addEventListener('input', function () {
        seek(Number(range.value) / 1000);
      });
    }

    function measure() {
      travel = Math.max(1, scene.getBoundingClientRect().width - window.innerWidth);
      lane.style.height = Math.round(window.innerHeight + travel + window.innerHeight * .16) + 'px';
      span = Math.max(1, lane.offsetHeight - window.innerHeight);
    }

    function update() {
      raf = 0;
      var rect = lane.getBoundingClientRect();
      var p = span > 0 ? (-rect.top) / span : 0;
      if (p < 0) p = 0; else if (p > 1) p = 1;
      if (Math.abs(p - lastP) < .0006) return;
      lastP = p;

      var panP = Math.min(1, (p * span) / travel);
      lane.style.setProperty('--pan', panP.toFixed(4));
      scene.style.transform = 'translate3d(' + (-panP * travel).toFixed(2) + 'px,0,0)';
      if (fill) fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (knob) knob.style.left = (p * 100).toFixed(3) + '%';
      if (range && document.activeElement !== range) range.value = String(Math.round(p * 1000));

      var n = Math.max(1, Math.min(SPOTS.length, 1 + Math.floor(panP * SPOTS.length)));
      if (count) {
        var txt = (n < 10 ? '0' + n : n) + ' / ' + SPOTS.length;
        if (count.textContent !== txt) count.textContent = txt;
      }

      var step = p < .18 ? 0 : p < .44 ? 1 : p < .7 ? 2 : 3;
      if (lane.getAttribute('data-step') !== String(step)) lane.setAttribute('data-step', String(step));
      chapters.forEach(function (ch, ci) { ch.classList.toggle('is-here', ci === step); });

      if (endBox) {
        var endOn = p > .84;
        endBox.classList.toggle('is-on', endOn);
        lane.classList.toggle('is-end', endOn);
        var bNote = $('.lane__note--b');
        if (bNote) bNote.style.opacity = endOn ? '0' : '';
        endBox.style.opacity = endOn ? '1' : '0';
        endBox.style.transform = endOn ? 'translate(-50%, 0) rotate(-.6deg)' : 'translate(-50%, 16px) rotate(-.6deg)';
      }
      if (hint) hint.style.opacity = p > .92 ? '0' : '';
    }

    function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
    function onResize() { measure(); lastP = -1; onScroll(); }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    measure();
    update();
  }

  var BOARD_NOTES = [
    { title: '今日天气', meta: '写在立秋后的第三天', r: '-1.6deg',
      text: '晴，微风。午后适合把竹椅搬到门口，晒一会儿太阳。谁家晒的被子别忘了收，四点以后露水就上来了。' },
    { title: '停电通知', meta: '街道办 · 周五贴', r: '1.2deg',
      text: '周六 8:00—11:00 线路检修，包子铺照常生火，糖水铺的冰柜提前存了冰。修鞋摊挪到老槐树底下，别扑空。' },
    { title: '招领', meta: '陈婆糖水铺门口', r: '2deg',
      text: '谁家的小橘猫又蹲在糖水铺门口了。不怕人，见谁都蹭裤脚。来领的时候带一小块鱼干，它认这个。' },
    { title: '慢慢生活', meta: '修鞋摊 · 老孙', r: '-2deg',
      text: '鞋底磨了别急着扔，拿来我看看。周五照常出摊，老地方。能补的，就再走一段。' },
    { title: '茶话会', meta: '茶馆 · 张奶奶', r: '1.6deg',
      text: '周日下午在老槐树下摆两张桌子，茶叶我出，开水管够。下棋的、听戏的、只想坐坐的，都来。' }
  ];

  function openBoard() {
    var lb = $('#lightbox');
    var panel = $('#lightboxPanel');
    if (!lb || !panel) return;
    panel.innerHTML =
      '<div class="board-detail">' +
        '<span class="board-detail__kicker">旧街 · 街坊留言板</span>' +
        '<h3 class="board-detail__title">今天的板子，又贴满了</h3>' +
        '<p class="board-detail__lead">点一张便签，放大看它写了什么。</p>' +
        '<div class="board-detail__notes">' +
          BOARD_NOTES.map(function (n, i) {
            return '<button type="button" class="board-detail__note" data-note="' + i + '" style="--r:' + n.r + '">' +
              '<b>' + n.title + '</b><span>' + n.text + '</span><i>点开 →</i></button>';
          }).join('') +
        '</div>' +
        '<button type="button" class="board-detail__cta" data-board-close>收起公告板 <span aria-hidden="true">×</span></button>' +
      '</div>';
    $$('[data-note]', panel).forEach(function (btn) {
      btn.addEventListener('click', function () { openBoardNote(Number(btn.getAttribute('data-note'))); });
    });
    var close = $('[data-board-close]', panel);
    if (close) close.addEventListener('click', closeLightbox);
    lb.classList.remove('is-vendor', 'is-shop', 'is-board');
    lb.classList.add('is-open', 'is-board');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openBoardNote(i) {
    var note = BOARD_NOTES[i];
    var lb = $('#lightbox');
    var panel = $('#lightboxPanel');
    if (!note || !lb || !panel) return;
    panel.innerHTML =
      '<div class="board-note-detail">' +
        '<span class="board-note-detail__kicker">街坊留言 · 第 ' + (i + 1) + ' 张</span>' +
        '<h3 class="board-note-detail__title">' + note.title + '</h3>' +
        '<p class="board-note-detail__text">' + note.text + '</p>' +
        '<div class="board-note-detail__foot">' +
          '<span>' + note.meta + '</span>' +
          '<button type="button" class="board-note-detail__back" data-board-back>← 回到公告板</button>' +
        '</div>' +
      '</div>';
    var back = $('[data-board-back]', panel);
    if (back) back.addEventListener('click', openBoard);
    lb.classList.add('is-open', 'is-board');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openShop(s) {
    if (!s) return;
    var lb = $('#lightbox');
    var panel = $('#lightboxPanel');
    if (!lb || !panel) return;
    var f = FLAVORS[s.flavor];
    var meta = [s.meta, s.keeper ? '摊主 ' + s.keeper : ''].filter(Boolean).join(' · ');
    var story = s.story || s.desc || '铺子不大，却把一条街的日子都收在里头。';
    var goods = s.goods || (f ? f.name : '');
    var goodsStory = s.goodsStory || (f ? f.desc : '');
    panel.innerHTML =
      '<div class="shop-detail" style="--shop-accent:' + s.accent + '">' +
        '<div class="shop-detail__head">' +
          '<span class="shop-detail__mark" aria-hidden="true">' + s.mark + '</span>' +
          '<div class="shop-detail__who">' +
            '<span class="shop-detail__kicker">旧街 · 可推门而入</span>' +
            '<h3 class="shop-detail__name">' + s.name + '</h3>' +
            '<span class="shop-detail__meta">' + meta + '</span>' +
          '</div>' +
        '</div>' +
        (s.quote ? '<blockquote class="shop-detail__quote">' + s.quote + '</blockquote>' : '') +
        '<section class="shop-detail__section">' +
          '<span class="shop-detail__section-label"><i>一</i>店铺与摊主故事</span>' +
          '<p class="shop-detail__story">' + story + '</p>' +
        '</section>' +
        (goods
          ? '<section class="shop-detail__section shop-detail__section--goods">' +
              '<span class="shop-detail__section-label"><i>二</i>招牌美食 / 商品</span>' +
              '<h4 class="shop-detail__goods">' + goods + '</h4>' +
              '<p class="shop-detail__story">' + goodsStory + '</p>' +
            '</section>'
          : '') +
        '<div class="shop-detail__foot">' +
          '<span class="shop-detail__seal">摊主留言</span>' +
          '<span>点开一间铺子，就是点开一段家常。</span>' +
        '</div>' +
      '</div>';
    lb.classList.remove('is-vendor', 'is-board');
    lb.classList.add('is-open', 'is-shop');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ---------------------------------------------------------
     5. Timeline (range driven)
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
     6. Vendors (dynamic)
  --------------------------------------------------------- */
  function makeAvatar(o) {
    var skin = o.skin || '#f1c8a1';
    var hairColor = o.hair || '#3a2a20';
    var head = '<ellipse cx="50" cy="44" rx="19" ry="21" fill="' + skin + '"/>' +
      '<circle cx="31" cy="46" r="4.4" fill="' + skin + '"/>' +
      '<circle cx="69" cy="46" r="4.4" fill="' + skin + '"/>';
    var face = '<circle cx="43" cy="44" r="1.9" fill="#2b1a12"/>' +
      '<circle cx="57" cy="44" r="1.9" fill="#2b1a12"/>' +
      '<path d="M38.5 38.5q4.5-2.6 9 0" fill="none" stroke="' + hairColor + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M52.5 38.5q4.5-2.6 9 0" fill="none" stroke="' + hairColor + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M50 45v4.5q-1.4 1.8-2.8.9" fill="none" stroke="#c98d68" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M44 55q6 4 12 0" fill="none" stroke="#8a4a3a" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="37" cy="50" r="3.2" fill="#e07a6a" opacity=".25"/>' +
      '<circle cx="63" cy="50" r="3.2" fill="#e07a6a" opacity=".25"/>';

    var style = '';
    if (o.style === 'scarf') {
      style = '<path d="M29 45c0-16 9-27 21-27s21 11 21 27c-4-7-11-11-21-11s-17 4-21 11Z" fill="' + (o.hat || '#c8402f') + '"/>' +
        '<path d="M66 33l12 7-3 8-10-7Z" fill="' + (o.hat || '#c8402f') + '"/>' +
        '<circle cx="76" cy="43" r="2.2" fill="#f6ecda"/>';
    } else if (o.style === 'cap') {
      style = '<path d="M31 34c0-9 8-16 19-16s19 7 19 16Z" fill="' + (o.hat || '#5b4a3a') + '"/>' +
        '<path d="M27 34h46v4c-8 3-38 3-46 0Z" fill="' + (o.hat2 || '#4a3a2c') + '"/>';
    } else if (o.style === 'chef') {
      style = '<rect x="33" y="28" width="34" height="7" rx="2" fill="#efe0c6"/>' +
        '<path d="M35 28c-4 0-7-3-7-7s4-7 8-6c1-5 5-8 9-8s8 3 9 8c4-1 8 2 8 6s-3 7-7 7Z" fill="#fff8ea"/>';
    } else if (o.style === 'bun' || o.style === 'graybun') {
      var bunColor = o.style === 'graybun' ? '#b9b0a5' : hairColor;
      style = '<path d="M31 45c0-16 8-26 19-26s19 10 19 26c-5-6-11-9-19-9s-14 3-19 9Z" fill="' + bunColor + '"/>' +
        '<circle cx="50" cy="15" r="8.5" fill="' + bunColor + '"/>';
      if (o.earrings) style += '<circle cx="30" cy="55" r="2.2" fill="#d9a441"/><circle cx="70" cy="55" r="2.2" fill="#d9a441"/>';
    } else if (o.style === 'bucket') {
      style = '<path d="M30 23c0 9 5 13 20 13s20-4 20-13Z" fill="' + (o.hat || '#7d6a4f') + '"/>' +
        '<ellipse cx="50" cy="23" rx="23" ry="6.5" fill="' + (o.hat2 || '#8a7657') + '"/>';
    }

    var extra = '';
    if (o.glasses) {
      extra += '<g fill="none" stroke="#4a3226" stroke-width="1.5">' +
        '<circle cx="43" cy="44" r="6"/><circle cx="57" cy="44" r="6"/>' +
        '<path d="M49 44h2"/><path d="M37 43l-5-2"/><path d="M63 43l5-2"/></g>';
    }
    if (o.beard === 'mustache') {
      extra += '<path d="M42 52q4-3 8 0q4-3 8 0q-4 4-8 2q-4 2-8-2Z" fill="' + hairColor + '"/>';
    } else if (o.beard === 'full') {
      extra += '<path d="M33 47c0 14 8 22 17 22s17-8 17-22c-2 8-7 12-17 12s-15-4-17-12Z" fill="' + hairColor + '" opacity=".9"/>';
    } else if (o.beard === 'stubble') {
      extra += '<path d="M36 50c2 10 7 15 14 15s12-5 14-15c-3 5-8 8-14 8s-11-3-14-8Z" fill="' + hairColor + '" opacity=".28"/>';
    }

    return '<svg class="vendor__avatar-svg" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="50" fill="' + (o.bg || '#efe0c6') + '"/>' +
      '<path d="M12 100c2-20 18-30 38-30s36 10 38 30Z" fill="' + (o.shirt || '#5a7d4f') + '"/>' +
      '<rect x="42" y="57" width="16" height="15" rx="7" fill="' + skin + '"/>' +
      head + style + face + extra +
      '</svg>';
  }

  function openVendor(v) {
    if (!v) return;
    var lb = $('#lightbox');
    var panel = $('#lightboxPanel');
    if (!lb || !panel) return;
    var accent = (v.avatar && v.avatar.shirt) || '#c8402f';
    panel.innerHTML =
      '<div class="vendor-detail" style="--vendor-accent:' + accent + '">' +
        '<div class="vendor-detail__head">' +
          '<div class="vendor-detail__avatar" aria-hidden="true">' + makeAvatar(v.avatar) + '</div>' +
          '<div class="vendor-detail__who">' +
            '<span class="vendor-detail__kicker">路上遇见的人</span>' +
            '<h3 class="vendor-detail__name">' + v.name + '</h3>' +
            '<span class="vendor-detail__trade">' + v.trade + '</span>' +
          '</div>' +
        '</div>' +
        '<blockquote class="vendor-detail__quote">' + v.quote + '</blockquote>' +
        '<div class="vendor-detail__story">' +
          '<span class="vendor-detail__story-kicker">他的故事</span>' +
          '<p>' + v.story + '</p>' +
        '</div>' +
        '<div class="vendor-detail__foot">' +
          '<span class="vendor-detail__seal">街坊记得</span>' +
          '<span>这条街上的每一张脸，都值得被慢慢认识。</span>' +
        '</div>' +
      '</div>';
    lb.classList.remove('is-shop', 'is-board');
    lb.classList.add('is-open', 'is-vendor');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ---------------------------------------------------------
     7. Food lightbox
  --------------------------------------------------------- */

  function openLightbox(f, fromShop) {
    if (!f) return;
    var lb = $('#lightbox');
    var panel = $('#lightboxPanel');
    if (!lb || !panel) return;
    panel.innerHTML =
      (fromShop
        ? '<button type="button" class="lightbox__back" data-back>← 回到「' + fromShop.name + '」</button>'
        : '') +
      '<img class="lightbox__img" src="' + f.img + '" alt="' + f.name + '" decoding="async" />' +
      '<div class="lightbox__head">' +
        '<span class="lightbox__emoji" aria-hidden="true">' + f.emoji + '</span>' +
        '<h3 class="lightbox__name">' + f.name + '</h3>' +
      '</div>' +
      '<span class="lightbox__tag">' + f.tag + '</span>' +
      '<p class="lightbox__food"><b>食物本味</b>' + f.desc + '</p>' +
      '<div class="lightbox__life">' +
        '<span class="lightbox__life-kicker">人间百味</span>' +
        '<h4 class="lightbox__life-title">' + f.lifeTitle + '</h4>' +
        '<p class="lightbox__life-text">' + f.life + '</p>' +
      '</div>';
    var back = panel.querySelector('[data-back]');
    if (back && fromShop) back.addEventListener('click', function () { openShop(fromShop); });
    lb.classList.remove('is-vendor', 'is-shop', 'is-board');
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    var lb = $('#lightbox');
    if (!lb) return;
    lb.classList.remove('is-open', 'is-vendor', 'is-shop', 'is-board');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  var lbClose = $('#lightboxClose');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  var lbEl = $('#lightbox');
  if (lbEl) lbEl.addEventListener('click', function (e) { if (e.target === lbEl) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLightbox(); closeMenu(); }
  });

  /* ---------------------------------------------------------
     8. Night order (random dish)
  --------------------------------------------------------- */
  function buildNight() {
    var btn = $('#orderBtn');
    if (!btn) return;
    var name = $('#orderName'), desc = $('#orderDesc'), img = $('#orderImg');
    var detail = $('#orderDetail');
    var symptom = $('#orderSymptom'), yi = $('#orderYi'), ji = $('#orderJi');
    var last = -1;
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
      playCue('wood');
      if (img) {
        img.classList.remove('is-pop');
        img.src = o.img;
        img.alt = o.name;
        void img.offsetWidth; // reflow to restart animation
        img.classList.add('is-pop');
      }
      btn.textContent = '再来一串';
    });
  }

  /* ---------------------------------------------------------
     9. Counters
  --------------------------------------------------------- */
  function initCounters() {
    var counters = $$('.counter');
    if (!counters.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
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
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, idx) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = Number(el.getAttribute('data-delay') || 0);
          window.setTimeout(function () { el.classList.add('is-in'); }, delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     11. Bars
  --------------------------------------------------------- */
  function initBars() {
    var rows = $$('.bar__row');
    if (!rows.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    rows.forEach(function (r) { io.observe(r); });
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
    if (!('IntersectionObserver' in window)) { rail.classList.add('is-live'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        rail.classList.add('is-live');
        io.disconnect();
      });
    }, { threshold: 0.15 });
    io.observe(rail);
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
      section.appendChild(rail);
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
        'a, button, input, textarea, select, label, summary, [role="button"], .stall, .flavor, .timeline__range, .scene-toggle, .nav, .sniff, .lightbox, .memory-tag'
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
     Init
  --------------------------------------------------------- */
  function init() {
    // restore scene
    var saved = null;
    try { saved = window.localStorage.getItem('shijing-scene'); } catch (e) { saved = null; }
    if (saved === 'night') setScene('night'); else setScene('dawn');

    initLane();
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
