/* Original Moonfall character atlas, finished as editable frames in Piskel. */
window.SpriteArt=(()=>{
 const groups=[
  ['cat','mouse','slime','fox','crow','shade','beetle','mushroom','frostling','moth','hornet','ghost'],
  ['golem','crab','bee','emberling','automaton','snowhare','spider','owl','lunar','jelly','cactus','otter','gargoyle','bat','sunfox','lanternbug'],
  ['pangolin','raccoon','pumpkin','sentinel','cometling','firefly','snowstoat','redpanda','cogmouse','axolotl','hedgehog','marshmallow','bookling','glowmoth','burrower','wellspirit'],
  ['cloudberry','glassling','railmouse','crownling','dawnkin','dewfox','tidemouse','kitesprite','prismhare','lanterncrab','riftling','starling','telescopeling','cloudray','clockfox','voidling']
 ];
 const bossSpecies=['fox','crow','mushroom','frostling','shade','slime','frostling','golem','moth','hornet','ghost','emberling','crab','bee','emberling','automaton','snowhare','spider','owl','lunar','jelly','cactus','otter','gargoyle','bat','sunfox','lanternbug','pangolin','raccoon','pumpkin','sentinel','cometling','firefly','snowstoat','redpanda','cogmouse','axolotl','hedgehog','marshmallow','bookling','glowmoth','burrower','wellspirit','cloudberry','glassling','railmouse','crownling','dawnkin','dewfox','tidemouse','kitesprite','prismhare','lanterncrab','riftling','starling','telescopeling','cloudray','clockfox','voidling','dawnmoth'];
 const sprites=new Map();groups.forEach((list,g)=>list.forEach((type,i)=>sprites.set(type,{sheet:g,cell:i})));
 sprites.set('dawnmoth',{sheet:4,cell:0});
 const paths=['character-atlas-a.webp','character-atlas-b.webp','character-atlas-c.webp','character-atlas-d.webp','dawnmoth.webp'];
 const costumes=['vest','cloak','plate','crown','shell','scarf','robes','helm','bubble','obsidian','aurora','royal','coral','thorn','river','marble','sun','lanterncoat','mossplate','novamantle'];
 const costumeImage=typeof Image==='undefined'?null:new Image();
 if(costumeImage){costumeImage.onload=()=>window.dispatchEvent(new Event('moonfall-art-ready'));costumeImage.src='armour-costumes.webp?v=21'}
 const isolated=new Map();
 function prepare(sheet,image){
  // Isolate each portrait before rendering it in the bestiary or arena.
  // The first atlas has three rows; the later atlases have four.
  if(sheet===4||typeof document==='undefined')return;
  const rows=sheet===0?3:4,cw=image.naturalWidth/4,ch=image.naturalHeight/rows;
  for(let cell=0;cell<rows*4;cell++){
   const canvas=document.createElement('canvas');canvas.width=Math.ceil(cw);canvas.height=Math.ceil(ch);
   const c=canvas.getContext('2d',{willReadFrequently:true});
   c.drawImage(image,(cell%4)*cw,Math.floor(cell/4)*ch,cw,ch,0,0,canvas.width,canvas.height);
   const bitmap=c.getImageData(0,0,canvas.width,canvas.height),rgba=bitmap.data,w=canvas.width,h=canvas.height,n=w*h;
   const labels=new Uint32Array(n),queue=new Int32Array(n),parts=[];let component=0,best=0,bestSize=0;
   for(let p=0;p<n;p++)if(rgba[p*4+3]>100&&!labels[p]){
    const id=++component;let head=0,tail=0;queue[tail++]=p;labels[p]=id;
    while(head<tail){const q=queue[head++],x=q%w,y=(q/w)|0;
     for(const next of [x>0?q-1:-1,x<w-1?q+1:-1,y>0?q-w:-1,y<h-1?q+w:-1])if(next>=0&&!labels[next]&&rgba[next*4+3]>100){labels[next]=id;queue[tail++]=next}
    }
    let minX=w,minY=h,maxX=0,maxY=0;
    for(let i=0;i<tail;i++){const q=queue[i],x=q%w,y=(q/w)|0;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)}
    parts[id]={size:tail,minX,minY,maxX,maxY};
    if(tail>bestSize){bestSize=tail;best=id}
   }
   // A cape tassel, a tail or a sparkle can be disconnected from the body.
   // Keep substantial pieces close to the main portrait, but discard remnants
   // from neighbouring atlas cells near the outside edges.
   const main=parts[best],keepIds=new Uint8Array(component+1);keepIds[best]=1;
   for(let id=1;id<=component;id++)if(id!==best){const part=parts[id],pad=w*.13;
    const border=part.minX<=1||part.minY<=1||part.maxX>=w-2||part.maxY>=h-2;
    if(!border&&part.size>=Math.max(12,bestSize*.0012)&&part.minX>=main.minX-pad&&part.maxX<=main.maxX+pad&&part.minY>=main.minY-pad&&part.minY<=main.maxY+h*.035&&part.maxY<=main.maxY+pad)keepIds[id]=1;
   }
   for(let p=0;p<n;p++)if(rgba[p*4+3]&&!keepIds[labels[p]]){let keep=false,x=p%w,y=(p/w)|0;
    if(rgba[p*4+3]<=100)for(let dy=-2;dy<=2&&!keep;dy++)for(let dx=-2;dx<=2;dx++){
     const xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h&&keepIds[labels[yy*w+xx]]){keep=true;break}
    }
    if(!keep)rgba[p*4+3]=0;
   }
   if(sheet===0&&cell===0)for(let p=0;p<n;p++){
    const i=p*4,r=rgba[i],g=rgba[i+1],b=rgba[i+2];
    // The starting cat's mint travel scarf is replaced by the equipped
    // neck piece, so it cannot poke out through twenty different costumes.
    if(g>70&&g>r*1.17&&g>b*1.045)rgba[i+3]=0;
   }
   c.putImageData(bitmap,0,0);isolated.set(sheet+':'+cell,canvas);
  }
 }
 const images=typeof Image==='undefined'?[]:paths.map((src,sheet)=>{const im=new Image();im.onload=()=>{prepare(sheet,im);window.dispatchEvent(new Event('moonfall-art-ready'))};im.src=src;return im});
 function resolve(type,stage=0){return sprites.get(type==='boss'?bossSpecies[Math.max(0,stage)%bossSpecies.length]:type)}
 function draw(c,x,y,scale=1,type='cat',phase=0,stage=0,armour='vest'){
  const info=resolve(type,stage),im=info&&images[info.sheet];
  if(!im?.complete||!im.naturalWidth)return false;
  const columns=info.sheet===4?1:4,rows=info.sheet===4?1:info.sheet===0?3:4;
  const cw=im.naturalWidth/columns,ch=im.naturalHeight/rows;
  const size=type==='cat'?75*scale:70*scale,walk=Math.sin(phase*9);
  c.save();c.translate(Math.round(x),Math.round(y));
  c.fillStyle='rgba(31,43,72,.22)';c.beginPath();c.ellipse(0,20*scale,size*.37,size*.075,0,0,Math.PI*2);c.fill();
  c.translate(0,-Math.abs(walk)*1.25*scale);
  c.imageSmoothingEnabled=true;
  if(type==='cat'&&costumeImage?.complete&&costumeImage.naturalWidth){
   const n=Math.max(0,costumes.indexOf(armour)),frame=n*2+(Math.sin(phase*9)>0?1:0);
   c.drawImage(costumeImage,(frame%4)*192,Math.floor(frame/4)*192,192,192,-size/2,-size*.78,size,size);
   c.restore();return true;
  }
  const cutout=isolated.get(info.sheet+':'+info.cell);
  if(cutout)c.drawImage(cutout,-size/2,-size*.78,size,size);
  else c.drawImage(im,(info.cell%columns)*cw,Math.floor(info.cell/columns)*ch,cw,ch,-size/2,-size*.78,size,size);
  if(type==='boss'){
   c.shadowBlur=11*scale;c.shadowColor='#ffe1a4';c.strokeStyle='#ffdf91';c.lineWidth=2.3*scale;
   c.beginPath();c.ellipse(0,-size*.74,size*.27,size*.065,-.08,0,Math.PI*2);c.stroke();c.shadowBlur=0;
   c.fillStyle='#f9d38b';c.beginPath();c.moveTo(-size*.16,-size*.87);c.lineTo(-size*.1,-size*.96);c.lineTo(0,-size*.89);c.lineTo(size*.08,-size*1.01);c.lineTo(size*.16,-size*.87);c.closePath();c.fill();
   c.fillStyle='#e58ca7';c.beginPath();c.arc(0,-size*.91,2.2*scale,0,Math.PI*2);c.fill();
  }
  c.restore();return true;
 }
 return {draw,resolve,groups,bossSpecies,costumes};
})();
