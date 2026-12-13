/* Dedicated Moonfall encounter portraits. Each atlas has fifteen isolated cells. */
window.BossArt=(()=>{
 const captainNames=[
  'Bramble Squire','Moonfang Herald','Cinder Captain','Crystal Scout','Eclipse Harbinger',
  'Mire Warden','Glacier Ranger','Ruin Keeper','Starwing Envoy','Thunder Marshal',
  'Pale Cavalier','Sunshield Knight','Reef Captain','Honey Guard','Ember Gardener',
  'Gear Squire','Aurora Sentinel','Silk Knight','Cloud Patrol','Starward Page',
  'Coral Tide Guard','Thorn Runner','River Scout','Marble Guard','Bell Keeper',
  'Sunlit Captain','Wick Scout','Quarry Ranger','Canal Mate','Pumpkin Guard',
  'Northern Scout','Comet Warden','Glow Guard','Iceglass Captain','Bamboo Patrol',
  'Copper Marshal','Shoals Knight','Petal Guard','Sugar Marshal','Archive Page',
  'Blossom Scout','Burrow Warden','Well Watcher','Berry Captain','Mirror Knight',
  'Rail Guard','Crown Herald','Night Lieutenant','Amber Scout','Tide Guard',
  'Gale Patrol','Prism Captain','Beacon Watcher','Rift Cultivator','Bridge Guard',
  'Velvet Apprentice','Cloudreef Pilot','Ember Timekeeper','Void Sentry','Last Lantern Guard'
 ];
 const images={boss:[],captain:[]};
 if(typeof Image!=='undefined')for(const kind of ['boss','captain'])for(let sheet=1;sheet<=4;sheet++){
  const im=new Image();im.onload=()=>window.dispatchEvent(new Event('moonfall-art-ready'));
  im.src=`${kind}-atlas-${sheet}.webp?v=27`;images[kind].push(im);
 }
 function draw(c,x,y,scale,kind,phase,stage){
  const index=Math.max(0,Math.min(59,stage|0)),im=images[kind]?.[Math.floor(index/15)];
  const size=70*scale,walk=Math.sin(phase*8.5),cell=index%15;
  c.save();c.translate(Math.round(x),Math.round(y));
  c.fillStyle='rgba(31,43,72,.27)';c.beginPath();c.ellipse(0,20*scale,size*.38,size*.075,0,0,Math.PI*2);c.fill();
  c.translate(0,-Math.abs(walk)*1.4*scale);
  if(im?.complete&&im.naturalWidth){
   c.imageSmoothingEnabled=true;
   c.drawImage(im,(cell%5)*240,Math.floor(cell/5)*240,240,240,-size/2,-size*.78,size,size);
  }else{
   // Keep encounters visually separate even while their atlas is loading.
   c.fillStyle=kind==='boss'?'#493d69':'#72547d';
   c.beginPath();c.ellipse(0,-size*.27,size*.37,size*.4,0,0,Math.PI*2);c.fill();
   c.fillStyle='#f1d99d';c.fillRect(-size*.12,-size*.3,size*.08,size*.05);
   c.fillRect(size*.04,-size*.3,size*.08,size*.05);
  }
  c.restore();return true;
 }
 return {draw,captainNames,images};
})();
