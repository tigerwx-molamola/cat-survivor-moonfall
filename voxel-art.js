/* Shaded cuboid character designs. Canvas keeps the pixel silhouettes crisp at any screen size. */
window.VoxelArt=(()=>{
 const palettes={cat:['#d9c6ee','#fff6fc'],mouse:['#8d9cba','#d4dcf0'],slime:['#51c996','#a9f4cc'],fox:['#e77e57','#ffd18a'],crow:['#4e6581','#9db6d5'],shade:['#5f4b92','#b6a6e7'],beetle:['#397cb5','#8bdded'],mushroom:['#cf566d','#ffe6cf'],frostling:['#66c9e0','#d2f8ff'],moth:['#a884ce','#efd3ff'],hornet:['#e6b552','#fff19a'],ghost:['#b7c9e8','#f1f7ff'],golem:['#72849b','#bdccdc'],crab:['#e96f65','#ffc4a2'],bee:['#e4ae49','#ffe89c'],emberling:['#ef7655','#ffd585'],automaton:['#ab997e','#e2d2aa'],snowhare:['#a8d5e5','#f5faff'],spider:['#7560a1','#c1a9e5'],owl:['#a77c66','#e7c5a0'],lunar:['#7586c5','#dce5ff'],jelly:['#7fc1df','#d6f6ff'],cactus:['#67b486','#b4ed9f'],otter:['#a9866c','#f6d9ab'],gargoyle:['#8796a7','#c4d2df'],bat:['#7867a9','#c5b4ef'],sunfox:['#e6a164','#ffe4a2'],lanternbug:['#e4bb69','#fff2b9'],pangolin:['#a58e75','#e1c7a0'],raccoon:['#8c929d','#d2d7dd'],pumpkin:['#db8752','#ffe0a1'],sentinel:['#7997b2','#d6e9f2'],cometling:['#ac86c9','#f3dcff'],firefly:['#b7cd79','#f7f5b1'],snowstoat:['#c6dce5','#fff'],redpanda:['#cf8168','#ffcca2'],cogmouse:['#a89b87','#e8d4b8'],axolotl:['#e6a7ba','#ffe1e7'],hedgehog:['#a98a7e','#e6c6a6'],marshmallow:['#e5cadc','#fff0f2'],bookling:['#7d99c0','#dce6fa'],glowmoth:['#d7aa85','#ffe8b7'],burrower:['#8b88a5','#e4d3dd'],wellspirit:['#73bfd3','#d5f8ff'],cloudberry:['#b29ac8','#fff0e9'],glassling:['#94a9c7','#e8f7ff'],railmouse:['#a88979','#f4d2ae'],crownling:['#b8a17b','#ffe6af'],dawnkin:['#efad7c','#fff2bf'],dewfox:['#dca77b','#fff1ca'],tidemouse:['#7cb4bf','#e5fff5'],kitesprite:['#9eb5db','#f5f0d2'],prismhare:['#b69ad9','#f1e5ff'],lanterncrab:['#db8d80','#ffe3bc'],riftling:['#9a80bb','#e8ddf6'],starling:['#769bc5','#e5eaff'],telescopeling:['#b3a0a9','#fff1d8'],cloudray:['#91c7cf','#ecfaff'],clockfox:['#c89689','#ffdfb3'],voidling:['#6e648e','#dbcfef'],dawnmoth:['#f3b39b','#fff1d3']};
 const ink='#26304c';
 function poly(c,pts,color){c.fillStyle=color;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();c.fill()}
 function box(c,x,y,w,h,front,top,side,d=5){poly(c,[[x,y],[x+d,y-d],[x+w+d,y-d],[x+w,y]],top);poly(c,[[x+w,y],[x+w+d,y-d],[x+w+d,y+h-d],[x+w,y+h]],side);c.fillStyle=front;c.fillRect(x,y,w,h);c.strokeStyle='#27344a99';c.lineWidth=.8;c.strokeRect(x+.4,y+.4,w-.8,h-.8);c.fillStyle='#ffffff35';c.fillRect(x+1,y+1,Math.max(1,w-2),1)}
 function eye(c,x,y,large=false){box(c,x,y,large?5:3,large?6:4,ink,'#475674','#14192d',1);c.fillStyle='#fff';c.fillRect(x+1,y+1,1,2)}
 // Moonfall's guardian has a separate, original rig; equipped armour changes its trim.
 function drawMooncat(c,x,y,scale,phase,armour){
  const step=Math.sin(phase),bob=Math.abs(step)*1.3;
  const trim={vest:'#6fc6bd',cloak:'#73bb9a',plate:'#c9d5e7',crown:'#edca78',shell:'#6aa99f',scarf:'#f3a1b7',robes:'#ac94d5',helm:'#a9bdd0',bubble:'#91ddec',obsidian:'#68617f',aurora:'#9cdaee',royal:'#f0c978',coral:'#f8a8a1',thorn:'#84bd9b',river:'#83d4dc',marble:'#d3dce8',sun:'#f6d486',lanterncoat:'#f3d08c',mossplate:'#93c394',novamantle:'#caa9ef'}[armour]||'#6fc6bd';
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);
  c.fillStyle='#121c3477';c.beginPath();c.ellipse(3,21,22,6,0,0,Math.PI*2);c.fill();
  c.translate(0,-bob);
  // A three-piece curled tail, deep blue travel pack, and independently stepping boots.
  box(c,16,5,16,8,'#8573ad','#c4b4dd','#5a517e',4);
  box(c,27,-2,10,13,'#8573ad','#c4b4dd','#5a517e',3);
  box(c,23,-9,13,7,'#b9a9d8','#eee2f8','#655d8a',3);
  box(c,-22,-4,11,23,'#456d91','#8db7ce','#2e476c',4);
  box(c,-20,2,7,11,'#c1eee0','#fff5da','#5dabb0',2);
  box(c,-13,14+step*2,10,9,'#a999cb','#efe6f7','#665b8b',3);
  box(c,4,14-step*2,10,9,'#a999cb','#efe6f7','#665b8b',3);
  box(c,-15,1,30,17,'#617a9b','#9cb7cd','#3a506e',5);
  box(c,-8,5,16,12,trim,'#e4f5ea','#367a82',3);
  box(c,-3,8,6,6,'#f6dc9b','#fff8d7','#b38a71',2);
  // Angular inset ears and a square fur frame are intentionally unlike the borrowed portrait.
  poly(c,[[-17,-11],[-19,-39],[-2,-26],[-1,-8]],'#8d7db1');
  poly(c,[[1,-8],[3,-26],[20,-39],[18,-11]],'#8d7db1');
  poly(c,[[-15,-19],[-16,-34],[-5,-25]],'#77d3c7');
  poly(c,[[6,-25],[17,-34],[15,-19]],'#77d3c7');
  box(c,-18,-25,36,32,'#e8d9f5','#fff7fe','#9d89be',7);
  box(c,-13,-3,25,8,'#fff2fb','#fff','#d0b7df',3);
  // Crescent forehead, wide square eyes, nose and whiskers stay readable at 1x.
  box(c,-5,-25,10,10,'#7bd0c5','#e2fff1','#4c9caa',2);
  c.fillStyle='#fff0a8';c.beginPath();c.arc(-1,-20,4,Math.PI*.23,Math.PI*1.8);c.arc(1,-21,3,Math.PI*1.55,Math.PI*.15,true);c.fill();
  box(c,-11,-14,6,8,'#26364f','#566683','#151e37',1);box(c,6,-14,6,8,'#26364f','#566683','#151e37',1);
  c.fillStyle='#fff';c.fillRect(-10,-13,2,2);c.fillRect(7,-13,2,2);
  box(c,-1,-5,4,3,'#b978a1','#ffe9f3','#7f5b8a',1);
  c.fillStyle='#eeaebd';c.fillRect(-13,-3,3,2);c.fillRect(12,-3,3,2);
  c.strokeStyle='#806f9e';c.lineWidth=1;c.beginPath();c.moveTo(-15,0);c.lineTo(-21,-1);c.moveTo(-15,2);c.lineTo(-21,4);c.moveTo(15,0);c.lineTo(21,-1);c.moveTo(15,2);c.lineTo(21,4);c.stroke();
  // The scarf floats slightly as the cat walks. Armour remains visible beneath it.
  box(c,-17,3,34,6,'#62bcb1','#b3f1da','#337b89',3);
  box(c,10,7+step*.7,7,10,'#4ca7a6','#a9ebdd','#317386',2);
  box(c,-22,4-step,8,9,'#ddd0ed','#fff7ff','#9e8cb9',3);
  box(c,15,4+step,8,9,'#ddd0ed','#fff7ff','#9e8cb9',3);
  c.restore();
 }
 function drawNewVisitor(c,type,p,phase){
  const flutter=Math.sin(phase*8)*3;
  if(type==='dewfox'||type==='clockfox'){
   poly(c,[[-18,-12],[-22,-32],[-5,-19]],p[0]);poly(c,[[6,-19],[22,-32],[18,-12]],p[0]);
   poly(c,[[-16,-20],[-19,-28],[-10,-20]],'#f4c6ba');poly(c,[[11,-20],[19,-28],[16,-20]],'#f4c6ba');
   box(c,15,5,15,8,p[0],p[1],'#786778',4);
   box(c,-9,5,18,5,'#fff1d9','#fff9ec',p[0],2);
   if(type==='clockfox')box(c,-8,-30,16,10,'#f3ce90','#fff7d1','#966c74',3);
  }
  if(type==='tidemouse'){for(let side of [-1,1])box(c,side<0?-25:13,-27,12,13,p[0],'#ffd7df','#56879a',4);box(c,-8,4,16,5,'#78d4c8','#e8fff0','#4b9da3',2)}
  if(type==='kitesprite'||type==='starling'||type==='dawnmoth'){
   for(let side of [-1,1]){let xx=side<0?-34:17;poly(c,[[xx,-17],[xx+17,-28+flutter*side],[xx+16,5]],type==='dawnmoth'?'#fbd5b6':p[0]);box(c,xx,-9,12,13,p[1],'#fff9e9',p[0],3)}
   box(c,-8,-28,16,7,type==='dawnmoth'?'#f9ca99':'#f0d393','#fff8d7',p[0],3);
  }
  if(type==='prismhare'){for(let side of [-1,1]){let xx=side<0?-14:7;box(c,xx,-43,8,26,p[0],'#f7dfff','#736995',3);box(c,xx+2,-39,3,16,'#ffe1e9','#fff','#a178ad',1)}box(c,-6,4,12,6,'#e7d5fb','#fff5ff','#816c9c',2)}
  if(type==='lanterncrab'){for(let side of [-1,1]){let xx=side<0?-30:17;box(c,xx,3,13,7,p[0],p[1],'#9d6572',3);box(c,xx+(side<0?-2:7),-9,8,12,p[0],p[1],'#9d6572',3)}box(c,-7,-27,14,7,'#ffe6a1','#fff8ce','#b47764',2)}
  if(type==='riftling'||type==='voidling'){for(let side of [-1,1]){let xx=side<0?-19:10;poly(c,[[xx,-21],[xx+4,-40],[xx+11,-21]],type==='voidling'?'#9d82b8':'#c1a5e0')}box(c,-8,-27,16,7,'#b9a0d5','#eee3ff','#776393',3);box(c,-5,5,10,4,'#e3bbeb','#fff0fa','#77598e',1)}
  if(type==='telescopeling'){box(c,-18,-29,36,8,'#917f97','#e3d6dd','#675a79',4);box(c,10,-19,12,13,'#d3b785','#fff1c5','#806f83',3);box(c,14,-17,5,6,'#8bd9df','#fff','#6598a1',2)}
  if(type==='cloudray'){for(let side of [-1,1])poly(c,[[side*16,-7],[side*42,-23+flutter],[side*32,12]],'#b4e5e6');box(c,-10,6,20,6,'#f3f9eb','#fff','#79aeb5',2)}
 }
 function draw(c,x,y,scale=1,type='cat',phase=0,stage=0,armour='vest'){
  if(type==='cat')return drawMooncat(c,x,y,scale,phase,armour);
  let boss=type==='boss',p=palettes[boss?(['fox','crow','mushroom','frostling','shade','slime','frostling','golem','moth','hornet','ghost','emberling','crab','bee','emberling','automaton','snowhare','spider','owl','lunar','jelly','cactus','otter','gargoyle','bat','sunfox','lanternbug','pangolin','raccoon','pumpkin','sentinel','cometling','firefly','snowstoat','redpanda','cogmouse','axolotl','hedgehog','marshmallow','bookling','glowmoth','burrower','wellspirit','cloudberry','glassling','railmouse','crownling','dawnkin','dewfox','tidemouse','kitesprite','prismhare','lanterncrab','riftling','starling','telescopeling','cloudray','clockfox','voidling','dawnmoth'][stage%60]):type]||palettes.cat;
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);if(phase)c.translate(0,Math.round(Math.sin(phase*7)*1.2));
  c.fillStyle='#12162b66';c.beginPath();c.ellipse(3,20,20,6,0,0,7);c.fill();
  // Each species has a different outline, but shares a consistent cube depth and warm face.
  if(['crow','moth','hornet','bee','owl','bat'].includes(type)){let wing=3*Math.sin(phase*8);box(c,-28,-8+wing,18,12,type==='moth'?'#cfb3ef':p[0],p[1],'#554c7b',3);box(c,12,-8-wing,18,12,type==='bee'?'#bcecf0':p[0],p[1],'#554c7b',3)}
  if(type==='glowmoth'){for(let side of [-1,1])box(c,side<0?-31:13,-17,19,24,'#f9d7a0','#fff5d5','#a989a8',5)}
  if(type==='spider'||type==='beetle'){for(let side of [-1,1])for(let i=0;i<3;i++){let yy=-4+i*7;box(c,side>0?13:-27,yy,14,3,p[0],p[1],ink,2)}}
  if(type==='lanternbug'){for(let side of [-1,1])box(c,side<0?-30:13,-13,17,16,'#d9e9bc','#fff8d1','#8c9672',4)}
  if(type==='pangolin'){for(let j=0;j<4;j++)box(c,-19+j*9,-25+j*3,11,15,'#987760','#e2be89','#654f56',4)}
  if(type==='raccoon'){box(c,13,2,18,8,'#778393','#c5d0d6','#4d596c',4);box(c,21,3,5,6,'#f4e8d6','#fff','#8a8994',2)}
  if(type==='pumpkin'){box(c,-22,-19,44,29,p[0],p[1],'#9c5f52',8);box(c,-4,-29,8,12,'#72a267','#b9da9b','#497866',3)}
  if(type==='cometling'){for(let j=-1;j<=1;j++)poly(c,[[j*14-7,-8],[j*14,-36-(j===0?9:0)],[j*14+7,-11]],j===0?'#ffe19a':'#cbb6f7')}
  if(type==='crab'){for(let side of [-1,1]){box(c,side>0?13:-27,0,14,6,p[0],p[1],'#8b4553',3);box(c,side>0?25:-31,-9,9,10,p[0],p[1],'#8b4553',3)}}
  if(type==='jelly'){box(c,-18,-12,36,25,p[0],p[1],'#527da6',7);for(let j=-1;j<=1;j++)box(c,j*11-3,10,6,11,p[0],p[1],'#527da6',2);eye(c,-8,-3);eye(c,6,-3);c.restore();return}
  if(type==='slime'){box(c,-16,-9,32,27,p[0],p[1],'#2f9777',7);eye(c,-7,-1);eye(c,7,-1);box(c,-2,8,5,2,'#e77784','#ffb0af','#9d5967',1);c.restore();return}
  if(type==='ghost')c.globalAlpha=.83;
  let body=type==='golem'||type==='automaton'?18:13;
  box(c,-body,1,body*2,18,p[0],p[1],ink,6);
  let stride=Math.sin(phase*(6+type.length%3))*(boss?2:1.8);box(c,-body+1,17+stride,8,6,p[0],p[1],ink,3);box(c,body-9,17-stride,8,6,p[0],p[1],ink,3);
  if(type==='cactus'){for(let side of [-1,1]){box(c,side<0?-27:17,-15,10,20,p[0],p[1],'#397d65',3);box(c,side<0?-20:11,-6,10,8,p[0],p[1],'#397d65',3)}}
  if(type==='otter'){box(c,-28,8,17,8,'#896b5a','#d1a985','#675466',4);box(c,-20,-23,9,9,p[0],p[1],'#675466',3);box(c,12,-23,9,9,p[0],p[1],'#675466',3)}
  if(type==='sentinel'){box(c,-19,-28,38,11,'#607d9e','#b8d7df','#3c5578',5);box(c,-10,-32,20,7,'#a6d8e8','#fff','#6c8eaf',3)}
  if(type==='gargoyle'){poly(c,[[-19,-11],[-30,-29],[-10,-20]],p[0]);poly(c,[[19,-11],[30,-29],[10,-20]],p[0]);box(c,-17,-30,10,13,p[0],p[1],'#647083',3);box(c,9,-30,10,13,p[0],p[1],'#647083',3)}
  if(type==='sunfox'){poly(c,[[-16,-10],[-26,-34],[-2,-20]],p[0]);poly(c,[[16,-10],[27,-34],[2,-20]],p[0]);box(c,-23,5,10,9,'#ffe0a5','#fff1c1','#b67654',4)}
  if(type==='bat'){box(c,-12,-31,8,14,p[0],p[1],'#4f487a',3);box(c,6,-31,8,14,p[0],p[1],'#4f487a',3)}
  if(type==='burrower'||type==='railmouse'){for(let side of [-1,1])box(c,side<0?-23:12,-27,11,14,p[0],'#f4c4cb','#75677a',4)}
  if(type==='mouse'){box(c,-22,-22,13,13,p[0],'#f4c6d4','#61708b',4);box(c,11,-22,13,13,p[0],'#f4c6d4','#61708b',4)}
  else if(type==='snowhare'){box(c,-13,-35,8,25,p[0],p[1],'#799bb6',4);box(c,7,-35,8,25,p[0],p[1],'#799bb6',4);c.fillStyle='#f3b5d2';c.fillRect(-10,-30,3,15);c.fillRect(10,-30,3,15)}
  else if(!['golem','automaton','mushroom','frostling','beetle','crab','bee','spider','owl','lunar','emberling','ghost','jelly','cactus','otter','gargoyle','bat','sunfox','lanternbug','pangolin','raccoon','pumpkin','sentinel','cometling','firefly','snowstoat','redpanda','cogmouse','axolotl','hedgehog','marshmallow','bookling','glowmoth','burrower','wellspirit','cloudberry','glassling','railmouse','crownling','dawnkin','dewfox','tidemouse','kitesprite','prismhare','lanterncrab','riftling','starling','telescopeling','cloudray','clockfox','voidling','dawnmoth'].includes(type)){poly(c,[[-15,-8],[-15,-28],[-4,-15]],p[0]);poly(c,[[6,-16],[16,-29],[16,-7]],p[0]);poly(c,[[-13,-18],[-12,-24],[-6,-16]],'#f9a5a0');poly(c,[[9,-16],[14,-24],[14,-13]],'#f9a5a0')}
  if(type==='mushroom'){box(c,-6,-15,12,18,'#f3dfc5','#fff5df','#c2ab99',4);box(c,-24,-25,48,15,p[0],p[1],'#8d3f64',7);box(c,-12,-28,5,4,'#fff4dc','#fff','#decab8',1);box(c,9,-29,6,4,'#fff4dc','#fff','#decab8',1)}
  else if(type==='frostling'){poly(c,[[-18,3],[0,-35],[18,3],[11,17],[-11,17]],p[0]);poly(c,[[0,-35],[18,3],[11,17],[0,12]],p[1])}
  else if(type==='beetle'){box(c,-17,-20,34,29,p[0],p[1],'#28557d',7);c.fillStyle='#d5f8ff';c.fillRect(-1,-18,3,24)}
  else if(type==='cactus'){box(c,-15,-23,30,34,p[0],p[1],'#397d65',6);for(let j=-1;j<=1;j++)box(c,j*9-2,-25,4,5,'#f6cb88','#fff1c6','#ad8866',2)}
  else if(type==='sentinel'){box(c,-19,-28,38,11,'#607d9e','#b8d7df','#3c5578',5);box(c,-10,-32,20,7,'#a6d8e8','#fff','#6c8eaf',3)}
  if(type==='gargoyle'){box(c,-20,-20,40,32,p[0],p[1],'#5d6b80',8);box(c,-6,6,12,5,'#617081','#aebec9','#445268',2)}
  else if(type==='pangolin'){box(c,-19,-19,38,29,p[0],p[1],'#6f5f62',7);box(c,-9,6,18,6,'#d9bd97','#fff0c3','#8d796c',3)}
  else if(type==='raccoon'){box(c,-17,-18,34,31,p[0],p[1],'#667384',6);box(c,-13,-11,11,8,'#465269','#aebdc8','#30384c',2);box(c,4,-11,11,8,'#465269','#aebdc8','#30384c',2)}
  else if(type==='pumpkin'){box(c,-19,-20,38,29,p[0],p[1],'#a75f4e',7);for(let j=-1;j<=1;j++)box(c,j*10-1,-17,3,26,'#f4b568','#ffe0a1','#ba7650',1)}
  else if(type==='sentinel'){box(c,-20,-23,40,34,p[0],p[1],'#48647d',8);box(c,-11,1,22,7,'#aad9eb','#efffff','#6684a2',3)}
  else if(type==='cometling'){box(c,-17,-20,34,31,p[0],p[1],'#6a598d',7);box(c,-8,-25,16,7,'#ffe4aa','#fff7d2','#bd8f7e',3)}
  else if(type==='lanternbug'){box(c,-17,-18,34,29,p[0],p[1],'#997e5c',6);box(c,-11,5,22,7,'#ffe49b','#fff6c9','#b58c6a',3)}
  else if(type==='golem'){box(c,-21,-19,42,31,p[0],p[1],'#46556c',8);box(c,-10,-2,20,4,'#627990','#91a7bb','#40546b',2)}
  else if(type==='automaton'){box(c,-17,-19,34,30,p[0],p[1],'#706b69',7);box(c,-9,-26,18,7,'#6a7686','#c4d9dd','#414658',3);box(c,12,2,8,8,'#f2c971','#ffefad','#a88649',3)}
  else if(type==='emberling'){for(let i=-1;i<=1;i++)poly(c,[[i*10-5,-16],[i*10,-35-(i===0?8:0)],[i*10+7,-13]],i===0?'#ffe394':'#f39861');box(c,-15,-18,30,29,p[0],p[1],'#b45257',6)}
  else if(type==='owl'){box(c,-17,-22,34,31,p[0],p[1],'#725969',7);poly(c,[[-17,-15],[-17,-31],[-5,-23]],p[0]);poly(c,[[5,-23],[18,-31],[18,-15]],p[0]);box(c,-11,-12,10,12,'#f2dcac','#fff2cd','#b9a07a',2);box(c,2,-12,10,12,'#f2dcac','#fff2cd','#b9a07a',2)}
  else if(type==='firefly'){for(let side of [-1,1])box(c,side<0?-28:15,-13,14,18,'#d9e5ac','#fffbd4','#8aab78',4);box(c,-15,-19,30,30,p[0],p[1],'#6e916c',6);box(c,-10,6,20,7,'#fff2ab','#fffce2','#b7ae68',3)}
  else if(type==='snowstoat'){box(c,-18,-20,36,31,p[0],p[1],'#869eae',7);box(c,-14,-34,8,16,p[0],'#f5b3c3','#869eae',3);box(c,7,-34,8,16,p[0],'#f5b3c3','#869eae',3);box(c,16,4,15,7,'#b6ced9','#fff','#7d9cae',3)}
  else if(type==='redpanda'){box(c,13,4,20,9,'#bd745d','#e7b297','#86525a',4);box(c,22,4,4,9,'#f5d3af','#fff1d3','#aa816f',2);box(c,-18,-20,36,31,p[0],p[1],'#865a5b',7);box(c,-13,2,26,7,'#ffe1b5','#fff2d7','#a86862',3)}
  else if(type==='cogmouse'){box(c,-22,-28,12,13,p[0],'#e8d4b8','#776c70',3);box(c,10,-28,12,13,p[0],'#e8d4b8','#776c70',3);box(c,-18,-19,36,30,p[0],p[1],'#655b69',7);box(c,-7,3,14,8,'#d5b875','#ffedaa','#897968',3)}
  else if(type==='axolotl'){for(let side of [-1,1]){box(c,side<0?-27:18,-18,10,5,'#e78caa','#ffe1e7','#a8678a',2);box(c,side<0?-25:16,-8,10,5,'#e78caa','#ffe1e7','#a8678a',2)}box(c,-18,-18,36,29,p[0],p[1],'#b97599',7);box(c,-10,7,20,5,'#ffe2e8','#fff6f6','#c2859d',2)}
  else if(type==='hedgehog'){for(let j=-2;j<=2;j++)poly(c,[[j*9-6,-17],[j*9,-38-(j%2?3:0)],[j*9+7,-16]],'#806874');box(c,-18,-16,36,29,p[0],p[1],'#795f6c',7);box(c,-8,4,16,9,'#ead0ad','#fff0ce','#a78a7e',3)}
  else if(type==='marshmallow'){box(c,-18,-22,36,35,p[0],p[1],'#c0a6bd',8);box(c,-12,5,6,5,'#f4a6b7','#ffe1e7','#b987a3',2);box(c,8,5,6,5,'#f4a6b7','#ffe1e7','#b987a3',2);box(c,-9,-26,18,5,'#fff1e7','#fff','#cdbbc7',2)}
  else if(type==='glowmoth'){box(c,-17,-18,34,29,p[0],p[1],'#98769f',7);box(c,-9,-25,18,7,'#fff0aa','#fffbd8','#ae8f86',3)}
  else if(type==='burrower'){box(c,-19,-19,38,31,p[0],p[1],'#635f78',7);box(c,-9,3,18,8,'#efc8bd','#fff0e5','#a17f8e',3)}
  else if(type==='wellspirit'){box(c,-17,-22,34,34,p[0],p[1],'#538da8',7);for(let j=-1;j<=1;j++)box(c,j*13-3,10,6,10,'#86d7e8','#d5f8ff','#578da8',2);box(c,-9,-28,18,8,'#d9f4f4','#fff','#719eb5',3)}
  else if(type==='cloudberry'){box(c,-17,-18,34,30,p[0],p[1],'#806885',8);for(let j=-1;j<=1;j++)box(c,j*12-6,-27,12,11,j===0?'#f5b9cc':'#e8cbdc','#fff3ec','#aa839f',4)}
  else if(type==='glassling'){box(c,-17,-20,34,31,p[0],p[1],'#657caa',7);for(let j=-1;j<=1;j++)poly(c,[[j*13-7,-20],[j*13,-38-(j===0?7:0)],[j*13+7,-20]],j===0?'#d6faff':'#b7d1ff')}
  else if(type==='railmouse'){box(c,-17,-18,34,31,p[0],p[1],'#75647b',7);box(c,-20,-28,40,8,'#4b566e','#c7b694','#33425a',4);box(c,-6,-31,12,5,'#ffd77d','#fff1b0','#9e745c',2)}
  else if(type==='crownling'){box(c,-19,-20,38,32,p[0],p[1],'#7e6280',8);for(let j=-1;j<=1;j++)box(c,j*12-5,-33,10,13,'#f2cc7c','#fff2af','#a38168',3)}
  else if(type==='dawnkin'){box(c,-18,-19,36,31,p[0],p[1],'#ad7184',7);poly(c,[[-12,-20],[-4,-38],[0,-20]],'#ffdc8e');poly(c,[[1,-20],[7,-43],[15,-20]],'#fff1b1')}
  else if(type==='bookling'){box(c,-22,-23,20,34,'#f3e7cd','#fffdf0','#8f97ba',5);box(c,2,-23,20,34,'#f3e7cd','#fffdf0','#8f97ba',5);box(c,-3,-27,6,39,p[0],p[1],'#536987',2);box(c,12,-27,4,12,'#e8b777','#ffe5a3','#af847a',1)}
  else {box(c,-17,-18,34,31,p[0],p[1],type==='fox'?'#9d514f':'#65728c',7)}
  // Every new visitor uses the same bevelled cuboid face and walking rig as the guardian.
  if(!['slime','jelly','bookling','mushroom','frostling','beetle'].includes(type)){
   box(c,-13,-11,26,14,p[1],'#fff9e9',p[0],3);
   c.fillStyle='#efb7c3';c.fillRect(-12,-1,3,2);c.fillRect(10,-1,3,2);
  }
  drawNewVisitor(c,type,p,phase);
  if(type==='sunfox')box(c,-11,9,22,6,'#fff1d1','#fff6e3','#c9916c',3);
  if(type==='shade'||type==='lunar'){box(c,-18,-22,36,8,type==='lunar'?'#465d9c':'#44366d',p[1],'#292c51',5)}
  if(type==='crow'){poly(c,[[8,-4],[24,1],[8,5]],'#e9b776')}
  if(type==='hornet'||type==='bee'){c.fillStyle=ink;c.fillRect(-11,5,22,4);c.fillRect(-10,13,20,3)}
  if(type==='fox'){poly(c,[[-11,3],[0,12],[11,3]],'#fff2dd')}
  if(type==='spider'){box(c,-8,-28,5,9,p[0],p[1],ink,2);box(c,6,-28,5,9,p[0],p[1],ink,2)}
  if(type==='lanternbug'){for(let side of [-1,1])box(c,side<0?-30:13,-13,17,16,'#d9e9bc','#fff8d1','#8c9672',4)}
  if(type==='pangolin'){for(let j=0;j<4;j++)box(c,-19+j*9,-25+j*3,11,15,'#987760','#e2be89','#654f56',4)}
  if(type==='raccoon'){box(c,13,2,18,8,'#778393','#c5d0d6','#4d596c',4);box(c,21,3,5,6,'#f4e8d6','#fff','#8a8994',2)}
  if(type==='pumpkin'){box(c,-22,-19,44,29,p[0],p[1],'#9c5f52',8);box(c,-4,-29,8,12,'#72a267','#b9da9b','#497866',3)}
  if(type==='cometling'){for(let j=-1;j<=1;j++)poly(c,[[j*14-7,-8],[j*14,-36-(j===0?9:0)],[j*14+7,-11]],j===0?'#ffe19a':'#cbb6f7')}
  if(type==='crab'){box(c,-7,-25,4,9,p[0],p[1],'#9d4d5e',2);box(c,6,-25,4,9,p[0],p[1],'#9d4d5e',2)}
  if(type==='moth'){box(c,-3,-27,6,7,'#ffe398','#fff5c1','#ac8c54',2)}
  if(type==='lunar'){box(c,-11,-29,22,7,'#bed4f1','#fff','#7480b9',4)}
  if(type==='cat'){box(c,-15,-3,30,15,'#ffe6b1','#fff3c9','#c88d67',4);box(c,-6,-21,5,6,'#e8a75f','#ffd28a','#b37352',2);box(c,4,-21,5,6,'#e8a75f','#ffd28a','#b37352',2)}
  if(type==='owl'){eye(c,-8,-7,true);eye(c,5,-7,true);poly(c,[[-2,3],[4,3],[1,9]],'#e9a65b')}
  else {eye(c,type==='cat'?-10:-9,-8,type==='cat');eye(c,type==='cat'?5:5,-8,type==='cat');box(c,-1,2,4,3,type==='automaton'?'#ffdf85':'#e9909a','#fff0b1','#a54d6d',1)}
  if(type==='cat'||boss){c.fillStyle='#f6e9d4';c.fillRect(-15,5,6,2);c.fillRect(10,5,6,2);if(type==='cat'){c.fillStyle='#ed8e91';c.fillRect(-10,5,3,2);c.fillRect(8,5,3,2);c.fillStyle='#fff8e8';c.fillRect(-2,6,5,3);c.fillStyle='#bf6473';c.fillRect(0,7,2,2)}if(boss){box(c,-15,-29,30,7,'#f9cb75','#fff1aa','#b7804e',4);box(c,-10,-39,6,13,'#e9af68','#fff0ab','#ad764f',3);box(c,5,-39,6,13,'#e9af68','#fff0ab','#ad764f',3);box(c,-3,-34,6,5,'#eb6d8b','#ffb3bd','#a74665',2);
    // Five silhouettes rotate across bosses: antlers, crystal crest, wings, flame, and halo.
    if(stage%5===0){for(let side of [-1,1]){box(c,side<0?-29:21,-26,8,22,'#b99270','#edc58d','#786784',3);box(c,side<0?-36:29,-35,8,13,'#b99270','#edc58d','#786784',3)}}
    else if(stage%5===1){for(let j=-1;j<=1;j++)poly(c,[[j*12-5,-34],[j*12,-53-(j===0?7:0)],[j*12+7,-34]],j===0?'#baf4ff':'#d4b8ff')}
    else if(stage%5===2){box(c,-37,-14,20,17,'#d6a9cf','#f7d2ee','#8c658e',5);box(c,18,-14,20,17,'#d6a9cf','#f7d2ee','#8c658e',5)}
    else if(stage%5===3){for(let j=-1;j<=1;j++)poly(c,[[j*12-7,-31],[j*12,-54],[j*12+8,-30]],'#ff9e69')}
    else{c.strokeStyle='#ffe398';c.lineWidth=5;c.beginPath();c.ellipse(0,-41,29,7,0,0,7);c.stroke()}
    if(stage===26){box(c,-33,-17,12,24,'#e4bb69','#fff1b9','#896d63',4);box(c,21,-17,12,24,'#e4bb69','#fff1b9','#896d63',4)}
    if(stage===27){for(let j=0;j<3;j++)box(c,-18+j*13,-27+j*5,14,12,'#9d7f63','#e1c7a0','#5f505a',4)}
    if(stage===28){box(c,-13,-6,11,7,'#45526a','#bcc8d1','#2d394d',2);box(c,4,-6,11,7,'#45526a','#bcc8d1','#2d394d',2);box(c,19,11,17,7,'#778393','#d2d7dd','#4d596c',3)}
    if(stage===29){box(c,-23,-13,46,28,'#db8752','#ffe0a1','#9c5f52',7);box(c,-4,-43,8,11,'#6fa567','#b9da9b','#497866',3)}
    if(stage===30){box(c,-22,-31,44,12,'#607d9e','#d6e9f2','#3c5578',5);box(c,-11,8,22,8,'#a6d8e8','#fff','#6684a2',3)}
    if(stage===31){for(let j=-1;j<=1;j++)poly(c,[[j*16-6,-30],[j*16,-61-(j===0?7:0)],[j*16+7,-31]],j===0?'#ffe19a':'#cbb6f7')}
    if(stage===32){for(let side of [-1,1])box(c,side<0?-38:20,-19,18,23,'#d9e5ac','#fffbd4','#8aab78',5);box(c,-8,10,16,8,'#fff2ab','#fffce2','#b7ae68',2)}
    if(stage===33){box(c,-19,-43,11,18,'#d9edf6','#fff','#92a9ba',4);box(c,9,-43,11,18,'#d9edf6','#fff','#92a9ba',4);box(c,-21,-25,42,6,'#8fc6dc','#e7fbff','#688da7',3)}
    if(stage===34){box(c,23,3,23,10,'#ce8464','#ffcca2','#8e5960',4);for(let j=0;j<3;j++)box(c,28+j*6,3,3,10,'#fff0c4','#fff','#a87968',1);box(c,-14,-2,28,7,'#ffe1b5','#fff2d7','#a86862',2)}
    if(stage===35){for(let j=0;j<4;j++){let a=j*Math.PI/2;box(c,Math.cos(a)*26-5,Math.sin(a)*19-9,11,10,'#d5b875','#ffedaa','#897968',3)}box(c,-8,-45,16,12,'#a89b87','#e8d4b8','#655b69',4)}
    if(stage===36){for(let side of [-1,1]){box(c,side<0?-41:27,-18,14,7,'#e78caa','#ffe1e7','#a8678a',2);box(c,side<0?-39:25,-5,14,7,'#e78caa','#ffe1e7','#a8678a',2)}box(c,-12,11,24,7,'#ffe2e8','#fff6f6','#c2859d',2)}
    if(stage===37){for(let j=-3;j<=3;j++)poly(c,[[j*10-7,-24],[j*10,-52-(j%2?4:0)],[j*10+8,-23]],'#806874');box(c,-9,8,18,9,'#ead0ad','#fff0ce','#a78a7e',3)}
    if(stage===38){for(let side of [-1,1]){box(c,side<0?-37:23,-14,14,25,'#e5cadc','#fff0f2','#b59aaf',5);box(c,side<0?-13:8,4,6,5,'#f4a6b7','#ffe1e7','#b987a3',2)}box(c,-11,-48,22,7,'#fff1e7','#fff','#cdbbc7',3)}
    if(stage===39){box(c,-37,-24,15,40,'#f3e7cd','#fffdf0','#8f97ba',4);box(c,22,-24,15,40,'#f3e7cd','#fffdf0','#8f97ba',4);box(c,-5,-51,10,22,'#e8b777','#ffe5a3','#af847a',3)}
    if(stage>=40&&stage<48){let hue=['#f7d99a','#d2c3ec','#aaf0f1','#ffc9e0','#d7f4ff','#e5ba91','#ffe0a3','#ffcc85'][stage-40];for(let side of [-1,1])box(c,side<0?-36:24,-30,12,20,hue,'#fff9df','#767193',4);box(c,-14,-47,28,10,hue,'#fff9df','#7e6380',5);box(c,-3,-53,6,8,'#fff4bd','#fff','#aa7888',2)}
    if(stage>=48){let motif=stage-48,accent=['#f3d98e','#8ce5da','#c6dcff','#e3b8f2','#ffc9a0','#cbb7f8','#b1d0ff','#ecd4bf','#a7eaf0','#f6bd96','#b5a5d7','#fff1b6'][motif];
     for(let side of [-1,1])box(c,side<0?-34:22,-17,12,23,p[0],p[1],ink,5);
     box(c,-20,-45,40,11,accent,'#fff9dd','#76648e',5);
     box(c,-11,-53,22,9,p[0],accent,'#675c83',4);
     if(motif%3===0){for(let side of [-1,1])poly(c,[[side*13,-45],[side*29,-61],[side*25,-39]],accent)}
     else if(motif%3===1){for(let side of [-1,1])box(c,side<0?-34:23,-37,11,13,accent,'#fff9e4','#6c6983',3)}
     else {box(c,-5,-62,10,18,accent,'#fff8da','#82738b',3);box(c,-19,-28,38,6,'#f8e9d4','#fff9ec',p[0],2)}
    }
  }else{let col={vest:'#587d9c',cloak:'#5ab684',plate:'#b9c9d2',crown:'#e7bd68',shell:'#4a9e96',scarf:'#e4797b',robes:'#8479ae',helm:'#8191a5',bubble:'#82d9e8',obsidian:'#514b72',aurora:'#9ad2e8',royal:'#dfad68',coral:'#f38d7f',thorn:'#72bd88',river:'#6fc8d4',marble:'#c5d1df',sun:'#f4c96f',lanterncoat:'#f2c781',mossplate:'#76ba82',novamantle:'#c9a6f0'}[armour]||'#587d9c';box(c,-12,11,24,8,col,'#e4f5f6','#42536d',4);if(['crown','helm','royal'].includes(armour))box(c,-13,-24,26,5,col,'#fff1b4','#6c6d8b',3);
    if(armour==='lanterncoat'){box(c,-8,15,16,6,'#f7db8c','#fff7c8','#9f805c',2);box(c,-3,12,6,5,'#fff4b3','#fff','#b78c57',2)}
    if(armour==='mossplate'){for(let side of [-1,1])box(c,side<0?-20:12,8,8,11,'#56a575','#a7d391','#3d7463',3);box(c,-5,17,10,4,'#d0e8a1','#f2ffca','#648766',2)}
    if(armour==='novamantle'){for(let side of [-1,1])box(c,side<0?-23:13,8,10,20,'#a687d2','#f0d4ff','#6a608f',3);box(c,-4,14,8,7,'#ffe7a4','#fff','#b8958e',2)}}}
  c.restore()
 }
 return {draw};
})();
