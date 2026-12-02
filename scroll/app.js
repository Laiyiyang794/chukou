// 出海口 · 电子画册交互
(function(){
  var bar = document.getElementById('progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('#bar nav a'));
  var screens = Array.prototype.slice.call(document.querySelectorAll('section.screen'));

  // 滚动进度
  function onScroll(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) : 0;
    if(bar) bar.style.width = (p*100).toFixed(2) + '%';
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // 高亮当前章节
  var map = {};
  links.forEach(function(a){
    var id = a.getAttribute('href').replace('#','');
    var el = document.getElementById(id);
    if(el) map[id] = el;
  });
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var id = e.target.id;
        links.forEach(function(a){
          a.classList.toggle('on', a.getAttribute('href') === '#'+id);
        });
      }
    });
  }, {rootMargin:'-40% 0px -50% 0px'});
  Object.keys(map).forEach(function(k){ obs.observe(map[k]); });

  // 键盘翻页
  function nextScreen(dir){
    var h = document.documentElement.clientHeight;
    var cur = document.documentElement.scrollTop;
    var target;
    if(dir === 1){
      target = Math.min(cur + h, document.documentElement.scrollHeight - h);
    }else{
      target = Math.max(cur - h, 0);
    }
    window.scrollTo({top:target, behavior:'smooth'});
  }
  window.addEventListener('keydown', function(e){
    if(e.key==='ArrowDown' || e.key==='PageDown' || e.key===' '){
      e.preventDefault(); nextScreen(1);
    }else if(e.key==='ArrowUp' || e.key==='PageUp'){
      e.preventDefault(); nextScreen(-1);
    }else if(e.key==='Home'){
      e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'});
    }
  });

  // 平滑锚点（保留系统默认，这里仅对 nav 用）
  links.forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      var el = document.getElementById(a.getAttribute('href').replace('#',''));
      if(el) el.scrollIntoView({behavior:'smooth'});
    });
  });
})();
