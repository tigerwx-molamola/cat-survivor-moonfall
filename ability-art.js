/* Each defence and utility tile is an editable frame in art/upgrade-atlas.piskel. */
window.GameArt=(()=>{
 const defense=['yarn','quill','bell','spark','frost','bees','meteor','shield','thorns','sentry','nova'];
 const utility=['health','speed','damage','magnet','regen','crit','haste','guard','scholar','lifesteal','dodge','fortune','harvest'];
 const upgradeKeys=[...defense,...utility];
 function icon(kind,key,evolved=false){
  const index=kind==='defense'?defense.indexOf(key):kind==='utility'?utility.indexOf(key):-1;
  if(index<0)return `<span class="ability-art" role="img" aria-label="${kind} ${key}"></span>`;
  const frame=kind==='defense'?(evolved?upgradeKeys.length+index:index):defense.length+index;
  const x=frame%6,y=Math.floor(frame/6);
  const label=`${kind} ${key}${evolved&&kind==='defense'?' evolved':''}`;
  return `<span class="ability-art upgrade-sprite${evolved&&kind==='defense'?' evolved':''}" role="img" aria-label="${label}" style="background-position:${x*20}% ${y*20}%"></span>`;
 }
 return {icon,upgradeKeys,defenseKeys:defense,utilityKeys:utility};
})();
