const e=require('./engine'),fs=require('fs')
let boards=[]
for(let i=1;i<=120;i++){
 let b, n=0
 do{b=e.generate(i+1000*n++,i)}while(i>1&&b.par<Math.min(19,3+Math.floor(i/7)))
 boards.push(b)
 if(i%10===0)console.log(i)
}
fs.writeFileSync('levels.js','const levels='+JSON.stringify(boards))
