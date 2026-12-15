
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
 exp:['16 年的经历','京东 8 年，从一线电话客服做到服务项目经理；后来在云集、滴滴、盒马做服务体验；现在在美团做体验运营，负责部门 AI 化转型。<br><a class="lk" href="https://lxf.limengjing.com/">看完整简历 →</a>'],
 game:['你还做过什么','用 AI 写了一个双人对战的网页游戏《背单词擂台》，在教室一体机上就能玩。<br><a class="lk" href="https://word.limengjing.com/">去玩一局 →</a>'],
 contact:['怎么找你合作','邮箱 1411654789@qq.com，微信 bAoNImA。AI 视频定制、AI 落地、服务体验咨询都可以聊。<br><a class="lk" href="#contact">联系方式 ↓</a>']};
let busy=false;
function ask(k,qq){if(busy||!A[k])return;busy=true;const q=qq||A[k][0],a=A[k][1];
 const u=document.createElement('div');u.className='b you on';u.textContent=q;th.insertBefore(u,ty);ty.classList.remove('on');th.scrollTop=th.scrollHeight;
 setTimeout(()=>{ty.classList.add('on');th.scrollTop=th.scrollHeight},350);
 setTimeout(()=>{ty.classList.remove('on');const m=document.createElement('div');m.className='b me on';m.innerHTML=a;th.insertBefore(m,ty);th.scrollTop=th.scrollHeight;busy=false},1300);}
document.getElementById('chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)ask(c.dataset.k)});
A.hi=['','你好！我是李梦境，做了 16 年服务体验，现在也在做 AI 视频和 AI 落地。想看作品、经历，还是聊合作？'];
A.ai=['','AI 这块我主要做三件事：用 AI 做剧情视频和科普短片，用前沿 Agent 测模型能力，再把 AI 用到服务体验的工作里。<br><a class="lk" href="#works">去看作品 ↓</a>'];
A.no=['','这个问题我想直接跟你聊。加微信 bAoNImA，或者发邮件到 1411654789@qq.com，通常很快回。<br><a class="lk" href="#contact">联系方式 ↓</a>'];
const R=[['contact',/合作|联系|微信|邮箱|找你|报价|价格|多少钱|收费|定制|约/],['game',/游戏|单词|擂台|还做|其他|别的/],['works',/作品|视频|MV|mv|短剧|科普|封面|案例|片/],['exp',/经历|简历|工作|京东|美团|滴滴|盒马|云集|履历|多少年|背景|你是谁|做什么/],['ai',/AI|ai|Ai|人工智能|模型|Agent|agent|智能体/],['hi',/^(你好|您好|hi|hello|嗨|在吗|在不在)/i]];
const f=document.getElementById('inp'),qi=document.getElementById('q');

/* ===== AI 聊天：输入框走 /api/chat，失败就静默回到上面的关键词回答；快捷按钮仍走本地 ===== */
const API='/api/chat',TIMEOUT=12000,H=[];
const LINK_OK=['limengjing.com','douyin.com','xiaohongshu.com','bilibili.com','x.com','kuaishou.com','weixin.qq.com','channels.weixin.qq.com'];
const rid=()=>{const b=new Uint8Array(16);crypto.getRandomValues(b);return Array.from(b,x=>x.toString(16).padStart(2,'0')).join('')};
let vid='';try{vid=localStorage.getItem('lmj_vid')||'';if(!/^[A-Za-z0-9_-]{8,64}$/.test(vid)){vid=rid();localStorage.setItem('lmj_vid',vid)}}catch(e){vid=rid()}
const okHost=h=>{h=h.toLowerCase();return LINK_OK.some(d=>h===d||h.endsWith('.'+d))};
// 只用文本节点 + createElement('a') 拼回复，绝不用 innerHTML；白名单外的网址按普通文字显示
function renderReply(el,text){
 // 第 1 组：带协议的网址；第 3 组：裸域名（如 word.limengjing.com），第 2 组保证它前面不是 @ 或字母数字（排除邮箱）。不用后行断言，老 iOS Safari 也能解析
 const re=/(https?:\/\/[^\s<>"'`，。；！？、（）()【】\[\]{}|\\]+)|(^|[^@\w.\-\/])((?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?:\/[^\s<>"'`，。；！？、（）()【】\[\]{}|\\]*)?)/gi;let last=0,m;
 const txt=t=>{if(t){const s=document.createElement('span');s.textContent=t;el.appendChild(s)}};
 while((m=re.exec(text))){const start=m[1]?m.index:m.index+m[2].length,raw=(m[1]||m[3]).replace(/[.,!?;:'"]+$/,''),end=start+raw.length;txt(text.slice(last,start));
  let u=null;try{u=new URL(m[1]?raw:'https://'+raw)}catch(e){}
  if(u&&u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&okHost(u.hostname)){const a=document.createElement('a');a.href=u.href;a.textContent=raw;a.target='_blank';a.rel='noopener noreferrer';el.appendChild(a)}else txt(raw);
  last=end;re.lastIndex=Math.max(end,m.index+1)}
 txt(text.slice(last))}
const localAnswer=v=>A[(R.find(r=>r[1].test(v))||['no'])[0]][1];
async function callAI(v){
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),TIMEOUT);
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:v,history:H.slice(-6),vid}),signal:ac.signal,credentials:'same-origin',cache:'no-store'});
  if(!r.ok)return null;const d=await r.json();
  return d&&!d.fallback&&typeof d.reply==='string'&&d.reply.trim()?{reply:d.reply.slice(0,600),sig:typeof d.sig==='string'?d.sig:''}:null}
 catch(e){return null}finally{clearTimeout(tm)}}
