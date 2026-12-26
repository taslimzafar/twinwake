// Bundled with the exact client engine and campaign by build.mjs
const headers={'Access-Control-Allow-Origin':'*','Cache-Control':'no-store','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}
const reply=(x,status=200)=>Response.json(x,{headers,status})
export default {async fetch(req,{DB}){
 const url=new URL(req.url), today=Math.floor(Date.now()/86400000)
 if(req.method==='OPTIONS')return new Response(null,{headers})
 const test=url.pathname==='/check'
 if(!test&&url.pathname!=='/daily'&&url.pathname!=='/')return reply({},404)
 let day=Number(url.searchParams.get('day')||today)
 if(!Number.isInteger(day)||day>today||day<today-1)return reply({error:'expired'},410)
 const key=test?-day:day
 let mine
 if(req.method==='POST'){
  if(+req.headers.get('content-length')>5000)return reply({},413)
  let data
  try{data=await req.json()}catch{return reply({},400)}
  const {player,path}=data||{}
  if(typeof player!=='string'||!/^[a-f0-9]{32}$/.test(player)||typeof path!=='string'||!/^([0-3]{1,4096})$/.test(path))return reply({},400)
  const b=levels[24+day*37%96]
  let s=b.start
  for(let d of path){
   let n=step(b,s,+d)
   if(s===n||won(b,s))return reply({},422)
   s=n
  }
  if(!won(b,s))return reply({},422)
  await DB.batch([
   DB.prepare('INSERT INTO scores(day,player,moves) VALUES(?,?,?) ON CONFLICT(day,player) DO UPDATE SET moves=excluded.moves WHERE excluded.moves<scores.moves').bind(key,player,path.length),
   DB.prepare('DELETE FROM scores WHERE day<? AND day>0 OR day>? AND day<0').bind(today-1,1-today)
  ])
  mine=player.slice(0,8)
 }else if(req.method!=='GET')return reply({},405)
 let {results}=await DB.prepare('SELECT substr(player,1,8) AS id,moves FROM scores WHERE day=? ORDER BY moves,player LIMIT 20').bind(key).all()
 return reply({day,rows:results,mine})
}}
