const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(__dirname+'/../docs/tsr.js','utf8');
function test(set,cat,id,expected){
 const root='https://example.org/h/data?key=test&set='+set;
 const year={textContent:'2026',href:root+'&cat=1'};
 year.parentElement={querySelectorAll:()=>[year,{href:root+'&cat=2'}]};
 const tags=[],classes=[],menus=[];
 const article={hash:'#collapse'+id,textContent:'活動',querySelector:()=>null,prepend:b=>tags.push(b.textContent)};
 const list={querySelector:()=>null,prepend:n=>menus.push(n),querySelectorAll:()=>[article]};
 const document={readyState:'complete',body:{classList:{add:c=>classes.push(c),contains:()=>false}},
 getElementById:()=>null,querySelector:()=>list,querySelectorAll:()=>[year],
 createElement:()=>({items:[],appendChild(a){this.items.push(a)},setAttribute(k,v){this[k]=v}})};
 vm.runInNewContext(code,{document,window:{addEventListener(){}},location:{origin:'https://example.org',href:set?root+(cat?'&cat='+cat:''): 'https://example.org/h/'},URL});
 assert.equal(classes.length,set?1:0);
 assert.equal(menus.length,[8,9].includes(set)?1:0);
 assert.deepEqual(tags,expected?[expected]:[]);
 if(menus.length){
 const items=menus[0].items;
 assert.deepEqual(items.map(a=>a.textContent),['全部年度','2026']);
 assert.equal(items[cat?1:0]['aria-current'],'page');
 assert.equal(items[1].href,year.href);
 }
}
test(0); test(20); test(8,0,501555,'2022');test(8,2,999999,'2026');
test(8,0,999999);test(9,1,521134,'2026');test(9,0,427213,'2024');
console.log('7 fixture checks passed');
const css=fs.readFileSync(__dirname+'/../docs/tsr.css','utf8');
assert.equal(css.split('.pageTopBg').length,2);
assert(css.includes('--r27-installed:yes'));
vm.runInNewContext(code,{URL,location:new URL('https://example.org/h/'),document:{
 readyState:'complete',querySelector:()=>null,getElementById:()=>null,
 body:{classList:{add:()=>assert.fail('unexpected theme'),contains:()=>false}}
}});
console.log('CSS markers and missing homepage container fallback passed');
