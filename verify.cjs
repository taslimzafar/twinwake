const assert=require('node:assert/strict'),fs=require('node:fs'),e=require('./engine')
const boards=JSON.parse(fs.readFileSync('levels.js','utf8').split('=')[1])
assert.equal(boards.length,120)
assert.equal(new Set(boards.map(JSON.stringify)).size,120)
let moves=0,gravity=0,max=0
for(const b of boards){
 const t=performance.now(),p=e.solve(b)
 max=Math.max(max,performance.now()-t)
 assert.ok(p)
 assert.equal(p.length,b.par)
 let s=b.start
 for(let d of p){
  let n=e.step(b,s,+d)
  assert.notDeepEqual(n,s)
  assert.notEqual(n[0],n[1])
  for(let x of n.slice(0,2))assert.ok(x>=0&&x<25&&!b.w.includes(x))
  s=n;moves++
 }
 if(b.pull!=null)gravity++
 assert.ok(e.won(b,s))
}
console.log({boards:boards.length,moves,gravity,slowestSolveMs:max})
for(let i=1;i<21;i++)assert.ok(e.solve(e.generate(10000+i,i*3)))
console.log('20 additional generated puzzles solved')
