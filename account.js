/* GitHub Pages cannot use the private site's authenticated cloud save API. */
window.CloudSave=(()=>{
 const BACKUP='cat-survivor-local-backup-v1';
 let getProfile,setProfile,status='Progress is saved in this browser.',candidate=null,exportCode='';
 function summary(p){return `Stage ${p.stageUnlocked} · ${Math.floor(p.coins)} coins · ${p.inventory.length} pieces of gear`}
 function render(){
  const panel=document.getElementById('panel');panel.dataset.accountOpen='yes';
  panel.innerHTML=`<div class="section-head"><div><h2>Move your cat save</h2><p>This GitHub page saves progress in this browser. Copy a portable code to move it to another device.</p></div></div><div class="account-grid"><article class="account-card"><h3>Export this save</h3><p>${summary(getProfile())}</p><button class="mini-btn" data-cloud="export">Copy portable save</button>${exportCode?`<textarea class="portable-code" readonly aria-label="Your portable save code">${exportCode}</textarea>`:''}</article><article class="account-card"><h3>Import a save</h3><p>Paste a portable code copied from the old game or another device.</p><textarea class="portable-code" id="portableInput" aria-label="Paste portable save code" placeholder="MOONFALL1.…"></textarea><button class="mini-btn" data-cloud="preview">Check save</button></article>${candidate?`<article class="account-card account-wide"><h3>Ready to import</h3><p>Incoming: ${summary(candidate)}<br>This browser: ${summary(getProfile())}</p><p>A backup of this browser's current save will be kept before the incoming save replaces it.</p><button class="mini-btn" data-cloud="confirm">Import this save</button><button class="mini-btn secondary" data-cloud="cancel">Cancel</button></article>`:''}</div><p class="account-status" role="status">${status}</p><p class="card-sub">The private site's short account code cannot sync with GitHub Pages. Open Account there and copy its portable save instead. Keep both codes private.</p>`;
 }
 async function action(event){
  const kind=event.target.closest('[data-cloud]')?.dataset.cloud;if(!kind)return;
  if(kind==='export'){try{exportCode=SaveTransfer.encode(getProfile());try{await navigator.clipboard.writeText(exportCode);status='Portable save copied.'}catch{status='Select and copy the code shown above.'}}catch(e){status=e.message}}
  if(kind==='preview'){try{candidate=SaveTransfer.decode(document.getElementById('portableInput').value);status='Save checked. Review the progress before importing.'}catch(e){candidate=null;status=e.message}}
  if(kind==='cancel'){candidate=null;status='Import cancelled.'}
  if(kind==='confirm'&&candidate){try{localStorage.setItem(BACKUP,JSON.stringify(getProfile()));setProfile(candidate);candidate=null;status='Save imported. A backup of your previous progress remains on this device.'}catch{status='Import failed: browser storage is unavailable.'}}
  render();
 }
 function init(get,set){getProfile=get;setProfile=set;document.getElementById('panel').addEventListener('click',action)}
 return {init,render,schedule(){}};
})();
