const fs=require('fs'), assert=require('assert/strict')
const {step,solve,won}=require('./engine')
const boards=JSON.parse(fs.readFileSync('levels.js','utf8').split('=')[1])
const {routes,stateId}=Function('step','won',fs.readFileSync('routes.js','utf8')+';return {routes,stateId}')(step,won)
let times=[],count=0
for(let b of boards){
 let table=routes(b),s=b.start
 assert.equal((table[stateId(s)]>>2)-1,b.par)
 while(!won(b,s)){
 const code=table[stateId(s)],n=step(b,s,code&3)
 let t=performance.now()
 const diff=(table[stateId(s)]>>2)-(table[stateId(n)]>>2)
 times.push(performance.now()-t)
 assert.ok(table[stateId(n)])
 assert.equal(diff,1);count++;s=n
 }
}
console.log('hint moves',count,'max lookup ms',Math.max(...times))
async function api(){
 const url=fs.readFileSync('rank.js','utf8').split("'")[1].replace('/daily','/check')
 const day=(await (await fetch(url)).json()).day,player=crypto.randomUUID().replaceAll('-','')
 const post=path=>fetch(url+'?day='+day,{method:'POST',body:JSON.stringify({player,path})})
 const p=solve(boards[24+day*37%96])
 for(const [path,status] of [['foo',400],[p.slice(1),422],[p,200],[p,200]]){
 let r=await post(path);console.log(status,r.status);assert.equal(r.status,status)
 if(status===200)assert.equal((await r.json()).mine,player.slice(0,8))
 }
 let rows=(await (await fetch(url)).json()).rows.filter(x=>x.id===player.slice(0,8))
 assert.equal(rows.length,1);assert.equal(rows[0].moves,p.length)
 console.log('isolated anonymous read/write and validation passed')
}
if(process.argv.includes('--live'))api()
