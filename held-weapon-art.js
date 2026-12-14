/* In battle the paw grips the actual item art from the equipment portrait. */
window.HeldWeaponArt=(()=>{
 const long=new Set(['twig','wand','bow','hammer','spear','star','daggers','flail','axe','bubblewand','gearblade']);
 const short=new Set(['cannon','honey','drum','machine','flame','rail','pinecone','sunray']);
 const grips={twig:[.29,.79],wand:[.38,.79],bow:[.51,.55],hammer:[.35,.78],spear:[.29,.83],star:[.44,.80],daggers:[.49,.79],flail:[.24,.54],cannon:[.53,.76],fan:[.55,.83],prism:[.50,.82],honey:[.57,.76],axe:[.26,.83],drum:[.51,.66],machine:[.55,.77],chakram:[.49,.66],flame:[.59,.79],rail:[.63,.77],bubblewand:[.59,.84],pinecone:[.60,.76],gearblade:[.29,.83],sunray:[.64,.77]};
 const evolvedGrips={daggers:[.50,.51],prism:[.28,.82],bubblewand:[.39,.82],sunray:[.62,.72]};
 function draw(c,key,evolved=false){
  const grip=(evolved&&evolvedGrips[key])||grips[key]||[.45,.76],size=long.has(key)?72:short.has(key)?65:61;
  // (0,0) is the fingers, so the handle stays in the paw through a swing.
  return window.GearArt.draw(c,'weapon',key,-grip[0]*size,-grip[1]*size,size,size,evolved);
 }
 const tilt={cannon:.23,honey:.38,drum:.30,machine:.28,flame:.33,rail:.27,pinecone:.38,sunray:.32,fan:.58,prism:.50,chakram:.40,flail:-.55};
 // Put the item behind the actual costume, letting its existing sleeve and
 // forepaw cover the grip. The hinge stays at the paw through a swing.
 function attackPose(key,evolved,progress){
  if(progress<0)return {recoil:0,rotation:0,bob:0,flash:false};
  const pulse=Math.sin(Math.PI*progress);
  if(key==='machine')return {recoil:(evolved?7:5)*pulse,rotation:Math.sin(progress*8*Math.PI)*(evolved?.095:.065)*pulse,bob:Math.sin(progress*6*Math.PI)*1.5*pulse,flash:progress<.85};
  if(key==='spear')return {recoil:-12*pulse,rotation:.03*pulse,bob:-pulse,flash:false};
  if(['cannon','honey','flame','rail','pinecone','sunray'].includes(key))return {recoil:(evolved?8:5)*pulse,rotation:-.15*pulse,bob:0,flash:false};
  if(['bow','wand','prism','bubblewand','star'].includes(key))return {recoil:2*pulse,rotation:.12*pulse,bob:-2*pulse,flash:false};
  if(['chakram','fan','daggers'].includes(key))return {recoil:0,rotation:.35*pulse,bob:-3*pulse,flash:false};
  return {recoil:0,rotation:(key==='hammer'||key==='axe'||key==='gearblade'?-.42:.32)*pulse,bob:3*pulse,flash:false};
 }
 function drawEquipped(c,x,y,scale,angle,key,evolved,paintCat,swing=0,stride=0,lean=0,attackProgress=-1){
  const facing=Math.cos(angle)<0?-1:1,aim=Math.atan2(Math.sin(angle),Math.abs(Math.cos(angle)));
  const pawX=13*scale,pawY=4.5*scale;
  const pose=attackPose(key,evolved,attackProgress);
  c.save();c.translate(x,y);c.scale(facing,1);c.rotate(lean);
  c.save();c.translate(pawX+4-pose.recoil,pawY+stride+pose.bob);
  c.rotate((tilt[key]??.45)+Math.max(-.38,Math.min(.38,aim*.22))+swing+pose.rotation);
  c.scale(scale/1.55,scale/1.55);
  // Both machine gun portraits have their barrels on the source image's left.
  // Mirror the exact item around its grip so the barrels face the auto target.
  if(key==='machine'){c.save();c.scale(-1,1);draw(c,key,evolved);c.restore()}
  else draw(c,key,evolved);
  if(pose.flash&&window.ProjectileArt)window.ProjectileArt.muzzle(c,31,-5,evolved,attackProgress);
  c.restore();
  paintCat();
  c.restore();
 }
 return {draw,drawEquipped,attackPose,grips,tilt};
})();
