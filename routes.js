// Reverse BFS over reachable states. Low two bits give the next move.
function stateId(s){return s[0]+25*s[1]+625*s[2]+2500*s[3]}
function routes(b){
 const table=new Uint16Array(5000),back=[],q=[b.start],ends=[]
 back[stateId(b.start)]=[]
 for(let s of q){
  const i=stateId(s)
  if(won(b,s)){ends.push(i);table[i]=4;continue}
  for(let d=0;d<4;d++){
   const n=step(b,s,d),j=stateId(n)
   if(i===j)continue
   if(!back[j]){back[j]=[];q.push(n)}
   back[j].push(i*4+d)
  }
 }
 for(let j of ends)for(let edge of back[j]){
  const i=edge>>2
  if(!table[i]){table[i]=(table[j]&~3)+4+(edge&3);ends.push(i)}
 }
 return table
}
if(typeof importScripts==='function'){
 importScripts('engine.js?v=2')
 onmessage=({data:{id,board,skill}})=>{
  const puzzle=board||generate(Date.now()>>>0,skill),table=routes(puzzle)
  postMessage({id,puzzle,table},[table.buffer])
 }
}
