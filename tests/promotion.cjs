const assert=require('node:assert/strict'),vm=require('node:vm');
const code=require('node:fs').readFileSync(__dirname+'/../docs/tsr.js','utf8').split('// Annual promotion template.')[1].split('\n').slice(1).join('\n').split('// TSR 2027 New Year')[0];
function check(year,cols){
 const table={tagName:'TABLE',querySelector:()=>null,style:{setProperty(){}},rows:[['R.6'],['125D 王者'],cols===6?['名次','選手證號','車 號','姓名','姓名','車隊名稱']:['名次','選手證號','車號','姓名','車隊名稱'],cols===6?['王者','R0000','125D-2','測試員','測O員','範例車隊']:['王者','R0000','125D-2','測試員','範例車隊']].map(row=>({cells:row.map(textContent=>({textContent}))}))};
 const items=[],title={textContent:year+'年度升級名單',nextElementSibling:table,querySelector:()=>null,before(){}};
 const document={readyState:'complete',head:{append(){}},querySelectorAll:()=>[title],createElement(tag){let x={tag,value:'',setAttribute(){},append(){},addEventListener(k,f){this[k]=f}};items.push(x);return x}};
 vm.runInNewContext(code,{document,location:{pathname:'/h/data'}});
 assert(title.hidden);assert(items.some(x=>x.textContent===year+' 升級名單'));
 const line=items.find(x=>x.className==='pr-line pr-person'),q=items.find(x=>x.tag==='input');
 for(const value of ['R0000','王者','車隊','測o員','測試員','125D-2','missing','']){q.value=value;q.input();assert.equal(line.hidden,value==='missing'||value==='測試員')}
}
check(2027,5);check(2028,6);console.log('2 annual formats passed');

