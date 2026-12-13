/* In battle the paw grips the actual item art from the equipment portrait. */
window.HeldWeaponArt=(()=>{
 const long=new Set(['twig','wand','bow','hammer','spear','star','daggers','flail','axe','bubblewand','gearblade']);
 const short=new Set(['cannon','honey','drum','machine','flame','rail','pinecone','sunray']);
 const grips={twig:[.34,.78],wand:[.38,.79],bow:[.39,.73],hammer:[.33,.77],spear:[.31,.81],star:[.43,.77],daggers:[.43,.77],flail:[.34,.76],cannon:[.56,.71],fan:[.35,.74],prism:[.42,.76],honey:[.57,.71],axe:[.33,.79],drum:[.54,.75],machine:[.57,.72],chakram:[.48,.72],flame:[.59,.77],rail:[.65,.75],bubblewand:[.58,.82],pinecone:[.61,.75],gearblade:[.30,.82],sunray:[.66,.76]};
 function draw(c,key,evolved=false){
  const grip=grips[key]||[.45,.76],size=long.has(key)?72:short.has(key)?65:61;
  // (0,0) is the fingers, so the handle stays in the paw through a swing.
  return window.GearArt.draw(c,'weapon',key,-grip[0]*size,-grip[1]*size,size,size,evolved);
 }
 const tilt={cannon:.23,honey:.38,drum:.30,machine:.28,flame:.33,rail:.27,pinecone:.38,sunray:.32,fan:.58,prism:.50,chakram:.40};
 // Mirror the entire dressed cat and its held item together. The real costume
 // forepaw is painted again over the handle; no extra paw shape is added.
 function drawEquipped(c,x,y,scale,angle,key,evolved,paintCat,swing=0,stride=0,lean=0){
  const facing=Math.cos(angle)<0?-1:1,aim=Math.atan2(Math.sin(angle),Math.abs(Math.cos(angle)));
  const pawX=25*scale,pawY=4.5*scale;
  c.save();c.translate(x,y);c.scale(facing,1);c.rotate(lean);
  paintCat();
  c.save();c.translate(pawX+4,pawY+stride);
  c.rotate((tilt[key]??.45)+Math.max(-.38,Math.min(.38,aim*.22))+swing);
  c.scale(scale/1.55,scale/1.55);draw(c,key,evolved);c.restore();
  c.save();c.beginPath();c.ellipse(pawX,pawY,6.5*scale,4.5*scale,0,0,Math.PI*2);c.clip();paintCat();c.restore();
  c.restore();
 }
 return {draw,drawEquipped,grips,tilt};
})();
