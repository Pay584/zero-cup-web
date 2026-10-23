(function () {
  'use strict';

  var COLORS = ['#ffd27a', '#ff9a6a', '#ffb3c1', '#9fd6c8', '#ffcf8a'];
  var CRACKER_COLORS = ['#c8402f', '#e2552b', '#f0b04a', '#8f1f1a'];
  var layer = null;

  function ensureLayer() {
    if (layer && layer.parentNode) return layer;
    layer = document.getElementById('clickFireworks');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'clickFireworks';
      layer.className = 'click-fireworks';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  function bloom(x, y) {
    var host = ensureLayer();
    var fw = document.createElement('div');
    fw.className = 'fw fw--click';
    fw.style.left = x + 'px';
    fw.style.top = y + 'px';
    fw.style.setProperty('--fw', COLORS[Math.floor(Math.random() * COLORS.length)]);

    var count = 16 + Math.floor(Math.random() * 6);
    for (var i = 0; i < count; i++) {
      var dot = document.createElement('i');
      dot.style.setProperty('--a', (i * (360 / count) + Math.random() * 9) + 'deg');
      dot.style.setProperty('--d', (42 + Math.random() * 54) + 'px');
      fw.appendChild(dot);
    }

    host.appendChild(fw);
    window.setTimeout(function () {
      if (fw.parentNode) fw.parentNode.removeChild(fw);
    }, 1350);
  }

  function cracker(x, y) {
    var host = ensureLayer();
    var box = document.createElement('div');
    box.className = 'firecracker';
    box.style.left = x + 'px';
    box.style.top = y + 'px';

    var count = 16 + Math.floor(Math.random() * 9);
    for (var i = 0; i < count; i++) {
      var paper = document.createElement('b');
      paper.className = 'firecracker__paper';
      paper.style.setProperty('--a', (i * (360 / count) + Math.random() * 14) + 'deg');
      paper.style.setProperty('--d', (26 + Math.random() * 62) + 'px');
      paper.style.setProperty('--r', (-280 + Math.random() * 560) + 'deg');
      paper.style.setProperty('--w', (3 + Math.random() * 3.5) + 'px');
      paper.style.setProperty('--h', (5 + Math.random() * 6) + 'px');
      paper.style.setProperty('--pc', CRACKER_COLORS[Math.floor(Math.random() * CRACKER_COLORS.length)]);
      box.appendChild(paper);
    }

    host.appendChild(box);
    window.setTimeout(function () {
      if (box.parentNode) box.parentNode.removeChild(box);
    }, 1120);
  }

  document.addEventListener('click', function (e) {
    var scene = document.documentElement.getAttribute('data-scene');
    if (scene !== 'night' && scene !== 'dawn') return;
    if (!e.clientX && !e.clientY) return;
    if (scene === 'night') bloom(e.clientX, e.clientY);
    else cracker(e.clientX, e.clientY);
  });
})();
