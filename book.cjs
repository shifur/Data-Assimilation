const fs=require('node:fs'),vm=require('node:vm')
vm.runInNewContext(fs.readFileSync('data.js','utf8')+'\n;'+fs.readFileSync('guide.js','utf8')+'\n;('+build.toString()+')()',{fs})
function build(){
let readme=`# Field Notes • Data Assimilation

How can one weather station tell us something about a town ten miles away? Start with a map, work through the clues and test your answer on each page.

[Open the interactive course](https://shifur.github.io/Data-Assimilation/)

**Offline study** • Extract the whole archive and open **index.html** in a browser. Keep the files together. No installation is needed. Choose a lecture or dated class, open its lab, then work through the slides. Original page images are only available in the private offline edition. Use **Review a miss** to revisit mistakes. Progress is local to the browser when available.

**Reading on GitHub** • Open a chapter below. Each check has a folded answer. Page numbers include the title page. Watch for a one-page difference from the number printed in a slide footer.

| Chapter | PDF pages and questions |
| --- | ---: |
`
for(const [k,q] of Object.entries(cards)){
 const u=units[+k[1]-1],ref=refs[u[13]]
 readme+='| ['+k+' · '+titles[k][0]+']('+k+'.md) | '+q.length+' |\n'
 let s='# '+k+' · '+titles[k][0]+'\n\n[Course index](README.md)\n\n## '+u[0]+'\n\n'+u.slice(1,4).map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\n> '+u[4]+'\n\n'+u[5]+'\n\n| '+u[6]+' | '+u[11].join(' | ')+' |\n|'+ ' ---: |'.repeat(u[11].length+1)+'\n'
 for(const x of new Set([u[7],u[9],Math.round((u[7]+u[8])/2),u[8]].sort((x,y)=>x-y)))s+='| '+x+' | '+u[10](x).map(y=>+y.toFixed(3)).join(' | ')+' |\n'
 s+='\n## Research exercise\n\n'+u[12]+'\n\nBackground reading • ['+ref[0]+']('+ref[1]+')\n\n'
 let last=''
 q.forEach(([a,b,c],i)=>{
 const [,title,walk]=focus[+k[1]-1].find(x=>i<x[0])
 if(last!==title){s+='## '+title+'\n\n'+walk+'\n\n';last=title}
 let order=[0,1,2].sort(()=>Math.random()-.5)
 s+='### Page '+(i+1)+' · '+titles[k][i]+'\n\n'+a+' **_____** '+c+'\n\n'+order.map((o,r)=>'- '+ 'ABC'[r]+'. '+b[o]).join('\n')+'\n\n<details><summary>Check your answer</summary>\n\n**'+ 'ABC'[order.indexOf(0)]+'.** '+a+b[0]+c+'\n\n</details>\n\n'
 })
 fs.writeFileSync(''+k+'.md',s)
}
fs.writeFileSync('README.md',readme+`
## Coverage and sources

This independent study companion follows Dr. Hristo G. Chipilski’s Spring 2025 Data Assimilation lectures. The nine decks contain 380 PDF pages. The 18 dated classroom files add 444 pages, including annotated repeats and handwritten derivations. The [page map](coverage.csv) lists all 824 page visits. Seven identical file copies in the outer folder are counted once. The dated route reuses the closest concept check, sometimes as a related review question. Handwritten steps are preserved visually in the offline edition and are not individually transcribed. Logistics and outline pages use orientation or preview questions. Exercises are original teaching examples, not new research findings. Homework submissions, reference books and standalone notebooks are outside the lecture sequence.

The private offline package includes page images. The Git project deliberately excludes them. To add the images locally, run **python render.py "/path/to/Lecture Notes/Lecture notes"** with PyMuPDF and Pillow installed. Without them, use the numbered PDF alongside the lessons. Keep the original teaching material private.

## Maintenance

Edit data.js for cards, titles and the page map. The first option in the source is correct and the application shuffles choices. Edit guide.js for worked examples and research links. Run **node test.cjs** for data and interaction checks with a simulated document and **node book.cjs** to rebuild the Markdown chapters. The tests do not evaluate layout or mathematical correctness.
`)
fs.writeFileSync('coverage.csv','File,PDF page,Review deck,Review page\n'+Object.entries(route).flatMap(([k,v])=>v.map(([l,j],i)=>[files[k],i+1,l,j].join(','))).join('\n')+'\n')
}
