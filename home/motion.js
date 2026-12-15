/* 李梦境AIGC 主页动效（2026-12-15）：数字翻牌、16 年存档时间线、像素引路标题、像素进度条、复制炸像素、戳 logo 彩蛋。
   规则：页面默认就是最终状态；只有浏览器允许动效时，才在这里把元素放回「待播」再播。不改 lmj.js 的循环。 */
(function(){
'use strict';
var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var COLORS=['#F6C343','#F29A38','#E8542F','#E2457A','#B04AC9'];
var canIO='IntersectionObserver' in window;
var raf=window.requestAnimationFrame||function(f){return setTimeout(function(){f(Date.now())},16)};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function el(tag,cls){var e=document.createElement(tag);if(cls)e.className=cls;return e}
function rnd(a,b){return a+Math.random()*(b-a)}

/* ---------- 5 复制：按钮处炸开一小撮像素 ---------- */
window.lmjFx={burst:function(target){
  if(RM||!target||!target.getBoundingClientRect||!document.body.animate)return;
  var r=target.getBoundingClientRect(),box=el('div','bst');
  box.style.transform='translate('+(r.left+r.width/2)+'px,'+(r.top+r.height/2)+'px)';
  document.body.appendChild(box);
  var n=18,left=n;
  for(var i=0;i<n;i++){
    var p=el('i');p.style.background=COLORS[i%COLORS.length];box.appendChild(p);
    var a=(i/n)*Math.PI*2+rnd(-.25,.25),d=rnd(40,96),x=Math.cos(a)*d,y=Math.sin(a)*d-14,s=rnd(.7,1.4);
    p.animate([{transform:'translate(0,0) scale('+s+') rotate(0deg)',opacity:1},
               {transform:'translate('+x*.8+'px,'+y*.8+'px) scale('+s+') rotate(90deg)',opacity:1,offset:.55},
               {transform:'translate('+x+'px,'+(y+26)+'px) scale(.3) rotate(180deg)',opacity:0}],
              {duration:rnd(620,820),easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'}).onfinish=function(){if(--left===0)box.remove()};
  }
}};

/* ---------- 4b 像素滚动进度条（贴在顶栏下沿里面，logo 不动） ---------- */
(function(){
  var top=$('#top');if(!top)return;
  var bar=el('span','sp');bar.setAttribute('aria-hidden','true');top.appendChild(bar);
  var ticking=false;
  function upd(){ticking=false;var h=document.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,Math.max(0,scrollY/h)):0;
    // 按 6px 一格取整，进度永远是整颗像素
    var w=bar.clientWidth||1,cells=Math.round(p*w/6)*6;bar.style.setProperty('--sp',Math.min(100,cells/w*100)+'%')}
  addEventListener('scroll',function(){if(!ticking){ticking=true;raf(upd)}},{passive:true});
  addEventListener('resize',upd);upd();
})();

/* ---------- 4a 大标题：先飞来几颗像素占位，再浮出标题 ---------- */
(function(){
  var hs=$$('#exp h2,#works h2,#make h2,#contact h2');if(!hs.length||RM||!canIO||!document.body.animate)return;
  // 像素拼成 logo 里那样的阶梯三角：3 列 3/2/1 颗
  var SHAPE=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]];
  hs.forEach(function(h){h.classList.add('h2a','wait')});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);play(e.target)})},{rootMargin:'0px 0px -12% 0px',threshold:.01});
  hs.forEach(function(h){io.observe(h)});
  function play(h){
    var fs=parseFloat(getComputedStyle(h).fontSize)||60,s=Math.max(7,Math.round(fs*.11)),g=s+2;
    var wrap=el('span','pxs');wrap.setAttribute('aria-hidden','true');wrap.style.setProperty('--s',s+'px');
    // 占位放在标题第一个字的位置，竖直居中
    wrap.style.top=(h.clientHeight/2-g*1.5)+'px';
    h.parentNode.insertBefore(wrap,h);
    var pr=h.parentNode;if(getComputedStyle(pr).position==='static')pr.style.position='relative';
    wrap.style.left=h.offsetLeft+'px';wrap.style.top=(h.offsetTop+h.clientHeight/2-g*1.5)+'px';
    var left=SHAPE.length;
    SHAPE.forEach(function(c,i){
      var p=el('i');p.style.background=COLORS[(c[0]+c[1])%COLORS.length];p.style.left=c[0]*g+'px';p.style.top=c[1]*g+'px';wrap.appendChild(p);
      var dx=rnd(-60,220),dy=rnd(-120,-30),dl=i*55;
      p.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.4)',opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}],
                {duration:560,delay:dl,easing:'cubic-bezier(.22,.9,.3,1)',fill:'both'});
      p.animate([{transform:'none',opacity:1},{transform:'translateY(-'+g+'px) scale(.2)',opacity:0}],
                {duration:380,delay:900+i*30,easing:'ease-in',fill:'forwards'}).onfinish=function(){if(--left===0)wrap.remove()};
    });
    setTimeout(function(){h.classList.add('rise');h.classList.remove('wait')},620);
  }
})();

