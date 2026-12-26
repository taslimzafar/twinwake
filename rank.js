const rankAPI='https://twinwake-ranks.springycycle8.chatgpt.site/daily'
const alias=id=>'Tide '+id.toUpperCase()
let sending=false,retryTimer,delay=5000
function syncLabel(){
 let e=$('sync')
 if(e)e.textContent=P.private?'Saved locally':P.pending?.length?'Waiting to sync…':P.rejected?'Saved locally · ranking closed':'Ranked as '+alias(P.player.slice(0,8))
}
function rankWin(){
 if(P.private)return
 P.player??=crypto.randomUUID().replaceAll('-','')
 P.pending??=[]
 P.rejected=false
 const old=P.pending.find(x=>x.day===dateKey)
 if(!old)P.pending.push({day:dateKey,path})
 else if(path.length<old.path.length)old.path=path
 save();sync()
}
async function sync(){
 if(sending||P.private||!P.pending?.length)return
 sending=true
 clearTimeout(retryTimer)
 const item=P.pending[0],submitted=item.path
 try{
 const r=await fetch(rankAPI+'?day='+item.day,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({player:P.player,path:submitted}),signal:AbortSignal.timeout(10000)})
 if([400,410,413,422].includes(r.status))P.rejected=true
 else if(!r.ok||(await r.json()).mine!==P.player.slice(0,8))throw Error()
 else P.rejected=false
 if(P.pending[0]===item&&item.path===submitted)P.pending.shift()
 delay=5000;save()
 }catch{delay=Math.min(300000,delay*2)}
 finally{sending=false;syncLabel();if(P.pending?.length)retryTimer=setTimeout(sync,delay)}
}
addEventListener('online',sync)
function privacy(){
 P.private=!P.private
 if(P.private)P.pending=[]
 save();options()
}
async function globalBoard(){
 show('Daily ranks','<div id="rank">Loading rankings…</div><p>Fewest moves wins. Ties share a rank. Resets at midnight UTC.</p>'+btn('Refresh','globalBoard()'))
 const target=$('rank')
 await sync()
 try{
 let r=await fetch(rankAPI,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error()
 const {rows}=await r.json()
 let rank=0
 target.textContent=rows.length?'':'No scores yet today.'
 rows.forEach(({id,moves},i)=>{
 if(!i||moves!==rows[i-1].moves)rank=i+1
 const row=document.createElement('div'),me=id===P.player?.slice(0,8)
 row.className='row'+(me?' done':'')
 row.textContent='#'+rank+'   '+alias(id)+(me?' · You':'')
 const score=document.createElement('strong');score.textContent=moves+' moves';row.append(score);target.append(row)
 })
 }catch{target.textContent='Rankings unavailable. Check your connection.'}
}
