(function(){
'use strict';
function installMenus(doc){
 const mobile=doc.querySelector('#nav-mobile-top');
 for(const [bar,menu] of [['#navigation','#navigation'],['#nav-mobile-top','#nav-mobile']]){
 const btn=doc.querySelector(bar+' .navbar-btn > a[href*="member?"]');
 const bag=doc.querySelector(bar+' .navbar-btn > a.btn-cart[href*="productcart?"]');
 const shop=doc.querySelector(menu+' ul.nav > li > a[href*="product?"]');
 if(!btn||!bag||!shop||!shop.parentElement||doc.querySelector(menu+' .r27-cart-entry'))continue;
 const li=doc.createElement('li'),a=doc.createElement('a');
 li.className='menu-item r27-cart-entry';a.href=bag.href;a.textContent='購物車';li.append(a);
 shop.parentElement.after(li);
 if(li.isConnected)bag.classList.add('r27-bag');
 if(!btn.textContent.trim()||btn.textContent.trim()==='會員'){
 btn.classList.add('r27-member');btn.setAttribute('aria-label','選手登入');btn.setAttribute('title','選手登入');
 const label=doc.createElement('span');label.textContent='選手登入';btn.replaceChildren(label);
 }
 }
 const toggle=mobile&&mobile.querySelector('.navbar-btn-toggle');
 if(toggle&&!toggle.textContent.trim()){
 toggle.setAttribute('aria-label','選單');const text=doc.createElement('span');text.textContent='選單';toggle.append(text);
 }
}

function init(){
 const doc=document,root=doc.querySelector('#tsr27'),nav=doc.querySelector('#navigation');
 if(!root||!nav||doc.querySelector('#r27-stage')||!/^\/h(?:\/index)?\/?$/i.test(location.pathname)||getComputedStyle(root).getPropertyValue('--r27-installed').trim()!=='yes')return;
 const panel=root.closest('.brand_video_block'),old=doc.querySelector('.slider-pro .sp-image'),slider=old&&old.closest('.slider-pro'),quick=root.querySelector('.quick27'),hero=root.querySelector('.hero27'),tv=root.querySelector('.tv27');
 if(!panel||!slider||!quick||!hero||!tv||!slider.parentNode||!old.src.includes('6fac2538-f511-49b9-8a68-e6e7ecc28ac6.jpg')||doc.querySelectorAll('.slider-pro').length!==1||slider.querySelectorAll('.sp-slide:not(.sp-clone)').length!==1)return;
 const reg=nav.querySelector('a[href*="service?"]'),shop=nav.querySelector('a[href*="product?"]'),news=quick.querySelector('a[href*="set=34"]'),yt=doc.querySelector('#youtubeUrlLink');
 if(!reg||!shop||!news||!yt||!yt.href.startsWith('https://www.youtube.com/'))return;
 const stage=doc.createElement('section');stage.id='r27-stage';stage.setAttribute('aria-label','TSR 焦點資訊');
 stage.innerHTML='<div class="r27-shot"></div><div class="r27-core"><div aria-live="polite" aria-atomic="true"><div class="r27-tag"></div><h2><em></em><span></span></h2><div class="r27-note"></div><a class="r27-go"></a></div><div class="r27-tools"><button type="button" aria-label="上一張">←</button><button type="button" aria-label="下一張">→</button><span class="r27-count"></span><span class="r27-track"><i></i></span></div></div>';
 const get=s=>stage.querySelector(s);
 const shots=[
 ['54484163971_8d9d07e8d4','車手近距離過彎'],
 ['54484444028_b306ee78fd','台南安定賽車場起跑格'],
 ['54484357879_119b9fbd67','選手出彎競逐']
 ];
 const im=doc.createElement('img'),credit=doc.createElement('a');
 im.alt='';im.onerror=()=>{im.style.visibility='hidden'};im.onload=()=>{im.style.visibility='visible'};
 get('.r27-shot').append(im);credit.className='r27-credit';credit.textContent='2025 R.1  /  PHOTO  TaiwanSR ↗';credit.target='_blank';credit.rel='noopener noreferrer';stage.append(credit);
 const slides=[
 ['TSR / RIDER SERVICE','2027','選手證換發','親辦、網路換證及表格下載','查看換證方式',hero.href],
 ['TSR / CHAMPIONSHIP','NEWS','賽訊公告','查看賽會公告與活動異動資訊','前往賽訊公告',news.href],
 ['TSR / RACE CHANNEL','VIDEO','賽事轉播','前往 TSR 官方 YouTube 頻道觀看賽事','開啟影音頻道',yt.href]
 ];
 let index=0;
 function show(n){
 index=(n+slides.length)%slides.length;
 const data=slides[index],shot=shots[index];
 im.src='https://live.staticflickr.com/65535/'+shot[0]+'_b.jpg';
 credit.href='https://www.flickr.com/photos/133499655@N08/'+shot[0].split('_')[0]+'/in/album-72177720325673575/';
 credit.setAttribute('aria-label','查看 TaiwanSR 於 2025 第一站拍攝的'+shot[1]+'原圖');
 stage.setAttribute('data-shot',String(index));
 ['.r27-tag','em','h2 span','.r27-note','.r27-go'].forEach((s,i)=>get(s).textContent=data[i]);
 get('.r27-go').href=data[5];get('.r27-count').textContent='0'+(index+1)+' / 03';get('.r27-track i').style.width=(index+1)*100/3+'%';
 }
 show(0);
 stage.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>show(index+(i?1:-1))));
 let start=null;
 stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;start=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.7)show(index+(dx<0?1:-1))},{passive:true});
 const more=[[reg.href,'05 / ENTRY','賽事報名'],[shop.href,'06 / STORE','賽事商品']].map(([href,num,title])=>{const a=doc.createElement('a'),s=doc.createElement('small');s.textContent=num;a.href=href;a.append(s,title);return a});
 const link=doc.createElement('a'),tip=doc.createElement('span');link.className='r27-tv';link.href=yt.href;tip.textContent='前往 TSR YouTube 頻道　↗';
 const top=doc.createElement('div');top.className='r27-space';top.setAttribute('aria-hidden','true');
 const adjust=()=>{if(scrollY>5)return;const mobile=doc.querySelector('#nav-mobile-top'),h=mobile&&mobile.offsetHeight?mobile.getBoundingClientRect():nav.getBoundingClientRect(),p=top.getBoundingClientRect();top.style.height=Math.min(220,Math.max(0,Math.ceil(h.bottom-p.top)))+'px'};
 try{
 slider.before(top,stage);slider.classList.add('r27-original');panel.classList.add('r27-panel');
 quick.append(...more);tv.before(link);link.append(tv,tip);
 doc.body.classList.add('r27-home');
 top.style.height='78px';adjust();window.addEventListener('resize',adjust,{passive:true});window.addEventListener('load',adjust,{once:true});
 }catch(e){
 doc.body.classList.remove('r27-home');slider.classList.remove('r27-original');panel.classList.remove('r27-panel');top.remove();stage.remove();more.forEach(a=>a.remove());if(link.parentNode){link.before(tv);link.remove()}
 }
 if(doc.body.classList.contains("r27-home"))installMenus(doc);
}
if(document.readyState==="complete")init();else window.addEventListener("load",init,{once:true});
})();

