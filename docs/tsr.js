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