/* ===== 动效 1：等回答时说碎碎念，回答回来按字蹦出来；用户开了「减少动态效果」就全部直接显示 ===== */
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const CHAT=['翻小本本中…','在想怎么吹自己…','快了快了，在核队服…','16 年的事有点多，挑重点…','打字慢，别催别催…','这题我会，组织下语言…','先抿口茶，马上…','老客服的毛病，先把话术过一遍…'];
const tt=ty.querySelector('.tt');let chatT=0,chatI=0;
function chatterOn(){ty.classList.add('on','ai');th.scrollTop=th.scrollHeight;if(RM){tt.textContent='正在输入…';return}
 chatI=Math.floor(Math.random()*CHAT.length);tt.textContent=CHAT[chatI];clearInterval(chatT);
 chatT=setInterval(()=>{tt.classList.add('sw');setTimeout(()=>{chatI=(chatI+1)%CHAT.length;tt.textContent=CHAT[chatI];tt.classList.remove('sw');th.scrollTop=th.scrollHeight},220)},2100)}
function chatterOff(){clearInterval(chatT);chatT=0;tt.classList.remove('sw');ty.classList.remove('on','ai');tt.textContent='正在输入…'}
// 把已经安全拼好的节点（src 里）一点点搬进气泡：文字按字出，链接、换行整段出。只动 Text 节点的 data，不碰 innerHTML
function streamInto(m,src,done){
 const q=[...src.childNodes];
 if(RM){q.forEach(n=>m.appendChild(n));th.scrollTop=th.scrollHeight;done();return}
 const plain=n=>n.nodeType===3||(n.nodeType===1&&n.tagName==='SPAN'&&!n.querySelector('a'));
 const total=q.reduce((t,n)=>t+(plain(n)?n.textContent.length:0),0);
 const per=total>110?Math.max(5,2800/total):25;
 let shown=0,t0=performance.now(),cur=null,full='',k=0;
 function next(){const n=q.shift();if(!n)return false;
  if(plain(n)){full=n.textContent;k=0;if(n.nodeType===3){cur=document.createTextNode('');m.appendChild(cur)}else{const s=n.cloneNode(false);cur=document.createTextNode('');s.appendChild(cur);m.appendChild(s)}}
  else{if(n.nodeType===1&&n.tagName!=='BR')n.classList.add('pop');m.appendChild(n);cur=null}
  return true}
 function step(now){const want=Math.floor((now-t0)/per);
  while(shown<want){if(!cur){if(!next()){th.scrollTop=th.scrollHeight;done();return}continue}
   const take=Math.min(full.length-k,want-shown);k+=take;shown+=take;cur.data=full.slice(0,k);if(k>=full.length)cur=null}
  th.scrollTop=th.scrollHeight;requestAnimationFrame(step)}
 requestAnimationFrame(step)}