/* ---------- 2 + 3 经历：16 年存档时间线 + 数字从改前翻到改后 ---------- */
(function(){
  var tl=$('#exp .tl');if(!tl)return;
  var cards=$$('#exp .tl>div');if(!cards.length)return;
  var mqV=window.matchMedia?matchMedia('(max-width:1100px)'):{matches:false};
  var rail=el('span','tlr'),track=el('span','rtk'),fill=el('span','fl');rail.setAttribute('aria-hidden','true');
  rail.appendChild(track);rail.appendChild(fill);
  var nodes=cards.map(function(){var n=el('span','nd');rail.appendChild(n);return n});
  tl.insertBefore(rail,tl.firstChild);   // 放最前，不影响 .tl div:last-child 的排版
  var pos=[],len=1,vert=false,shown=0,target=0,lit=cards.map(function(){return false}),done=false,last=0,runningLoop=false;
  var numCards=cards.filter(function(c){return c.querySelector('.now')});
  if(!RM)numCards.forEach(function(c){c.classList.add('mx')});

  function layout(){
    vert=mqV.matches;var tr=tl.getBoundingClientRect();
    pos=cards.map(function(c){var r=c.getBoundingClientRect();return vert?(r.top-tr.top+30):(r.left-tr.left+22)});
    var a=pos[0],b=pos[pos.length-1];len=Math.max(1,b-a);
    if(vert){rail.style.width='';rail.style.left='';rail.style.top=a+'px';rail.style.height=len+'px';}
    else{rail.style.height='';rail.style.top='';rail.style.left=a+'px';rail.style.width=len+'px';}
    nodes.forEach(function(n,i){var o=(pos[i]-a)+'px';if(vert){n.style.top=o;n.style.left=''}else{n.style.left=o;n.style.top=''}});
    draw();
  }
  function want(){
    var vh=innerHeight,r=tl.getBoundingClientRect();
    if(vert){var tip=vh*.64-(r.top+pos[0]);return Math.max(0,Math.min(1,tip/len))}
    // 横向：整排卡片全露出来时开始画，再往下滚 35% 屏高画完
    return Math.max(0,Math.min(1,(vh-r.bottom)/(vh*.35)));
  }
  function draw(){
    rail.style.setProperty('--p',shown.toFixed(4));
    var at=pos[0]+shown*len;
    cards.forEach(function(c,i){if(!lit[i]&&at>=pos[i]-.5){lit[i]=true;light(i)}});
    if(!done&&lit[lit.length-1]){done=true;var sv=el('span','sv');sv.textContent='已存档 ✓';if(!RM)sv.classList.add('in');cards[cards.length-1].appendChild(sv)}
  }
  function light(i){
    var c=cards[i],n=nodes[i];c.classList.add('lit');n.classList.add('on');
    if(!RM){c.classList.add('ding');n.classList.add('ding');setTimeout(function(){c.classList.remove('ding');n.classList.remove('ding')},900);setTimeout(function(){flipNum(c)},180)}
  }
  function loop(now){
    var dt=Math.min(64,now-(last||now));last=now;
    if(shown<target){shown=Math.min(target,shown+dt/1500);draw()}
    if(shown<target)raf(loop);else{runningLoop=false;last=0}
  }
  function onScroll(){if(done&&shown>=1)return;var t=want();if(t>target)target=t;
    if(RM){shown=target;draw();return}
    if(!runningLoop&&shown<target){runningLoop=true;last=0;raf(loop)}}
  // 数字：改前先亮一下 → 划掉 → 改后翻上来（数字从改前滚到改后）→ 回到正文颜色。每张卡只播一次
  function flipNum(c){
    if(!c.classList.contains('mx')||c.dataset.fx)return;c.dataset.fx='1';
    var now=c.querySelector('.now'),fin=now.textContent,from=now.getAttribute('data-from');
    c.classList.add('m1');
    setTimeout(function(){c.classList.add('m2')},420);
    setTimeout(function(){
      c.classList.add('m3');
      var m=fin.match(/-?\d+(?:\.\d+)?/);
      if(from!==null&&m){
        var a=parseFloat(from),b=parseFloat(m[0]),pre=fin.slice(0,m.index),suf=fin.slice(m.index+m[0].length),t0=0;
        now.textContent=pre+Math.round(a)+suf;
        var tick=function(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/750),e=1-Math.pow(1-k,3);now.textContent=pre+Math.round(a+(b-a)*e)+suf;if(k<1)raf(tick);else now.textContent=fin};
        raf(tick);
      }else{now.classList.add('flip')}
    },900);
    setTimeout(function(){c.classList.add('m4')},2100);
  }
  layout();
  var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(layout,120)});
  if(mqV.addEventListener)mqV.addEventListener('change',layout);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
  addEventListener('load',layout);
  if(RM){shown=target=1;draw()}
  else{addEventListener('scroll',onScroll,{passive:true});onScroll()}
})();

