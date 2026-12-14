/* 李梦境AIGC 顶栏字标动效：等页面和字体就绪后再播；悬停 logo 重播 */
(function(){
  var done=false;
  function go(){if(done)return;done=true;document.querySelectorAll('svg.hlogo').forEach(function(s){s.classList.add('go')})}
  function start(){var f=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();f.then(function(){setTimeout(go,300)})}
  if(document.readyState==='complete')start();else addEventListener('load',start);
  setTimeout(go,5000);
  document.addEventListener('mouseover',function(e){
    var b=e.target.closest&&e.target.closest('.brand');if(!b||b.contains(e.relatedTarget))return;
    var v=b.querySelector('svg.hlogo');if(!v||!v.classList.contains('go')||!v.getAnimations)return;
    v.getAnimations({subtree:true}).forEach(function(a){a.cancel();a.play()});
  });
})();
