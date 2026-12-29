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
