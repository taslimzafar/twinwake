function sea(){
 const c=sky.getContext('2d'),w=sky.width=innerWidth,h=sky.height=innerHeight,light=document.body.classList.contains('day')
 let seed=704,r=()=>((seed=seed*16807%2147483647)/2147483647)
 function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 let g=c.createLinearGradient(0,0,0,h)
 ;(light?['#94d7fb','#dff9ff','#9cd8e6','#578fad']:['#070f26','#152f54','#24647b','#07192e']).forEach((k,i)=>g.addColorStop([0,.48,.73,1][i],k))
 c.fillStyle=g;c.fillRect(0,0,w,h)
 let x=w*(w<=760?.49:.135),y=w<=760?84:h*.23,R=Math.min(w<=760?17:w*.046,h*.064)
 for(let i=0;i<250;i++)circle(r()*w,r()*h*.68,r()*1.3,'#fff'+(2+i%8))
 g=c.createRadialGradient(x,y,0,x,y,R*5);g.addColorStop(0,'#91fff851');g.addColorStop(1,'#76caff00');circle(x,y,R*5,g)
 circle(x,y,R,light?'#ffda93':'#c8fff5')
 if(!light){c.save();c.globalCompositeOperation='source-over';circle(x+R*.36,y-R*.28,R*.91,'#203f59');c.restore()}
 for(let layer=0;layer<4;layer++){
 c.beginPath();c.moveTo(0,h)
 for(let i=0;i<=w+6;i+=5){
 let z=i/w,scale=Math.abs(z-.5)*2
 c.lineTo(i,h*(.72+.018*layer-scale*(.18+.06*Math.sin(z*16+layer*2)+.028*Math.sin(z*42+layer)+.009*r())))
 }
 c.lineTo(w,h);c.fillStyle=(light?['#98ccda','#7fb6ce','#6aa3bc','#5089a8']:['#24516a','#1b405b','#10304b','#0a203b'])[layer];c.fill()
 }
 for(let i=0;i<620;i++){
 let z=r(),a=z*z
 c.fillStyle=i%4?'#acecff24':'#83fbe644';c.fillRect(r()*w,h*(.765+.24*a),r()*(9+a*40),.5+a)
 }
 for(let i=0;i<6;i++){
 c.beginPath();c.moveTo(0,h)
 for(let j=0;j<=w+4;j+=4)c.lineTo(j,h*(.84+i*.033+.032*Math.sin(j/w*9+i*.8)+.022*Math.sin(j/w*4+i)))
 c.lineTo(w,h);c.fillStyle=light?'#42789533':'#06163170';c.fill();c.strokeStyle='#78cee622';c.stroke()
 }
}
onresize=sea
function burst(el,n=15){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 let a=el.getBoundingClientRect()
 for(let i=0;i<n;i++){
 let p=document.createElement('i'),t=Math.random()*6.28,d=(35+Math.random()*75)*(n>25?2:1)
 p.style.cssText='position:fixed;pointer-events:none;width:6px;height:6px;border-radius:50%;background:var(--'+(i%2?'a':'b')+');left:'+(a.left+a.width/2)+'px;top:'+(a.top+a.height/2)+'px;z-index:10'
 ;(panel.open?panel:document.body).append(p)
 p.animate([{},{transform:'translate('+Math.sin(t)*d+'px,'+Math.cos(t)*d+'px)',opacity:0}],550+i*7).onfinish=()=>p.remove()
 }
}
let ctx,loop,vol,master
function audioStart(){
 if(!window.AudioContext)return
 if(!ctx){
 ctx=new AudioContext()
 master=ctx.createGain()
 master.gain.value=P.muted?0:1
 master.connect(ctx.destination)
 if(typeof track!=='undefined'){
 let raw=atob(track),buf=ctx.createBuffer(1,raw.length,12000),a=buf.getChannelData(0)
 for(let i=0;i<a.length;i++){let v=(raw.charCodeAt(i)<<24>>24)/126;a[i]=v*Math.abs(v)*Math.min(1,i/5000,(a.length-i)/5000)}
 loop=ctx.createBufferSource();loop.buffer=buf;loop.loop=true;vol=ctx.createGain();loop.connect(vol).connect(master);loop.start()
 }}
 ctx.resume();mix()
}
function mix(){
 if(master)master.gain.setTargetAtTime(P.muted||document.hidden?0:1,ctx.currentTime,.006)
 if(vol)vol.gain.setTargetAtTime(P.music&&!document.hidden?.28:0,ctx.currentTime,.2)}
document.addEventListener('visibilitychange',mix)
function ping(f=400,len=.15,delay=0){
 if(!ctx||!P.sound||P.muted)return
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*.92,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.095,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g).connect(master);o.start(t);o.stop(t+len)
}

