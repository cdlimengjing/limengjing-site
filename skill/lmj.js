/* 李梦境AIGC 顶栏字标动效：页面加载完开播，之后像 GIF 一样每 6.2 秒循环一次；悬停立即重播 */
(function(){
  var CYCLE=6200,FADE=350,started=false,timers=[];
  var logos=function(){return document.querySelectorAll('svg.hlogo')};
  function restart(v){
    if(!v.getAnimations)return;
    v.classList.remove('out');
    v.getAnimations({subtree:true}).forEach(function(a){a.cancel();a.play()});
  }
  function loop(){
    timers.forEach(clearTimeout);timers=[];
    timers.push(setTimeout(function(){logos().forEach(function(v){v.classList.add('out')})},CYCLE-FADE));
    timers.push(setTimeout(function(){logos().forEach(restart);loop()},CYCLE));
  }
  function go(){if(started)return;started=true;logos().forEach(function(v){v.classList.add('go')});loop()}
  function start(){var f=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();f.then(function(){setTimeout(go,300)})}
  if(document.readyState==='complete')start();else addEventListener('load',start);
  setTimeout(go,5000);
  document.addEventListener('mouseover',function(e){
    var b=e.target.closest&&e.target.closest('.brand');if(!b||b.contains(e.relatedTarget)||!started)return;
    var v=b.querySelector('svg.hlogo');if(!v)return;restart(v);loop();
  });
})();
