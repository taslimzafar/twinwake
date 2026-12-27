const $=id=>document.getElementById(id),body=document.body
let P={xp:0,best:{},runs:[],wins:0,perfect:0,streak:0,day:-1,music:true,sound:true,buzz:true,skill:10,face:0}
try{Object.assign(P,JSON.parse(localStorage.twinwake))}catch{}
let b,s,path='',mode='Classic',level=1,help=0,combo=0,peak=0,locked=false,deadline=0,score=0,dateKey,started,gameId=0
const today=()=>Math.floor(Date.now()/86400000),num=n=>String(n).padStart(2,'0')
const next=()=>Math.min(120,Object.keys(P.best).length+1)
const daily=d=>levels[24+(d*37%96)]
const icons={
download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
shrink:'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5',
speaker:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 6q6 6 0 12',
silent:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
gear:'M4 7h5m4 0h7M4 17h10m4 0h2M13 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M18 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
play:'M7 4l12 8-12 8z',calendar:'M4 6h16v15H4zM8 3v5m8-5v5M4 11h16m-11 5h1m4 0h1',
endless:'M12 12C3-2-3 22 7 16C12 14 15 4 20 9C25 15 18 22 12 12Z',
clock:'M12 6a8 8 0 1 0 .01 0M10 2h4M12 10v4l3 1M18 8l2-2',
grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
undo:'M4 10h10a5 5 0 1 1 0 10H9M9 5l-5 5 5 5',
restart:'M4 11a8 8 0 1 1 1 6M4 5v6h6',
hint:'M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8zM10 21h4'}
const icon=n=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[n]+'"/></svg>'
const btn=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
function save(){
 try{localStorage.twinwake=JSON.stringify(P)}catch{}
 if(xp.dataset.value!==String(P.xp)){xp.dataset.value=P.xp;xp.innerHTML='✦ &nbsp;'+P.xp+' XP'}
}
function updateAudioButton(){
 const muted=P.muted||(!P.music&&!P.sound)
 const button=$('audioToggle')
 const label=muted?'Unmute audio':'Mute audio'
 button.setAttribute('aria-label',label)
 button.title=label+' (M)'
 button.classList.toggle('silent',muted)
 button.innerHTML=icon(muted?'silent':'speaker')
}
function toggleAudio(){
 if(!P.music&&!P.sound){P.music=P.sound=true;P.muted=false}
 else P.muted=!P.muted
 audioStart();mix();updateAudioButton();save()
 if(!P.muted)ping(560,.12)
}
function look(){updateAudioButton();body.classList.toggle('day',!!P.light);body.classList.toggle('rose',!!P.rose);sea();mix();save()}
function show(title,html){panel.innerHTML='<h2>'+title+'</h2>'+html+btn('Close','closePanel()');if(!panel.open)panel.showModal();panel.scrollTop=0}
function closePanel(){panel.close();if(locked)home()}
panel.oncancel=e=>{e.preventDefault();closePanel()}
function title(){return mode==='Classic'?'Level '+num(level):mode==='Time Attack'?'Rush · '+score:mode==='Endless'?'Endless · '+level:'Daily'}
function menuView(){
 menu.innerHTML='<h1>Twin<span>wake</span></h1><p>One swipe. Two tides.</p>'+
 btn(icon('play')+'<div>'+(P.resume?'Continue':'Play Classic')+'<small>Level '+num(P.resume?.level||next())+' &nbsp; / &nbsp; 120</small></div>',"start('Classic')",'primary')+
 btn(icon('calendar')+'Daily Challenge'+(P.day===today()?' ✓':''),"start('Daily')")+
 btn(icon('endless')+'Endless',"start('Endless')")+
 btn(icon('clock')+'Time Attack · 120s',"start('Time Attack')")+
 btn(icon('grid')+'Level map','mapView()')+
 (installed?'':'<button id="installGame" onclick="installGame()">'+icon('download')+'Install Game</button>')
}
const root=document.documentElement, expandButton=$('expand')
const fullElement=()=>document.fullscreenElement||document.webkitFullscreenElement
const mobileLayout=matchMedia('(max-width:760px), (pointer:coarse), (max-height:540px)')
function screenButton(){
 const full=!!fullElement()
 expandButton.hidden=!full&&matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches
 expandButton.title=full?'Exit fullscreen':'Enter fullscreen'
 expandButton.setAttribute('aria-label',expandButton.title)
 expandButton.innerHTML=icon(full?'shrink':'expand')
}
function screenHelp(){
 show('Fullscreen','<p>This browser kept its toolbar visible. Open Twinwake directly in your browser, then choose <b>Add to Home Screen</b> or <b>Install app</b>. Launch it from the new icon.</p>')
}
async function toggleScreen(automatic=false){
 try{
  if(fullElement())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
  else {
   const request=root.requestFullscreen||root.webkitRequestFullscreen
   if(!request)throw Error('Fullscreen unavailable')
   if(root.requestFullscreen)await root.requestFullscreen({navigationUI:'hide'})
   else await root.webkitRequestFullscreen()
  }
  }catch(error){
  console.debug('Fullscreen unavailable',error.name,error.message)
  if(!automatic&&body.classList.contains('active'))screenHelp()
 }
 screenButton()
}
document.addEventListener('fullscreenchange',screenButton)
document.addEventListener('webkitfullscreenchange',screenButton)
screenButton()
function enterGame(){
 if(body.classList.contains('active'))return
 body.classList.add('active')
 if(mobileLayout.matches&&!expandButton.hidden&&!fullElement())toggleScreen(true)
}
function home(){
 if(fullElement())toggleScreen(true)
 panel.close();body.classList.remove('active');deadline=0
 start('Classic',undefined,true)
}
let guide,worker
function shift(i){return 'translate3d('+i%5*20/18.4*100+'%,'+Math.floor(i/5)*20/18.4*100+'%,0) scale(.87)'}
function prepare(board,id){
 if(location.protocol==='file:'||!window.Worker)return Promise.resolve({puzzle:board||generate(Date.now()>>>0,P.skill)})
 worker?.terminate()
 return new Promise(resolve=>{
 worker=new Worker('routes.js?v=3')
 worker.onmessage=e=>resolve(e.data)
 worker.onerror=()=>resolve({puzzle:board||generate(Date.now()>>>0,P.skill)})
 worker.postMessage({id,board,skill:P.skill})
 })
}
async function start(m,n,preview=false){
 gameId++;panel.close();mode=m;locked=false;combo=peak=help=0;started=Date.now()
 if(!preview)enterGame()
 let resume=m==='Classic'&&!n?P.resume:null
 level=n||resume?.level||next();dateKey=today()
 if(m!=='Time Attack')deadline=0
 if(m==='Daily')b=daily(dateKey)
 if(m==='Classic')b=levels[level-1]
 guide=null
 let request=gameId
 if(m==='Endless'){
 level=n||1;locked=true;tip.textContent='Finding a new route…'
 const result=await prepare(null,request)
 if(gameId!==request)return
 b=result.puzzle;guide=result.table||routes(b);locked=false
 }
 if(m==='Time Attack'){
 if(!n){score=0;deadline=Date.now()+120000}
 b=levels[Math.floor(Math.random()*8)+Math.min(100,score*3)]
 }
 if(m!=='Endless')prepare(b,request).then(result=>{if(request===gameId)guide=result.table||routes(b)})
 path=resume?.path||'';help=resume?.help||0;s=replay(b,path)
 board.innerHTML='<div class="cell"></div>'.repeat(25)+'<div class="piece sun"></div><div class="piece moon"></div>'
 controls.innerHTML=btn(icon('undo')+'Undo','undo()')+btn(icon('restart')+'Reset','resetBoard()')+btn(icon('hint')+'Hint','hint()')
 menuView();draw(true)
 if(!preview){
 board.animate([{opacity:.65,scale:'.96'},{opacity:1,scale:'1'}],260)
 if(b.pull!=null)tip.textContent='⇈ Gravity pads pull both spirits. Direction flips each turn.'
 else if(Object.keys(b.wind).length)tip.textContent='Arrows push spirits along a current. Collect both lights.'
 else if(b.gate!=null)tip.textContent='▥ Gates open and close on alternate moves.'
 else if(b.p.length)tip.textContent='◎ Step into one portal to leave through the other.'
 }
}
function replay(board,p){return [...p].reduce((a,d)=>step(board,a,+d),board.start)}
function place(e,i){e.style.left=(i%5*20+.8)+'%';e.style.top=(Math.floor(i/5)*20+.8)+'%'}
function draw(fresh=false){
 if(fresh)info.innerHTML=btn(icon('grid')+title(),'mapView()')+'<span id="counter">'+(deadline?clockText():path.length+' moves &nbsp; · &nbsp; Par '+b.par)+'</span>'
 if(!fresh&&!deadline)$('counter').textContent=path.length+' moves · Par '+b.par
 let cells=board.children
 for(let i=0;i<25;i++){
 let e=cells[i],j=b.end.indexOf(i),l=b.l.indexOf(i)
 if(!fresh&&l<0&&i!==b.gate&&i!==b.pull)continue
 if(fresh)place(e,i);e.className='cell '+(b.w.includes(i)?'wall':j>=0?'goal '+(j?'moon':'sun'):'')
 e.textContent=j>=0?(j?'○':'▫'):l>=0&&!(s[2]>>l&1)?'✦':b.p.includes(i)?'◎':b.gate===i?(s[3]?'┊':'▥'):i===b.pull?(s[3]?'⇊':'⇈'):arrows[b.wind[i]]||''
 }
 for(let k=0;k<2;k++){const el=cells[25+k];el.style.transform=shift(s[k]);let face=['','✦','♡'][P.face];if(el.textContent!==face)el.textContent=face}
 controls.firstChild.disabled=!path
 tip.textContent=combo>=3?'Flow ×'+combo+' · '+(combo-2)+' bonus XP':b.l.length&&s[2]!==2**b.l.length-1?'Gather every ✦, then match both outlines.':path.length?'Match both outlines. Walls let one spirit wait.':'Swipe or use arrows. Square follows, circle mirrors.'
 if(!locked&&mode==='Classic'&&body.classList.contains('active')&&!won(b,s)){let refresh=P.resume?.level!==level;P.resume={level,path,help};save();if(refresh)menuView()}
}
function move(d){
 if(locked||panel.open||d<0||deadline&&Date.now()>=deadline)return
 enterGame()
 let trail=[],n=step(b,s,d,trail)
 if(n===s){ping(118);board.animate([{translate:'0'},{translate:'4px'},{translate:'-4px'},{translate:'0'}],140);return}
 let dist=x=>guide?(guide[stateId(x)]?(guide[stateId(x)]>>2)-1:null):solve(b,x)?.length??null
 let route=dist(n)
 combo=route!=null&&route<(dist(s)??Infinity)?combo+1:0;peak=Math.max(combo,peak)
 let old=s;s=n;path+=d;draw()
 if(trail.length>1){
 for(let k=0;k<2;k++){
 let el=board.children[25+k]
 el.animate([old,...trail].map(pair=>({transform:shift(pair[k])})),{duration:trail.length*115,easing:'ease-out'})
 }
 trail.slice(1).forEach((pair,i)=>{ping(580+i*90,.21,.12*(i+1));setTimeout(()=>{if(s===n)burst(board.children[pair[0]],7)},115*(i+1))})
 }
 ping(340+combo*42,.23);if(P.buzz)navigator.vibrate?.(12)
 if(loop)loop.playbackRate.setTargetAtTime(1+Math.min(combo,10)*.006,ctx.currentTime,.5)
 if(old[2]!==n[2]){burst(board.children[25]);ping(880,.45,.09)}
 if(route===null)tip.textContent='No route from here. Undo to recover.'
 if(won(b,s))finish()
}
function undo(){if(locked||!path)return;path=path.slice(0,-1);s=replay(b,path);combo=0;draw()}
function resetBoard(){if(locked)return;path='';s=b.start;combo=peak=0;draw()}
function hint(){
 if(locked)return
 let code=guide?.[stateId(s)],p=guide?(code?{0:code&3,length:(code>>2)-1}:null):solve(b,s);help++;draw()
 tip.textContent=p?'Next swipe  '+arrows[p[0]]+'   ·   '+p.length+' moves to escape':'Undo to return to a solvable position.'
}
let down
board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);down=[e.clientX,e.clientY]}
board.onpointercancel=()=>down=null
board.onpointerup=e=>{
 if(!down)return
 let x=e.clientX-down[0],y=e.clientY-down[1];down=null
 if(Math.max(Math.abs(x),Math.abs(y))>15)move(Math.abs(x)>Math.abs(y)?x>0?1:3:y>0?2:0)
 else rules()
}
document.onkeydown=e=>{
 if(panel.open||e.ctrlKey||e.metaKey)return
 audioStart()
 let k=e.key.toLowerCase(),d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
 if(d>=0){e.preventDefault();move(d%4)}
 if(k==='m'&&!e.repeat)toggleAudio()
 if(k==='z')undo();if(k==='h')hint();if(k==='r')resetBoard();if(k==='escape')home()
}
document.addEventListener('pointerdown',e=>{if(e.target.closest('#audioToggle'))return;audioStart();if(e.target.closest('button'))ping(520,.09);else if(e.target===body||e.target.tagName==='MAIN')burst(e.target,5)})
function rules(){show('How to play','<p>Swipe anywhere on the board. The square moves one cell and the circle moves the opposite way. Use walls to hold one in place. Park both inside their matching outlines.</p><p>✦ Gather lights with either piece.<br>◎ Portals jump to their twin.<br>▥ Gates alternate closed and open after each move.<br>→ Currents push along their arrows.<br>⇈ Gravity pads pull both spirits one step. Their direction flips each turn.</p><small>Arrows or WASD · Z undo · R reset · H hint</small>')}
const clockText=()=>Math.max(0,Math.ceil((deadline-Date.now())/1000))+'s left'
setInterval(()=>{
 if(!deadline)return
 $('counter').textContent=clockText()
 if(Date.now()>=deadline){
 deadline=0;locked=true;gameId++;P.record=Math.max(P.record||0,score);save()
 show('Time’s up','<p>'+score+' escapes · Best '+P.record+'</p>'+btn('Play again',"start('Time Attack')",'primary'))
 }
},200)
function finish(){
 if(mode==='Daily')rankWin()
 locked=true;let id=gameId,perfect=path.length===b.par&&!help,bonus=0,secs=Math.round((Date.now()-started)/1000)
 if(mode==='Classic'){P.best[level]=Math.min(P.best[level]||Infinity,path.length);P.resume=null}
 if(mode==='Daily'&&P.day!==dateKey){P.streak=P.day===dateKey-1?P.streak+1:1;P.day=dateKey;bonus=5*Math.min(P.streak,7)}
 if(mode==='Endless')P.skill=Math.min(78,Math.max(2,P.skill+(help||secs>150?-4:perfect||secs<60?5:2)))
 let gain=10+(perfect?10:0)+Math.max(0,peak-2)+bonus
 P.xp+=gain;P.wins++;if(perfect)P.perfect++
 P.runs.push({name:title(),moves:path.length,par:b.par,secs});P.runs.sort((a,b)=>b.par-b.moves-(a.par-a.moves)||b.par-a.par||a.secs-b.secs);P.runs=P.runs.slice(0,10);save()
 ;[440,554,659,880].forEach((v,i)=>ping(v,.56,i*.095));burst(board,42)
 if(mode==='Time Attack'){score++;setTimeout(()=>{if(id===gameId)start(mode,1)},440);return}
 let badge=P.wins===1?'First crossing':perfect&&P.perfect===1?'Perfect line':bonus?'Daily tide · '+P.streak+' days':peak>=5?'Flow master':''
 setTimeout(()=>{
 if(id!==gameId)return
 show(perfect?'Perfect tide':'Escaped','<strong id="gain">+0 XP</strong><p>'+path.length+' moves · Par '+b.par+' · '+secs+'s<br>'+badge+'</p>'+
 (mode==='Daily'?'<p id="sync"></p>'+btn('Daily rankings','globalBoard()','primary'):mode==='Classic'&&level===120?btn('Level map','mapView()','primary'):btn('Next puzzle','start(mode,level+1)','primary'))+
 btn('Share result','shareResult()')+btn('Home','home()'))
 syncLabel();let i=0,t=setInterval(()=>{if(!$('gain')||++i>=20)clearInterval(t);if($('gain'))$('gain').textContent='+'+Math.ceil(i*gain/20)+' XP'},25)
 },380)
}
function mapView(page=Math.floor((next()-1)/20)){
 let html='<div class="map">'
 for(let i=page*20+1;i<=page*20+20;i++)html+='<button style="animation-delay:'+((i-1)%20*18)+'ms" '+(i>next()?'disabled':'')+' class="'+(P.best[i]?'done':i===next()?'primary':'')+'" onclick="start(\'Classic\','+i+')">'+num(i)+(P.best[i]===levels[i-1].par?'✦':'')+'</button>'
 show(['First light','Crossings','Tide gates','Currents','Open water','Deep sea'][page],html+'</div><div class="row">'+btn('‹','mapView('+(page+5)%6+')')+'<span>'+(page+1)+' / 6</span>'+btn('›','mapView('+(page+1)%6+')')+'</div>'+btn('How to play','rules()'))
}
function toggle(k){if(P.muted&&['music','sound'].includes(k)){P.muted=false;P.music=P.sound=false}P[k]=!P[k];look();options()}
function options(){
 show('Settings',btn('Automatic ranking · '+(P.private?'Off':'On'),'privacy()')+'<small>Daily wins send a random player ID and moves. Only an alias and score appear publicly.</small>'+['music','sound','buzz','light','rose'].map((k,i)=>k==='rose'&&P.xp<60?'<small>Amber theme unlocks at 60 XP</small>':btn(['Music','Sound effects','Vibration','Light mode','Amber theme'][i]+' · '+(P[k]&&!(P.muted&&i<2)?'On':'Off'),"toggle('"+k+"')")).join('')+
 (P.xp>=20?btn('Spirit · '+['Eyes','Star','Heart'][P.face],'P.face=(P.face+1)%(P.xp>=100?3:2);save();draw();options()'):'<small>Star spirits unlock at 20 XP</small>')+btn('How to play','rules()'))
}
function stats(){
 show('Logbook','<p>'+P.wins+' escapes · '+P.perfect+' perfect<br>'+ (today()-P.day>1?0:P.streak)+' day streak · '+P.xp+' XP<br>Time Attack best · '+(P.record||0)+'</p>'+
 [P.wins?'✦ First crossing':'',P.perfect?'✦ Perfect line':'',P.wins>=10?'✦ Navigator':''].join(' ')+btn('Global daily board','globalBoard()')+'<h3>Local top ten</h3>'+(P.runs.map((r,i)=>'<p>'+(i+1)+' · '+r.name+' · '+r.moves+'/'+r.par+' · '+r.secs+'s</p>').join('')||'Complete a puzzle to rank here.'))
}
async function shareResult(){
 let text='Twinwake · '+title()+' · '+path.length+' moves / par '+b.par+'\nhttps://taslimzafar.github.io/twinwake/'
 try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);$('gain').textContent='Result copied'}}catch(e){if(e.name!=='AbortError')prompt('Copy result',text)}
}
gear.innerHTML=icon('gear')
look();home();sync()
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')
