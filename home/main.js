
const P=["请稍等，正在为您查询","感谢您的耐心等待","已为您转接专员","非常理解您的心情","这边帮您登记一下","还有其他可以帮您的吗","给您带来不便非常抱歉","问题已为您加急处理","请问还在线吗","祝您生活愉快","您的反馈我们已经记录","马上为您处理"];
const bg=document.getElementById('bg');
for(let i=0;i<8;i++){const r=document.createElement('div');r.className='row'+(i%2?' r':'');r.style.setProperty('--d',(70+i*13)+'s');
 let s='';for(let k=0;k<2;k++)for(let j=0;j<P.length;j++){const t=P[(j+i*5)%P.length];s+=`<span${(i==3&&j==2)||(i==6&&j==7)?' class="hl"':''}>${t}</span>`}
 r.innerHTML=s;r.style.transform=`translateX(${-i*7}%)`;bg.appendChild(r)}
const d=new Date();document.getElementById('sys').textContent=`今天 ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')} 你发起了咨询`;
const text=[["有","什","么","可","以"],["帮","您","？"]];
const h1=document.getElementById('h1');let chars=[];
text.forEach((line,li)=>{line.forEach(c=>{const s=document.createElement('span');s.className='c'+(li?' blue':'');s.textContent=c;h1.appendChild(s);chars.push(s)});if(!li)h1.appendChild(document.createElement('br'))});
const caret=document.createElement('span');caret.className='caret';h1.prepend(caret);
const on=(el,t)=>setTimeout(()=>el.classList.add('on'),t);
on(document.getElementById('hello'),200);
chars.forEach((c,i)=>setTimeout(()=>{c.classList.add('on');c.after(caret)},600+i*140+(i>=5?220:0)));
const tEnd=600+chars.length*140+400;
on(document.getElementById('sub'),tEnd);on(document.getElementById('win'),tEnd+200);
const th=document.getElementById('th'),ty=document.getElementById('ty');
const bs=[...th.querySelectorAll('.b')];let t=tEnd+900;
bs.forEach(b=>{if(b.classList.contains('me')){setTimeout(()=>ty.classList.add('on'),t);t+=900;setTimeout(()=>ty.classList.remove('on'),t);}on(b,t);setTimeout(()=>th.scrollTop=th.scrollHeight,t+60);t+=b.classList.contains('me')?700:550;});
setTimeout(()=>{ty.classList.add('on');th.scrollTop=th.scrollHeight},t+300);setTimeout(()=>th.scrollTop=th.scrollHeight,t+1000);
const A={
 works:['看全部 AI 作品','MV、短剧、历史科普、热点解读、封面设计，一共十几部，往下滑就能看到。<br><a class="lk" href="#works">去看作品 ↓</a>'],
 exp:['15 年的经历','京东 8 年，从一线电话客服做到服务项目经理；后来在云集、滴滴、盒马做服务体验；现在在美团做体验运营，负责部门 AI 化转型。<br><a class="lk" href="https://lxf.limengjing.com/">看完整简历 →</a>'],
 game:['你还做过什么','用 AI 写了一个双人对战的网页游戏《背单词擂台》，在教室一体机上就能玩。<br><a class="lk" href="https://word.limengjing.com/">去玩一局 →</a>'],
 contact:['怎么找你合作','邮箱 1411654789@qq.com，微信 bAoNImA。AI 视频定制、AI 落地、服务体验咨询都可以聊。<br><a class="lk" href="#contact">联系方式 ↓</a>']};
let busy=false;
function ask(k){if(busy||!A[k])return;busy=true;const [q,a]=A[k];
 const u=document.createElement('div');u.className='b you on';u.textContent=q;th.insertBefore(u,ty);ty.classList.remove('on');th.scrollTop=th.scrollHeight;
 setTimeout(()=>{ty.classList.add('on');th.scrollTop=th.scrollHeight},350);
 setTimeout(()=>{ty.classList.remove('on');const m=document.createElement('div');m.className='b me on';m.innerHTML=a;th.insertBefore(m,ty);th.scrollTop=th.scrollHeight;busy=false},1300);}
document.getElementById('chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)ask(c.dataset.k)});
document.getElementById('inp').addEventListener('click',()=>ask('contact'));
document.getElementById('wx').addEventListener('click',e=>{e.preventDefault();navigator.clipboard&&navigator.clipboard.writeText('bAoNImA');const c=document.getElementById('copy');c.classList.add('on');setTimeout(()=>c.classList.remove('on'),1600)});

;(()=>{const top=document.getElementById('top'),links=[...document.querySelectorAll('#nav a')];
const f=()=>top.classList.toggle('sc',scrollY>20);addEventListener('scroll',f,{passive:true});f();
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));t&&io.observe(t)});
addEventListener('scroll',()=>{if(scrollY<200)links.forEach(a=>a.classList.remove('on'))},{passive:true});})();
