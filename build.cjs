const e=require('./engine'),fs=require('fs')
let boards=[]
for(let i=1;i<=120;i++){
 let b, n=0
 do{b=e.generate(i+1000*n++,i)}while(i>1&&b.par<Math.min(19,3+Math.floor(i/7)))
 if(i>=85){
  const original=b.par
  for(let x=0;x<25;x++){
   if([...b.start.slice(0,2),...b.end,...b.w,...b.p,...b.l,b.gate].includes(x)||x in b.wind)continue
   b.pull=x
   let path=e.solve(b)
   if(path&&path.length>=original-1&&path.length<=25){b.par=path.length;break}
   delete b.pull
  }
 }
 boards.push(b)
 if(i%10===0)console.log(i)
}
fs.writeFileSync('levels.js','const levels='+JSON.stringify(boards))
