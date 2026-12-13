/* The item cards and the cat's hands use the same isolated source artwork. */
window.GearArt=(()=>{
 const first=['twig','wand','bow','hammer','spear','star','daggers','flail','cannon','fan','prism','honey','axe','drum','machine','chakram'];
 const extra={flame:6,rail:7,bubblewand:8,pinecone:9,gearblade:10,sunray:11};
 const armour=['vest','cloak','plate','crown','shell','scarf','robes','helm','bubble','obsidian','aurora','royal','coral','thorn','river','marble'];
 const armourExtra=['sun','lanterncoat','mossplate','novamantle'];
 const evolutionColours={twig:'#68dc9a',wand:'#d9acff',bow:'#fa9fbd',hammer:'#ffc46b',spear:'#8cece4',star:'#ffdf84',daggers:'#bd9aff',flail:'#ffad70',cannon:'#ffb264',fan:'#ff8fc5',prism:'#81d5ff',honey:'#ffd15f',axe:'#8ae0e8',drum:'#a8a5ff',machine:'#83e8c8',chakram:'#c9a6ff',flame:'#ff9679',rail:'#b2b7ff',bubblewand:'#83e8f2',pinecone:'#b3e888',gearblade:'#e6c88e',sunray:'#ffe67a'};
 function entry(kind,key,evo){
  if(evo&&kind==='weapon'){
   const original=entry(kind,key,false);
   return original&&key in evolutionColours?{...original,evolved:key}:null;
  }
  let cell=(kind==='weapon'?first:armour).indexOf(key);
  if(cell>=0)return {sheet:kind==='weapon'?'gear-weapons.webp':'gear-armour.webp',cell,rows:4};
  if(kind==='weapon'&&key in extra)return {sheet:'gear-weapons-extra.webp',cell:extra[key],rows:3};
  cell=armourExtra.indexOf(key);
  return cell>=0?{sheet:'gear-armour-extra.webp',cell,rows:4}:null;
 }
 const images=new Map(),cutouts=new Map(),urls=new Map();
 function finishEvolution(base,key){
  // Upgrade the original item itself. A second painted item would change the
  // silhouette, detach its grip, and make attacks disagree with the inventory.
  const result=document.createElement('canvas');result.width=256;result.height=256;
  const c=result.getContext('2d'),colour=evolutionColours[key];
  c.save();c.shadowColor=colour;c.shadowBlur=8;c.drawImage(base,0,0);c.restore();
  c.drawImage(base,0,0);
  c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.12;c.fillStyle=colour;c.fillRect(0,0,256,256);c.restore();
  return result;
 }
 function clean(im,art){
  const cw=im.naturalWidth/4,ch=im.naturalHeight/art.rows,w=Math.ceil(cw),h=Math.ceil(ch);
  const src=document.createElement('canvas');src.width=w;src.height=h;
  const s=src.getContext('2d',{willReadFrequently:true});s.drawImage(im,(art.cell%4)*cw,Math.floor(art.cell/4)*ch,cw,ch,0,0,w,h);
  const data=s.getImageData(0,0,w,h),rgba=data.data;let left=w,top=h,right=0,bottom=0;
  // Drop the noisy generated halo; retain the exact painted item and its details.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=(y*w+x)*4,a=rgba[p+3];
   if(a<185){rgba[p+3]=0;continue}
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
  const id=art.sheet+':'+art.cell+(art.evolved?':'+art.evolved:'');
  if(cutouts.has(id))return cutouts.get(id);
  if(art.evolved){const base=get({...art,evolved:null});if(!base)return null;const finished=finishEvolution(base,art.evolved);cutouts.set(id,finished);return finished}
  let im=images.get(art.sheet);
  if(!im){im=new Image();images.set(art.sheet,im);im.onload=()=>window.dispatchEvent(new Event('moonfall-gear-ready'));im.src=art.sheet}
  if(!im.complete||!im.naturalWidth)return null;
  const canvas=clean(im,art);if(canvas)cutouts.set(id,canvas);return canvas;
 }
 function icon(kind,key,isEvolved=false){
  const art=entry(kind,key,isEvolved);if(!art)return window.GameArt.icon(kind,key,isEvolved);
  const canvas=get(art),id=art.sheet+':'+art.cell+(art.evolved?':'+art.evolved:'');
  if(canvas&&!urls.has(id))urls.set(id,canvas.toDataURL('image/png'));
  const url=urls.get(id)||'';
  return `<span class="gear-picture${isEvolved?' evolved':''}" role="img" aria-label="${key.replace(/[^a-z]/g,'')} ${kind}${isEvolved?' evolved':''}" style="${url?`background-image:url('${url}')`:''}"></span>`;
 }
 function draw(c,kind,key,x,y,width,height,isEvolved=false){const canvas=get(entry(kind,key,isEvolved));if(!canvas)return false;c.drawImage(canvas,x,y,width,height);return true}
 return {icon,entry,draw};
})();
