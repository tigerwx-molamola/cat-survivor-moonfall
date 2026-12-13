/* Portable saves work across different website origins without a shared server. */
window.SaveTransfer=(()=>{
 const PREFIX='MOONFALL1.';
 const WEAPONS=new Set(['twig','wand','bow','hammer','spear','star','daggers','flail','cannon','fan','prism','honey','axe','drum','machine','chakram','flame','rail','bubblewand','pinecone','gearblade','sunray']);
 const ARMOUR=new Set(['vest','cloak','plate','crown','shell','scarf','robes','helm','bubble','obsidian','aurora','royal','coral','thorn','river','marble','sun','lanterncoat','mossplate','novamantle']);
 function valid(p){
  return p&&typeof p==='object'&&!Array.isArray(p)&&Number.isFinite(p.coins)&&p.coins>=0&&p.coins<1e9&&
   Number.isFinite(p.gems)&&p.gems>=0&&p.gems<1e9&&Number.isInteger(p.stageUnlocked)&&
   p.stageUnlocked>=1&&p.stageUnlocked<=60&&Array.isArray(p.inventory)&&p.inventory.length<=500&&
   p.equipped&&typeof p.equipped==='object'&&
   p.inventory.every(i=>i&&typeof i.id==='string'&&i.id.length<100&&
     typeof i.base==='string'&&(WEAPONS.has(i.base)||ARMOUR.has(i.base))&&
     Number.isInteger(i.rarity)&&i.rarity>=0&&i.rarity<=4&&
     Number.isInteger(i.level)&&i.level>=1&&i.level<=10)&&
   ['weapon','armour'].every(kind=>p.inventory.some(i=>i.id===p.equipped[kind]&&
     (kind==='weapon'?WEAPONS:ARMOUR).has(i.base)));
 }
 function encode(profile){
  if(!valid(profile))throw Error('This save cannot be exported.');
  const bytes=new TextEncoder().encode(JSON.stringify(profile));
  if(bytes.length>80000)throw Error('This save is too large to copy as a code.');
  return PREFIX+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 }
 function decode(raw){
  const code=String(raw||'').trim();
  if(!code.startsWith(PREFIX)||code.length>110000||!/^[A-Za-z0-9_-]+$/.test(code.slice(PREFIX.length)))throw Error('This is not a Moonfall portable save code.');
  let profile;try{const b64=code.slice(PREFIX.length).replace(/-/g,'+').replace(/_/g,'/');const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));profile=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))}catch{throw Error('This save code is incomplete or damaged.')}
  if(!valid(profile))throw Error('This save does not contain valid Moonfall progress.');
  return profile;
 }
 return {encode,decode,valid};
})();
