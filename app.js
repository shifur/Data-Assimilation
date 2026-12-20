const $=id=>document.getElementById(id),keys=Object.keys(route).sort((a,b)=>Number(b.startsWith("L"))-Number(a.startsWith("L"))||a.localeCompare(b)),deck=$('deck'),page=$('page'),slider=$('slider');
let seen={},key,n,l,j,id,unit,wrong,storage=true;
try{seen=JSON.parse(localStorage.daCourseV1||'{}')}catch{storage=false}
for(const k of keys)deck.add(new Option(k.startsWith('L')?k+' · '+titles[k][0]:'Class notes · '+k.slice(0,2)+'/'+k.slice(2),k));
function go(k,i){location.hash=k+'-'+i}
deck.onchange=()=>go(deck.value,1);page.onchange=()=>go(key,+page.value);
function shift(d){let to=n+d,idx=keys.indexOf(key);if(to<1)go(keys[idx-1],route[keys[idx-1]].length);else if(to>route[key].length)go(keys[idx+1],1);else go(key,to)}
$('next').onclick=()=>shift(1);$('prev').onclick=()=>shift(-1);
$('review').onclick=()=>{if(wrong.length){let [k,i]=(wrong.find(a=>a!==id)||wrong[0]).split('-');go(k,i);if(k===key&&+i===n)draw()}};
$('pic').onclick=()=>{$('big').src=$('pic').src;$('zoom').showModal()};$('big').onclick=()=>$('zoom').close();
function score(){
 let count=Object.values(seen).filter(Boolean).length;wrong=Object.keys(seen).filter(k=>!seen[k]);
 $('score').textContent=count+' / 380 correct · '+wrong.length+' to revisit'+(storage?'':' · session only');$('meter').value=count;
 $('review').disabled=!wrong.length;$('status').textContent=id in seen?(seen[id]?'Last answer correct':'Try again'):'New question'
}
function plot(){
 const t=+slider.value,values=unit[10](t),max=Math.max(1,...values, ...unit[10](unit[8]),...unit[10](unit[7]));
 $('rangeLabel').textContent=unit[6]+'  ·  '+t;
 $('bars').innerHTML=values.map((v,i)=>'<div class=row><small>'+unit[11][i]+'</small><b>'+Number(v.toFixed(3))+'</b></div><div class=bar><div style="width:'+100*v/max+'%"></div></div>').join('')
}
slider.oninput=plot;
function draw(){
 let [k,p]=location.hash.slice(1).split('-');key=keys.includes(k)?k:'L1';n=+p>0&&Number.isInteger(+p)&&+p<=route[key].length?+p:1;
 [l,j]=route[key][n-1];id=l+'-'+j;let index=+l[1]-1;deck.value=key;
 page.replaceChildren();route[key].forEach(([a,b],i)=>page.add(new Option((i+1)+' · '+titles[a][b-1],i+1)));page.value=n;
 $('prev').disabled=key===keys[0]&&n===1;$('next').disabled=key===keys.at(-1)&&n===route[key].length;
 $('filename').textContent=files[key];$('number').textContent='Page '+n+' of '+route[key].length;
 if(typeof location.protocol==='string' && location.protocol.startsWith('http')){
 $('pic').style.display='none';$('hint').textContent='Course reference · PDF page numbers include the cover. You can study here without the PDF.'
 }else{ $('pic').hidden=false;$('pic').style.display='block';$('pic').onerror=()=>{$('pic').style.display='none';$('hint').textContent='Use the corresponding page of your course PDF.'};$('hint').textContent='Select to enlarge · PDF numbering includes the cover.';$('pic').src='pages/'+key+'-'+n+'.webp';}
 const [,heading,walk]=focus[index].find(x=>j<=x[0]);$('label').textContent=l+' · PDF '+j+' / '+titles[l][j-1];$('title').textContent=heading;$('walk').textContent=walk;
 $("reveal").open=false;let [a,opts,c]=cards[l][j-1];$('take').textContent=a+opts[0]+c;
 $('question').textContent=a+' _____ '+c;$('feedback').replaceChildren();$('answers').replaceChildren();
 let order=[0,1,2];for(let i=2;i>0;i--){let r=Math.floor(Math.random()*(i+1));[order[r],order[i]]=[order[i],order[r]]}
 order.forEach((o,i)=>{let btn=document.createElement('button');btn.textContent='ABC'[i]+'   '+opts[o];btn.onclick=()=>{
  seen[id]=o===0;try{localStorage.daCourseV1=JSON.stringify(seen)}catch{storage=false}
  for(let b of $('answers').children)b.className='';btn.className=o?'bad':'ok';
  $('feedback').textContent=o?'Try again. '+walk:'Correct. '+a+opts[0]+c;score()
 };$('answers').append(btn)});
 if(unit!==units[index]){unit=units[index];$('labtitle').textContent=l+' lab · '+unit[0];$('steps').innerHTML=unit.slice(1,4).map(t=>'<li>'+t+'</li>').join('');$('eq').textContent=unit[4];$('tryit').textContent=unit[5];
 slider.min=unit[7];slider.max=unit[8];slider.value=unit[9];plot();
 $('project').textContent=unit[12];const [name,url]=refs[unit[13]];$('ref').textContent=name;$('ref').href=url;}
 score();window.scrollTo(0,0)
}
window.onhashchange=draw;draw()
