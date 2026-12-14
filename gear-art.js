/* The item cards and the cat's hands use the same isolated source artwork. */
window.GearArt=(()=>{
 const first=['twig','wand','bow','hammer','spear','star','daggers','flail','cannon','fan','prism','honey','axe','drum','machine','chakram'];
 const extra={flame:6,rail:7,bubblewand:8,pinecone:9,gearblade:10,sunray:11};
 const armour=['vest','cloak','plate','crown','shell','scarf','robes','helm','bubble','obsidian','aurora','royal','coral','thorn','river','marble'];
 const armourExtra=['sun','lanterncoat','mossplate','novamantle'];
 const evolvedCore={twig:0,wand:1,bow:2,hammer:3,spear:4,star:5,daggers:6,flail:7,cannon:8,fan:9};
 const evolvedSix={prism:0,honey:1,axe:2,drum:3,machine:4,chakram:5};
 const evolvedLate={flame:0,rail:1,bubblewand:2,pinecone:3,gearblade:4,sunray:5};
 function entry(kind,key,evo){
  if(evo&&kind==='weapon'){
   if(key in evolvedCore)return {sheet:'gear-evolved-core.webp',cell:evolvedCore[key],cols:4,rows:3};
   if(key in evolvedSix)return {sheet:'gear-evolved-six.webp',cell:evolvedSix[key],cols:3,rows:2};
   if(key in evolvedLate)return {sheet:'gear-evolved.webp',cell:evolvedLate[key],cols:4,rows:4,cutAt:key==='sunray'?.83:1};
   return null;
  }
  let cell=(kind==='weapon'?first:armour).indexOf(key);
  if(cell>=0)return {sheet:kind==='weapon'?'gear-weapons.webp':'gear-armour.webp',cell,rows:4};
  if(kind==='weapon'&&key in extra)return {sheet:'gear-weapons-extra.webp',cell:extra[key],rows:3};
  cell=armourExtra.indexOf(key);
  return cell>=0?{sheet:'gear-armour-extra.webp',cell,rows:4}:null;
 }
 const images=new Map(),cutouts=new Map(),urls=new Map();
 function clean(im,art){
  const cols=art.cols||4,cw=im.naturalWidth/cols,ch=im.naturalHeight/art.rows,w=Math.ceil(cw),h=Math.ceil(ch);
  const src=document.createElement('canvas');src.width=w;src.height=h;
  const s=src.getContext('2d',{willReadFrequently:true});s.drawImage(im,(art.cell%cols)*cw,Math.floor(art.cell/cols)*ch,cw,ch,0,0,w,h);
  const data=s.getImageData(0,0,w,h),rgba=data.data;let left=w,top=h,right=0,bottom=0;
  // Drop the noisy generated halo; retain the exact painted item and its details.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=(y*w+x)*4,a=rgba[p+3];
   // Two source cells contain detached specks at the bottom edge. These are
   // remnants from the neighbouring atlas row, not part of either weapon.
   const strayFlame=art.sheet==='gear-weapons-extra.webp'&&art.cell===6&&y>=h*.96;
   const strayGearblade=art.sheet==='gear-evolved.webp'&&art.cell===4&&y>=h*.97;
   if(a<185||y>=h*(art.cutAt||1)||strayFlame||strayGearblade){rgba[p+3]=0;continue}
   if(x<left)left=x;if(y<top)top=y;if(x>right)right=x;if(y>bottom)bottom=y;
  }
  if(right<left)return null;
  s.putImageData(data,0,0);
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;
  const c=canvas.getContext('2d'),bw=right-left+1,bh=bottom-top+1,k=Math.min(220/bw,220/bh);
  c.drawImage(src,left,top,bw,bh,(256-bw*k)/2,(256-bh*k)/2,bw*k,bh*k);
  return canvas;
 }
 function get(art){
  if(!art||typeof Image==='undefined'||typeof document==='undefined')return null;
  const id=art.sheet+':'+art.cell;
  if(cutouts.has(id))return cutouts.get(id);
  let im=images.get(art.sheet);
  if(!im){im=new Image();images.set(art.sheet,im);im.onload=()=>window.dispatchEvent(new Event('moonfall-gear-ready'));im.src=art.sheet}
  if(!im.complete||!im.naturalWidth)return null;
  const canvas=clean(im,art);if(canvas)cutouts.set(id,canvas);return canvas;
 }
 function icon(kind,key,isEvolved=false){
  const art=entry(kind,key,isEvolved);if(!art)return window.GameArt.icon(kind,key,isEvolved);
  const canvas=get(art),id=art.sheet+':'+art.cell;
  if(canvas&&!urls.has(id))urls.set(id,canvas.toDataURL('image/png'));
  const url=urls.get(id)||'';
  return `<span class="gear-picture${isEvolved?' evolved':''}" role="img" aria-label="${key.replace(/[^a-z]/g,'')} ${kind}${isEvolved?' evolved':''}" style="${url?`background-image:url('${url}')`:''}"></span>`;
 }
 function draw(c,kind,key,x,y,width,height,isEvolved=false){const canvas=get(entry(kind,key,isEvolved));if(!canvas)return false;c.drawImage(canvas,x,y,width,height);return true}
 return {icon,entry,draw};
})();
