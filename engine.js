// State = sun, moon, collected lights, gate phase. Directions run clockwise.
const D=[-5,1,5,-1], arrows='↑→↓←'
function step(b,s,d,trail){
 let [a,c,m,g]=s
 function walk(x,k){
  let y=x+D[k]
  if(y<0||y>=25||Math.abs(x%5-y%5)>1||b.w.includes(y)||(!g&&y===b.gate))return x
  return b.p.includes(y)?b.p[1-b.p.indexOf(y)]:y
 }
 let u=walk(a,d),v=walk(c,(d+2)%4)
 if(u===v||(u===c&&v===a)||(u===a&&v===c))return s
 for(let i=0;i<4;i++){
  trail?.push([u,v])
  for(let x of [u,v]){
   let j=b.l.indexOf(x)
   if(j>=0)m|=1<<j
  }
  if(i===3)break
  let pull=i===0&&(u===b.pull||v===b.pull)
  let h=pull?g*2:b.wind[u],k=pull?g*2:b.wind[v],r=h==null?u:walk(u,h),t=k==null?v:walk(v,k)
  if(r===t||(r===v&&t===u)||(r===u&&t===v))break
  u=r;v=t
 }
 return [u,v,m,b.gate==null?0:1-g]
}
function won(b,[a,c,m]){return a===b.end[0]&&c===b.end[1]&&m===(1<<b.l.length)-1}
function solve(b,start=b.start){
 let q=[[start,'']],seen=new Uint8Array(5000);seen[start[0]+25*start[1]+625*start[2]+2500*start[3]]=1
 for(let i=0;i<q.length;i++){
  let [s,p]=q[i]
  if(won(b,s))return p
  for(let d=0;d<4;d++){
   let n=step(b,s,d),key=n[0]+25*n[1]+625*n[2]+2500*n[3]
   if(!seen[key]){seen[key]=1;q.push([n,p+d])}
  }
 }
 return null
}
function generate(seed,level){
 if(level===1)return {start:[20,4,0,0],end:[12-1,13],w:[1,7,12,17,23],l:[],p:[],wind:{},par:3}
 let rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let target=Math.min(23,4+Math.floor(level/6))
 for(let tries=0;;tries++){
  let cells=Array.from({length:25},(_,i)=>i),take=()=>cells.splice(Math.floor(rand()*cells.length),1)[0]
  let b={start:[take(),take(),0,0],end:[take(),take()],w:Array.from({length:3+Math.floor(rand()*4)},take),l:Array.from({length:level<9?0:level<49?1:2},take),p:level>=25?[take(),take()]:[],wind:{}}
  if(level>=41)b.gate=take()
  if(level>=65){let x=take(),d=x%5<3?1:3;b.wind[x]=d;if(cells.includes(x+D[d]))b.wind[x+D[d]]=d}
  let path=solve(b)
  if(path&&path.length>=Math.max(3,target-1-Math.floor(tries/20))&&path.length<=target+3){
   b.par=path.length;return b
  }
 }
}
if(typeof module!=='undefined')module.exports={step,solve,generate,won}