async function askAI(v){if(busy)return;busy=true;
 const u=document.createElement('div');u.className='b you on';u.textContent=v;th.insertBefore(u,ty);th.scrollTop=th.scrollHeight;
 const t0=Date.now();const tw=setTimeout(chatterOn,350);
 const res=await callAI(v);
 setTimeout(()=>{clearTimeout(tw);chatterOff();const m=document.createElement('div');m.className='b me on';const src=document.createElement('div');
  if(res){m.classList.add('ai');renderReply(src,res.reply);H.push({role:'user',content:v},{role:'assistant',content:res.reply,sig:res.sig});while(H.length>6)H.shift()}
  else src.innerHTML=localAnswer(v); // 回退：只用本文件里写死的关键词答案，不含任何接口返回的内容
  th.insertBefore(m,ty);th.scrollTop=th.scrollHeight;streamInto(m,src,()=>{busy=false})},Math.max(0,1300-(Date.now()-t0)))}
/* ===== 彩蛋：输入「老样子」不调接口，直接回麦当劳的梗 ===== */
const OLD='好嘞，老样子一份！板烧鸡腿堡套餐，可乐少冰，薯条要刚出锅那批——等等，这是我的个人主页，不是麦当劳柜台。\n不过这句我还真接得住：我做了个 Skill 叫「麦味时光锚点」，你跟 AI 说一句「老样子」，它从搜店一路帮你下到最省钱的那一单，顺手把这顿记进你的点餐时光档案。开源在 skill.limengjing.com，拿去用，别客气。';
const isOld=v=>v.replace(/[\s\p{P}\p{S}]/gu,'')==='老样子';
function askOld(v){if(busy)return;busy=true;
 const u=document.createElement('div');u.className='b you on';u.textContent=v;th.insertBefore(u,ty);th.scrollTop=th.scrollHeight;
 setTimeout(()=>{ty.classList.add('on','ai');tt.textContent=RM?'正在输入…':'这单我熟…';th.scrollTop=th.scrollHeight},350);
 setTimeout(()=>{chatterOff();const m=document.createElement('div');m.className='b me on ai';const src=document.createElement('div');renderReply(src,OLD);
  th.insertBefore(m,ty);th.scrollTop=th.scrollHeight;streamInto(m,src,()=>{busy=false})},1400)}
f.addEventListener('submit',e=>{e.preventDefault();const v=qi.value.trim().slice(0,150);if(!v||busy)return;qi.value='';if(isOld(v))askOld(v);else askAI(v)});
/* ===== 复制邮箱 / 微信：复制 + 提示 + 按钮处炸一小撮像素（像素在 motion.js） ===== */
function copyText(t){try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).catch(()=>{});return}}catch(e){}
 try{const x=document.createElement('textarea');x.value=t;x.setAttribute('readonly','');x.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(x);x.select();document.execCommand('copy');x.remove()}catch(e){}}
let copyT=0;
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-copy]');if(!el)return;e.preventDefault();copyText(el.dataset.copy);
 const c=document.getElementById('copy');c.classList.add('on');clearTimeout(copyT);copyT=setTimeout(()=>c.classList.remove('on'),1800);
 window.lmjFx&&window.lmjFx.burst(el)});

;(()=>{const top=document.getElementById('top'),links=[...document.querySelectorAll('#nav a')];
const f=()=>top.classList.toggle('sc',scrollY>20);addEventListener('scroll',f,{passive:true});f();
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));t&&io.observe(t)});
addEventListener('scroll',()=>{if(scrollY<200)links.forEach(a=>a.classList.remove('on'))},{passive:true});})();
