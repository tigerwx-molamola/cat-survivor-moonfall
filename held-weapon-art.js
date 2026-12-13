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
 function drawEquipped(c,x,y,scale,angle,key,evolved,paintCat,swing=0,stride=0,lean=0){
  const facing=Math.cos(angle)<0?-1:1,aim=Math.atan2(Math.sin(angle),Math.abs(Math.cos(angle)));
  const pawX=13*scale,pawY=4.5*scale;
  c.save();c.translate(x,y);c.scale(facing,1);c.rotate(lean);
  c.save();c.translate(pawX+4,pawY+stride);
  c.rotate((tilt[key]??.45)+Math.max(-.38,Math.min(.38,aim*.22))+swing);
  c.scale(scale/1.55,scale/1.55);draw(c,key,evolved);c.restore();
  paintCat();
  c.restore();
 }
 return {draw,drawEquipped,grips,tilt};
})();
