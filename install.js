// Capture the browser event before the soundtrack and game scripts load.
let installEvent,installBusy=false
const appMode=matchMedia('(display-mode: standalone), (display-mode: minimal-ui), (display-mode: fullscreen)')
let installed=!!navigator.standalone || appMode.matches && !document.fullscreenElement
addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 installEvent=event
})
addEventListener('appinstalled',()=>{
 installed=true
 installEvent=null
 document.querySelector('#installGame')?.remove()
 if(document.querySelector('#installSteps'))panel.close()
})
function installHelp(){
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const android=/Android/i.test(navigator.userAgent)
 const steps=apple?
 ['Open Twinwake in <b>Safari</b> and tap <b>Share</b>.','Choose <b>Add to Home Screen</b>.','Enable <b>Open as Web App</b> if shown, then tap <b>Add</b>.']:
 android?
 ['Open Twinwake directly in <b>Chrome</b>.','Tap the <b>⋮</b> menu and choose <b>Add to Home screen</b> or <b>Install app</b>.','Select <b>Install</b> if offered and confirm.']:
 ['Open Twinwake in <b>Chrome</b> or <b>Edge</b>.','Look for the install icon in the address bar or the install option in the browser menu.','Choose <b>Install</b> if available.']
 show('Install Game','<img src="small.png" width="64" height="64" alt="" style="border-radius:16px"><ol id="installSteps"><li>'+steps.join('</li><li>')+'</li></ol><p>Launch Twinwake from its icon for offline play and fullscreen where supported.</p>')
}
async function installGame(){
 if(installBusy||installed)return
 if(!installEvent)return installHelp()
 const request=installEvent
 installEvent=null
 installBusy=true
 try{
  await request.prompt()
  await request.userChoice
 }catch{
  if(!installed)installHelp()
 }finally{installBusy=false}
}
