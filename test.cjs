// Run with node test.cjs. Lightweight DOM stand-in, no network required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
class Element{
 children=[];style={};
 add(x){this.children.push(x)}
 append(x){this.add(x)}
 replaceChildren(){this.children=[]}
}
const elements=Object.fromEntries([...fs.readFileSync('index.html','utf8').matchAll(/\bid=(\w+)/g)].map(m=>[m[1],new Element()]))
const document={getElementById:id=>elements[id],createElement:()=>new Element()}
vm.runInNewContext(['data.js','guide.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;')+`
let total=0;
for (const k of keys) for(let i=1;i<=route[k].length;i++){
 location.hash='#'+k+'-'+i;draw();total++
 assert.equal(key,k);assert.equal(n,i);assert.equal($('answers').children.length,3)
 for(const name of ['title','walk','question','take','project','eq','ref'])assert.ok($(name).textContent)
 if(fs.existsSync('pages'))assert.ok(fs.statSync($('pic').src).size>0)
 for(const v of [slider.min,slider.max,unit[9]]){slider.value=v;plot();assert.ok(!/NaN|undefined|Infinity/.test($('bars').innerHTML))}
 for(const b of $('answers').children){b.onclick();assert.equal(seen[id],b.textContent.slice(4)===cards[l][j-1][1][0])}
}
assert.equal(total,824);assert.equal(Object.keys(seen).length,380);console.log('Pass • 824 page routes, 380 quiz IDs, 2472 answer selections and 2472 plot states')
`,{document,fs,assert,console,Option:class{},location:{hash:''},localStorage:{},window:{scrollTo(){}}})