(function(){
'use strict';
function init(){
 const u=new URL(location.href), q=u.searchParams;
 if(!/\/h\/[^/]+\/?$/i.test(u.pathname)||/\/index\/?$/i.test(u.pathname)||document.body.classList.contains('r27-home')||document.getElementById('r27-stage'))return;
 document.body.classList.add('t32');
 const list=document.querySelector('#content .dataListContent');
 if(!list||q.get('set')!=='9'||list.querySelector('.t32years'))return;
 const years=new Map();
 document.querySelectorAll('#content .dataSidebar a[href]').forEach(a=>{
 const y=a.textContent.trim(),url=new URL(a.href);
 if(/^20\d\d$/.test(y)&&url.origin===location.origin&&url.searchParams.get('set')==='9'&&url.searchParams.has('cat'))years.set(y,url.href);
 });
 if(years.size){
 const nav=document.createElement('nav');
 nav.className='t32years';nav.setAttribute('aria-label','TMRS 課程年度');
 const base=new URL(u);base.search='';base.hash='';
 base.searchParams.set('key',q.get('key')||'r9z96');base.searchParams.set('set','9');
 for(const [label,href] of [['全部年度',base.href],...Array.from(years).sort((a,b)=>b[0]-a[0])]){
 const a=document.createElement('a');a.textContent=label;a.href=href;
 if(new URL(href).searchParams.get('cat')===q.get('cat'))a.setAttribute('aria-current','page');
 nav.appendChild(a);
 }
 const title=list.querySelector('.content-top');if(title)title.after(nav);else list.prepend(nav);
 }
 const verified={2026:[521134,519855,519854,517068],2025:[475905,471331,470155,467530,467392],2024:[427218,427213],2023:[339659,339529,337440]};
 list.querySelectorAll('.panel-heading a[href^="#collapse"]').forEach(a=>{
 const id=Number(a.hash.slice(9)),year=Object.keys(verified).find(y=>verified[y].includes(id));
 if(!a.textContent.trim())a.appendChild(document.createTextNode('課程資料（查看圖片）'));
 if(!year||a.textContent.includes(year)||a.querySelector('.t32year'))return;
 const b=document.createElement('span');b.className='t32year';b.textContent=year;a.prepend(b);
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
(function(){
function raceYears(){
 const u=new URL(location.href),q=u.searchParams,list=document.querySelector('#content .dataListContent');
 if(q.get('set')!=='8'||!list||list.querySelector('.t32years'))return;
 const catalog={
 2026:[537335,536851,536849,536348,535583,535342,534327,534282,534220,534009,532700,532030,531410,531401,531207,530781,530637,530001,529721,529519,529454,529399,528667,527917,527504,526785,526486,526173,525274,525085,524600,524554,523882,523596,521907,518570],
 2025:[503106,503102,503101,502748,502575,502492,502175,500872,498739,497343,497124,497089,496783,494615,493024,492881,490804,490803,490385,489364,487572,486283,486097,486095,485707,484217,482350,482071,481953,481472,479324,478290,478288,478285,477272,479129,475434,467383],
 2024:[455394,453627,453070,452852,450897,450866,450862,450861,450860,450858,448417,447820,446114,445583,445483,444282,442657,442656,440176,438300,438299,433876,433424,431140,427212],
 2023:[413101,412884,412883,411116,411113,408559,408248,406490,404978,404977,403168,401621,400932,400931,399286,399229,398415,397801,397269,396156,393488,393141,381926],
 2022:[501555,369472,368841,368691,365274,363311,362191,362190,358570,357205,357066,355106,353959,353671,353419,351846,350031,349875,349868,349851,347376,345553,344878,344876,344694,344684]};
 const years=new Map(),cat=q.get('cat');
 let current='';
 document.querySelectorAll('#content .dataSidebar .widget_categories>ul>li>a[href]').forEach(a=>{
 const y=a.textContent.trim(),link=new URL(a.href);
 if(!/^20\d\d$/.test(y)||link.origin!==u.origin||link.searchParams.get('set')!=='8'||!link.searchParams.has('cat'))return;
 years.set(y,link.href);
 if(cat&&Array.from(a.parentElement.querySelectorAll('a[href]')).some(x=>new URL(x.href).searchParams.get('cat')===cat))current=y;
 });
 if(!years.size)return;
 const nav=document.createElement('nav'),base=new URL(u.pathname,u);
 base.searchParams.set('key',q.get('key')||'r9z96');base.searchParams.set('set','8');
 nav.className='t32years';nav.setAttribute('aria-label','TSR 機車錦標賽年度');
 for(const y of ['',...Array.from(years.keys()).sort().reverse()]){
 const a=document.createElement('a');a.textContent=y||'全部年度';a.href=y?years.get(y):base.href;
 if(y===current&&(y||!cat))a.setAttribute('aria-current','page');
 nav.appendChild(a);
 }
 const title=list.querySelector('.content-top');if(title)title.after(nav);else list.prepend(nav);
 list.querySelectorAll('.panel-heading a[href^="#collapse"]').forEach(a=>{
 const id=Number(a.hash.slice(9)),y=current||Object.keys(catalog).find(k=>catalog[k].includes(id));
 if(!y||a.querySelector('.t32year'))return;
 const badge=document.createElement('span');badge.className='t32year';badge.textContent=y;a.prepend(badge);
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',raceYears,{once:true});else raceYears();
})();

// TSR 3.5 Registration
(function(){
 const url=new URL(location.href);
 if(!/^\/h\/service\/?$/i.test(url.pathname)||url.searchParams.get('set')!=='20')return;
 function init(){
  const list=document.querySelector('#serlistPageContent'),header=list&&list.querySelector('.content-top');
  if(!header||document.getElementById('tsr35-years'))return;
  const menus=Array.from(document.querySelectorAll('aside .cateList,aside .ddlCateList'));
  const find=y=>menus.flatMap(m=>Array.from(m.querySelectorAll('a'))).find(a=>a.textContent.trim()===y);
  const old=find('2024'),real=find('2027');
  const base=new URL('service',url);
  base.searchParams.set('key',url.searchParams.get('key')||'r9z96');
  base.searchParams.set('set','20');
  const future=new URL(base);future.searchParams.set('tsryear','2027');
  const selected=url.searchParams.get('tsryear')==='2027';
  if(selected&&real){location.replace(real.href);return;}
  const cat=url.searchParams.get('cat');
  const nav=document.createElement('nav');nav.id='tsr35-years';nav.setAttribute('aria-label','賽事報名年度');
  nav.style.cssText='display:flex;gap:8px;margin:16px 0;flex-wrap:wrap';
  function add(label,href,on){
   const a=document.createElement('a');a.textContent=label;a.href=href;
   a.style.cssText='flex:1 1 70px;max-width:150px;text-align:center;padding:11px 8px;border-radius:5px;font:bold 16px Arial;color:white!important;background:'+(on?'#c60021':'#23262c');
   if(on)a.setAttribute('aria-current','page');nav.append(a);
  }
  const active=a=>!!(cat&&a&&new URL(a.href).searchParams.get('cat')===cat);
  add('全部',base.href,!selected&&!cat);
  add('2027',real?real.href:future.href,selected||active(real));
  if(old)add('2024',old.href,!selected&&active(old));
  if(!real)for(const menu of menus){
   const li=document.createElement('li'),a=document.createElement('a');
   a.href=future.href;a.textContent='2027';
   if(selected){
    menu.querySelectorAll('a.active').forEach(x=>x.classList.remove('active'));
    a.className='active';a.setAttribute('aria-current','page');
   }
   li.append(a);menu.insertBefore(li,menu.querySelector('li:not(.cateAll)'));
  }
  if(selected){
   const msg=document.createElement('p');
   msg.textContent='2027 年賽事報名資訊尚未公布。';
   msg.style.cssText='padding:24px 16px;background:#f5f5f5;color:#252525;border-left:4px solid #c60021;font-size:17px';
   list.replaceChildren(header,nav,msg);
  }else header.after(nav);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

// TSR notices: preserve the original nodes, links and media.
(function(){
 const u=new URL(location.href);
 if(!/\/h\/(data|datadetail)\/?$/i.test(u.pathname)||!(u.searchParams.get('set')==='34'||u.searchParams.get('cont')==='427927'))return;
 function build(){
 const root=document.querySelector('.dataDetailContent .entry-content.post-single-content');
 if(!root||root.querySelector('.tsrn-tools'))return;
 const nodes=Array.from(root.childNodes),starts=new Map();
 for(const n of nodes){
  if(n.nodeType!==1)continue;
  const m=n.textContent.replace(/\s/g,'').match(/^TSR(20\d{2})(?:\d{3,4}|[./-]\d{1,2}[./-]\d{1,2})(?:賽[訊訓])?公告/i);
  if(m)starts.set(n,m[1]);
 }
 if(!starts.size)return;
 const style=document.createElement('style');
 style.textContent='.tsrn-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 20px}.tsrn-tools button{background:#20232b;color:white;padding:10px 18px;border:0;border-radius:5px;font:bold 16px/1.5 Arial;cursor:pointer;flex:1 0 76px;max-width:155px}.tsrn-tools button[aria-pressed=true],.tsrn-tools button:hover{background:#c60021}.tsrn-card{display:flow-root;clear:both;box-sizing:border-box;margin:0 0 24px;padding:clamp(14px,2vw,28px);background:#fff;color:#222;border:1px solid #cdd1d8;border-top:4px solid #c60021;border-radius:8px;box-shadow:0 3px 10px #1016220d;overflow-wrap:anywhere;overflow-x:auto}.tsrn-card[hidden]{display:none!important}.tsrn-card img{max-width:100%!important;height:auto!important}.tsrn-card :is(p,li){line-height:1.8}.tsrn-card .tsrn-head,.tsrn-card .tsrn-head *{font:bold clamp(17px,2vw,21px)/1.45 Arial,sans-serif!important;color:#99132a!important}.tsrn-card .tsrn-head{margin:0 0 14px!important;padding-bottom:10px;border-bottom:1px solid #ddd;text-align:left!important}.tsrn-card p.tsrn-space{display:none}';
 document.head.append(style);
 const nav=document.createElement('div');nav.className='tsrn-tools';nav.setAttribute('role','group');nav.setAttribute('aria-label','賽訊公告發布年度');
 const cards=[],buttons=[],frag=document.createDocumentFragment();
 let card;
 for(const n of nodes){
  if(starts.has(n)){
   card=document.createElement('article');card.className='tsrn-card';card.dataset.year=starts.get(n);
   card.setAttribute('aria-label',n.textContent.trim());n.classList.add('tsrn-head');
   cards.push(card);frag.append(card);
  }
  if(card){
   if(n.nodeName==='P'&&!n.textContent.trim()&&!n.querySelector(':not(br)')&&!n.id)n.classList.add('tsrn-space');
   card.append(n);
  }
 }
 for(const year of ['',...Array.from(new Set(starts.values())).sort().reverse()]){
  const b=document.createElement('button');b.type='button';b.textContent=year||'全部年度';
  b.setAttribute('aria-pressed',String(!year));buttons.push(b);nav.append(b);
  b.addEventListener('click',()=>{
   for(const el of buttons)el.setAttribute('aria-pressed',String(el===b));
   for(const el of cards)el.hidden=!!year&&el.dataset.year!==year;
  });
 }
 root.append(nav,frag);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
})();


// TSR Rider services
(function(){
 const u=new URL(location.href);
 if(!/^\/h\/data\/?$/i.test(u.pathname)||u.searchParams.get('set')!=='22')return;
 function build(){
  const list=document.querySelector('#content .dataListContent'),head=list?.querySelector('.content-top');
  if(!head||document.getElementById('r22-services'))return;
  const cat=u.searchParams.get('cat'),group=list.querySelector('.panel-group');
  const links=Array.from(document.querySelectorAll('aside a[href]'));
  const specs=[
   ['87740','LICENSE','選手證換發','親辦表格與線上換證','查看換證方式','M2 5h28v21H2z M19 12h7m-7 5h5 M6 22q4-8 9 0 M13.5 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0'],
   ['87739','RIDER CLASS','選手分級名單','查看 TSR 選手級別','查看名單','M3 26V15h8v11H3Zm8 0V6h10v20H11Zm10 0v-8h8v8h-8ZM15 11l2-1v5'],
   ['106322','TRANSPONDER','個人計時器登錄','前往個人計時器登錄表','查看登錄連結','M27 18a11 11 0 1 1-22 0 11 11 0 1 1 22 0M13 2h6m-3 0v5m8 3 3-3M16 12v6l4 2']
  ];
  const nav=document.createElement('nav');nav.id='r22-services';nav.setAttribute('aria-label','選手服務');
  for(const [id,en,title,desc,cta,path] of specs){
   const source=links.find(a=>{const dest=new URL(a.href);return dest.origin===u.origin&&dest.searchParams.get('cat')===id&&dest.searchParams.get('set')==='22'});
   if(!source)return;
   const a=document.createElement('a');a.href=source.href;
   const year=id==='87740'&&source.textContent.match(/20\d\d/);
   a.innerHTML='<span><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+path+'"/></svg>'+en+'</span><strong>'+(year?year[0]+' ':'')+title+'</strong><small>'+desc+'</small><b>'+cta+' <i aria-hidden="true">→</i></b>';
   nav.append(a);
  }
  const style=document.createElement('style');
  style.textContent=[
   '#r22-services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:0 0 30px}',
   '#r22-services a{display:flex;flex-direction:column;min-width:0;padding:clamp(17px,1.55vw,29px);border-radius:9px;background:#fff;color:#151722!important;border:1px solid #dadde3;box-shadow:0 5px 14px #1418270a;text-decoration:none;text-align:left;transition:box-shadow .2s,border-color .2s}',
   '#r22-services a:first-child{background:linear-gradient(118deg,transparent 72%,#ffffff09 72% 76%,transparent 76% 78%,#ffffff09 78% 82%,transparent 82%),#13151e;color:white!important;border-color:#13151e}',
   '#r22-services span{display:flex;gap:10px;align-items:center;font:italic 800 12px Arial;letter-spacing:1.2px;color:#b70021}',
   '#r22-services svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}',
   '#r22-services strong{font-size:clamp(20px,1.46vw,27px);line-height:1.4;margin:24px 0 6px;color:inherit}',
   '#r22-services small{font-size:15px;line-height:1.65;color:#565d69;margin-bottom:26px}',
   '#r22-services b{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #89909c55;padding-top:14px;margin-top:auto;font-size:15px;color:#b70021}',
   '#r22-services i{font:24px/1 Arial}#r22-services a:first-child span{color:#ff6275}#r22-services a:first-child small{color:#d0d3df}#r22-services a:first-child b{color:#fff}#r22-services a:first-child i{color:#ff6275}',
   '#r22-services a:hover,#r22-services a:focus-visible{border-color:#df002a;box-shadow:0 5px 18px #b7002122;outline:2px solid #df002a}',
   '.r22-empty{background:white;padding:22px;border-left:4px solid #c90024;font-size:16px}',
   '@media(max-width:950px){#r22-services{grid-template-columns:1fr;gap:12px}#r22-services strong{margin:12px 0 3px}#r22-services small{margin-bottom:12px}}'
  ].join('\n');
  document.head.append(style);
  if(cat){
   if(cat==='87739'&&group&&!group.querySelector('.panel,img,iframe,a')&&!group.textContent.trim()){
    const msg=document.createElement('p');msg.className='r22-empty';msg.textContent='目前此頁沒有顯示分級名單。';head.after(msg);
   }
   return;
  }
  if([...u.searchParams.keys()].some(k=>!['key','set'].includes(k)))return;
  head.after(nav);
  if(!group)return;
  const rows=Array.from(group.querySelectorAll('.panel-heading a[href^="#collapse"]'));
  if(rows.length===2&&rows.every(a=>['#collapse432680','#collapse337450'].includes(a.hash))&&!group.querySelector('.post-paginations a[href]')&&!u.hash){
   group.style.display='none';
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
})();

// Keep the existing Google widget and its handlers when switching layouts.
(function(){
 function placeLanguage(){
  const box=document.querySelector('#header > .transBlock');
  if(!box || !box.querySelector('#google_translate_element') || !window.matchMedia)return;
  const menu=document.querySelector('#nav-mobile .navbar-menu > ul.nav');
  if(!menu){
   if(document.readyState!=='complete')window.addEventListener('load',placeLanguage,{once:true});
   return;
  }
  const marker=document.createComment('TSR language'),slot=document.createElement('div');
  box.before(marker);
  slot.id='tsr-mobile-language';
  const style=document.createElement('style');
  style.textContent='#tsr-mobile-language{clear:both;padding:12px 16px;background:#15171d;text-align:left}#tsr-mobile-language .transBlock{position:static!important;inset:auto!important;float:none!important;transform:none!important;margin:0!important;width:auto!important;height:auto!important;display:block!important}#tsr-mobile-language .goog-te-gadget-simple{display:inline-flex;align-items:center;min-height:38px;background:white;border-radius:4px}#tsr-mobile-language #google_translate_element a,#tsr-mobile-language #google_translate_element span{color:#171920!important}';
  document.head.append(style);
  const mq=window.matchMedia('(max-width:1199px)');
  function sync(){
   if(mq.matches){
    if(box.parentNode!==slot){menu.before(slot);slot.append(box);}
   }else if(box.parentNode===slot){marker.after(box);slot.remove();}
  }
  sync();
  if(mq.addEventListener)mq.addEventListener('change',sync);else mq.addListener(sync);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',placeLanguage,{once:true});else placeLanguage();
})();


// Annual promotion template. Original CMS tables remain the source of truth.
(function(){
 function read(table){
  const rows=Array.from(table.rows,r=>Array.from(r.cells,c=>c.textContent.trim()));
  const round=rows.shift()?.filter(Boolean).join(' ').trim();
  if(!/^R\s*\.?\s*\d+$/i.test(round)||table.querySelector('a,img,iframe,input,table'))return;
  const groups=[];
  let current,cols=0;
  for(const cells of rows){
   const values=cells.filter(Boolean);
   if(!values.length)continue;
   if(values.length===1){
    current={name:values[0],items:[]};groups.push(current);cols=0;continue;
   }
   if(!current)return;
   if(/^名次選手證號車號姓名(?:姓名)?車隊(?:名稱)?$/.test(cells.join('').replace(/\s/g,''))){
    cols=cells.length;if(cols!==5&&cols!==6)return;continue;
   }
   if(!cols||cells.length!==cols)return;
   const [rank,id,no,name]=cells;
   const letters=Array.from((name||(cols===6?cells[4]:'')).replace(/\s/g,''));
   const masked=letters.length>2?letters[0]+'o'.repeat(letters.length-2)+letters.at(-1):letters.length===2?letters[0]+'o':letters.length?'o':'';
   current.items.push([rank,id,no,masked,cells[cols-1]]);
  }
  if(groups.length&&groups.every(g=>g.items.length))return {round,groups,table};
 }
 function build(){
  if(!/\/h\/(?:data|datadetail)\/?$/i.test(location.pathname))return;
  for(const title of document.querySelectorAll('.entry-content > :is(p,h1,h2,h3,h4,div)')){
   const year=title.textContent.replace(/\s/g,'').match(/^(20\d\d)年?度?(?:選手)?升級名單[：:]?$/)?.[1];
   if(!year||title.hidden||title.querySelector('a,img'))continue;
   const rounds=[];
   for(let n=title.nextElementSibling;n;n=n.nextElementSibling){
    if(n.tagName==='TABLE'){
     const result=read(n);
     if(!result){rounds.length=0;break}
     rounds.push(result);
    }else if(n.textContent.trim()||n.querySelector('img,a,iframe'))break;
   }
   if(!rounds.length)continue;
   const el=(tag,parent,txt,cls)=>{
    const x=document.createElement(tag);if(cls)x.className=cls;
    if(txt!=null)x.textContent=txt;if(parent)parent.append(x);return x;
   };
   const box=el('section',null,null,'tsrp');
   box.setAttribute('aria-label',year+' 升級名單');
   const banner=el('div',box,null,'pr-head');
   el('strong',banner,year+' 升級名單');
   const count=el('span',banner);count.setAttribute('aria-live','polite');
   const tools=el('div',box,null,'pr-tools'),tabs=el('div',tools);
   const search=el('input',tools);search.type='search';search.placeholder='搜尋姓名、證號、車號、組別或車隊';search.setAttribute('aria-label',search.placeholder);
   let chosen=null;
   const buttons=[null,...rounds].map(r=>{
    const b=el('button',tabs,r?r.round:'全部');b.type='button';
    b.onclick=()=>{chosen=r;filter()};return b;
   });
   for(const r of rounds){
    r.node=el('div',box,null,'pr-round');
    el('div',r.node,r.round,'pr-label');
    for(const g of r.groups){
     g.node=el('section',r.node,null,'pr-group');
     el('strong',g.node,g.name,'pr-class');
     const labels=['名次','選手證號','車號','姓名','車隊名稱'];
     const header=el('div',g.node,null,'pr-line pr-cols');
     labels.forEach(v=>el('span',header,v));
     g.lines=g.items.map(item=>{
      const line=el('div',g.node,null,'pr-line pr-person');
      item.forEach((v,i)=>{
       const cell=el('span',line);
       el('small',cell,labels[i]);cell.append(v||'—');
      });
      return {line,key:[g.name,...item].join(' ').toLowerCase()};
     });
    }
   }
   const empty=el('p',box,'查無符合的紀錄，請切換分站或修改搜尋內容。');
   function filter(){
    const q=search.value.trim().toLowerCase();let total=0;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(chosen===(rounds[i-1]||null))));
    for(const r of rounds){
     const before=total;
     for(const g of r.groups){
      const start=total;
      for(const row of g.lines){
       row.line.hidden=!!(chosen&&chosen!==r)||!row.key.includes(q);
       if(!row.line.hidden)total++;
      }
      g.node.hidden=start===total;
     }
     r.node.hidden=before===total;
    }
    count.textContent=total+' 筆紀錄';empty.hidden=total>0;
   }
   search.addEventListener('input',filter);filter();
   const style=el('style',document.head);
   style.textContent=[
   '.tsrp{margin:24px 0;text-align:left;color:#161922;font:16px/1.5 Arial,"Microsoft JhengHei",sans-serif;container-type:inline-size;min-width:0;max-width:100%}.tsrp *{box-sizing:border-box}.tsrp [hidden]{display:none!important}',
   '.tsrp .pr-head{background:linear-gradient(115deg,#12151e 65%,#242833 65% 68%,#12151e 68% 70%,#242833 70% 73%,#12151e 73%);color:white;border-left:6px solid #e4002b;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px;border-radius:6px}.tsrp .pr-head strong{font-size:clamp(19px,3vw,26px);color:white}.tsrp .pr-head span{font-size:14px}',
   '.tsrp .pr-tools,.tsrp .pr-tools div{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.tsrp .pr-tools{margin:14px 0 20px;gap:12px}.tsrp .pr-tools div{flex:1 1 330px}.tsrp button{flex:1;min-width:45px;white-space:nowrap;border:1px solid #ccc;background:white;color:#20232b;font-weight:bold;padding:0 4px;border-radius:5px;height:44px}.tsrp button[aria-pressed=true]{background:#c90026;color:white;border-color:#c90026}.tsrp input[type=search]{flex:1 1 290px;min-width:0;width:100%;margin:0;height:44px;border-radius:5px;border:1px solid #bcc3ce;background:white;padding:0 10px;font-size:16px;color:#15171d}',
   '.tsrp .pr-label{font:italic 900 24px Arial;color:#be0021;margin:24px 0 10px}.tsrp .pr-group{margin:0 0 18px;border-radius:7px;overflow:hidden;background:white;border:1px solid #d4dae2}.tsrp .pr-class{display:block;padding:10px 14px;background:#202431;color:white;font:bold 18px Arial;border-left:5px solid #db002a}',
   '.tsrp .pr-line{display:grid;grid-template-columns:60px 100px 85px 1fr 2fr;align-items:center;gap:8px;padding:12px;border-top:1px solid #e6e9ef;overflow-wrap:anywhere}.tsrp .pr-cols{background:#edf0f5;font-size:14px;font-weight:bold}.tsrp .pr-person:nth-child(even){background:#f8f9fb}.tsrp .pr-person span:first-child{font-weight:900;color:#bc0022}.tsrp .pr-person span:nth-child(4){font-weight:bold}.tsrp small{display:none}',
   '@container (max-width:650px){.tsrp .pr-cols{display:none}.tsrp .pr-person{grid-template-columns:1fr 1.6fr 1.3fr 1.6fr;gap:8px;padding:12px;font-size:15px;align-items:start}.tsrp .pr-person span:last-child{grid-column:1/-1;color:#414957}.tsrp small{display:block;font:12px/1.7 Arial;color:#606977}.tsrp span:last-child small{display:inline;margin-right:8px}}',
   '@media(max-width:650px){.tsrp .pr-cols{display:none}.tsrp .pr-person{grid-template-columns:1fr 1.6fr 1.3fr 1.6fr;font-size:15px;align-items:start}.tsrp .pr-person span:last-child{grid-column:1/-1}.tsrp small{display:block;font:12px/1.7 Arial;color:#606977}}'
   ].join('\n');
   title.before(box);title.hidden=true;
   for(const r of rounds)r.table.style.setProperty('display','none','important');
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
})();

// TSR 2027 New Year · Taipei
(function(){
 const start=Date.parse('2027-01-01T00:00:00+08:00');
 const end=Date.parse('2027-01-04T00:00:00+08:00');
 let tries=0;
 function mount(){
  const hero=document.getElementById('r27-stage');
  if(!hero && typeof location!=='undefined' && /^\/h(?:\/index)?\/?$/i.test(location.pathname) && document.querySelector('#tsr27') && tries++<40){setTimeout(mount,250);return;}
  if(!hero||document.getElementById('tsr-newyear')||Date.now()>=end)return;
  const bar=document.createElement('section');
  bar.id='tsr-newyear';
  bar.setAttribute('aria-label','TSR 2027 跨年倒數');
  bar.innerHTML=`<style>
#tsr-newyear{background:linear-gradient(112deg,#a7001c,#d90b2b 49%,#a6001b);color:white;display:flex;justify-content:center;align-items:center;gap:6vw;padding:21px 4%;font:700 16px/1.35 Arial,"Microsoft JhengHei",sans-serif;text-align:left}
#tsr-newyear .ny-kicker{font: bold 11px/1.6 Arial;letter-spacing:1.6px;display:flex;align-items:center;gap:10px}
#tsr-newyear .ny-kicker:before{content:"";width:40px;height:12px;background:repeating-conic-gradient(white 0 25%,transparent 0 50%) 0 0/12px 12px;transform:skew(-15deg)}
#tsr-newyear .ny-title{font-size:clamp(20px,2vw,32px);font-weight:900;margin-top:3px}
#tsr-newyear .ny-time{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:min(40vw,420px)}
#tsr-newyear .ny-time[hidden]{display:none}
#tsr-newyear .ny-time div{background:#111319;color:#fff;text-align:center;border-radius:5px;padding:7px 0;font-size:12px}
#tsr-newyear b{display:block;color:white;font:italic 900 clamp(28px,3vw,44px)/1.1 Arial;font-variant-numeric:tabular-nums}
@media(max-width:760px){#tsr-newyear{flex-direction:column;gap:12px;padding:17px 12px;text-align:center}#tsr-newyear .ny-kicker{justify-content:center}#tsr-newyear .ny-time{width:min(100%,390px)}}
</style><div><div class="ny-kicker">TSR　/　2027.01.01　台灣時間</div><div class="ny-title">全體車手，一起倒數迎接 2027！</div></div><div class="ny-time" role="timer" aria-live="off"><div><b></b>天</div><div><b></b>時</div><div><b></b>分</div><div><b></b>秒</div></div>`;
  const timer=bar.querySelector('.ny-time'),digits=timer.querySelectorAll('b');
  hero.after(bar);
  function tick(){
   const now=Date.now();
   if(now>=end){bar.remove();return;}
   if(now>=start){
    timer.hidden=true;
    bar.querySelector('.ny-title').textContent='2027 新年快樂！祝每位車手平安完賽，突破最佳圈速！';
    setTimeout(tick,end-now);return;
   }
   const s=Math.ceil((start-now)/1000);
   [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((v,i)=>{digits[i].textContent=String(v).padStart(2,'0')});
   setTimeout(tick,1000-now%1000);
  }
  tick();
 }
 if(document.readyState==='complete')mount();else window.addEventListener('load',mount,{once:true});
})();

