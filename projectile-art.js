/* Individual pixel frames are editable in art/projectile-atlas.piskel. */
window.ProjectileArt=(()=>{
 const keys=['twig','wand','bow','hammer','spear','star','daggers','flail','cannon','fan','prism','honey','axe','drum','machine','chakram','flame','rail','bubblewand','pinecone','gearblade','sunray'];
 const extras={enemy:44,quill:45,sentry:46};
 const image=new Image();image.src='projectile-atlas.webp?v=29';
 function paint(c,frame,x,y,size,angle=0){
  if(!image.complete||!image.naturalWidth)return false;
  c.save();c.translate(x,y);c.rotate(angle);
  c.imageSmoothingEnabled=false;
  c.drawImage(image,(frame%8)*32,Math.floor(frame/8)*32,32,32,-size/2,-size/2,size,size);
  c.restore();return true;
 }
 function draw(c,shot,x,y,time,evolved=false){
  const index=keys.indexOf(shot.style),frame=index>=0?index+(evolved?keys.length:0):extras[shot.style];
  if(frame===undefined)return false;
  const angle=shot.style==='chakram'?time*14:Math.atan2(shot.vy,shot.vx);
  const size=({bow:33,spear:35,cannon:34,honey:30,chakram:33,bubblewand:30,machine:25,pinecone:28,enemy:25,star:28,prism:29}[shot.style]||27)*(evolved?1.13:1);
  return paint(c,frame,x,y,size,angle);
 }
 function muzzle(c,x,y,evolved,phase){
  const frame=evolved?50+Math.min(3,Math.floor(phase*4)):47+Math.min(2,Math.floor(phase*3));
  return paint(c,frame,x,y,evolved?24:19,0);
 }
 return {draw,muzzle,keys};
})();