/* ---------- 6a 彩蛋：连点顶栏 logo 5 下 ---------- */
(function(){
  var brand=$('#top .brand');if(!brand)return;
  var svg=brand.querySelector('svg.hlogo'),c=svg&&svg.querySelector('.lc'),n=0,t=0,tip=null,tipT=0;
  brand.addEventListener('click',function(e){
    e.preventDefault();                    // logo 是 href="#"：不改地址栏、不跳页，只回到顶部
    clearTimeout(t);t=setTimeout(function(){n=0},1400);n++;
    if(n===1)window.scrollTo({top:0,behavior:RM?'auto':'smooth'});
    if(n>=5){n=0;poke()}
  });
  function poke(){
    var top=$('#top');if(tip)tip.remove();clearTimeout(tipT);
    tip=el('span','poke');tip.setAttribute('role','status');tip.textContent='别戳了，痒';top.appendChild(tip);
    var wait=flip();
    tipT=setTimeout(function(){var x=tip;if(!x)return;x.classList.add('bye');setTimeout(function(){x.remove();if(tip===x)tip=null},320)},Math.max(1800,wait+900));
  }
  // C 再翻一次面：用 Web Animations 叠在原动画上面，播完自动回到原循环，不碰 lmj.js
  function flip(){
    if(RM||!c||!c.animate)return 0;
    var base=(c.getAnimations?c.getAnimations():[]).filter(function(a){return a.animationName==='lmj-c'})[0];
    var ct=base&&base.currentTime!=null?Number(base.currentTime):9999,wait=0;
    var LAND=4400,FADE=5800,CYCLE=6200,DUR=800;
    if(ct<LAND)wait=LAND-ct;                       // C 还在掉下来，等它落地再翻
    else if(ct+DUR>FADE&&ct<CYCLE)wait=CYCLE-ct+LAND; // 快到循环淡出了，等下一轮落地
    setTimeout(function(){
      c.animate([{transform:'translateY(0) scale(1,1)'},{transform:'translateY(-14px) scale(0,1)',offset:.25},{transform:'translateY(-18px) scale(-1,1)',offset:.5},{transform:'translateY(-14px) scale(0,1)',offset:.75},{transform:'translateY(0) scale(1,1)'}],{duration:DUR,easing:'ease-in-out'});
    },wait);
    return wait+DUR;
  }
})();
})();
