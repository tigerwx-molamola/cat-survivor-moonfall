/* Hand-drawn vector emblems share the bevelled toy palette of the cat sprites. */
window.GameArt=(()=>{
 const motifs={
  yarn:'<circle cx="32" cy="34" r="16"/><path d="M18 30c15-10 26 4 24 16M17 39c11-9 19-3 25 5M26 18c3-8 16-8 16-13"/>',
  quill:'<path d="M32 9l5 18 17-9-9 17 14 11-21-2-6 14-7-15-19 4 12-14-9-14 17 8z"/>',
  bell:'<path d="M16 43h32l-5-8V25c0-15-22-15-22 0v10zM26 47c0 9 12 9 12 0"/><circle cx="32" cy="12" r="3"/>',
  spark:'<path d="M35 5L17 34h13l-3 25 22-34H35z"/>',
  frost:'<path d="M32 7v50M10 32h44M16 16l32 32M48 16L16 48M25 13l7-6 7 6M25 51l7 6 7-6"/>',
  bees:'<ellipse cx="32" cy="35" rx="15" ry="10"/><path d="M25 26l-6-12 13 6 13-6-6 12M27 28v14m10-14v14M17 36h-7m44 0h-7"/>',
  meteor:'<path d="M42 8L26 37l11 11 18-18-3-12zM8 13l19 11M8 29l13 4M11 45l11-4"/>',
  shield:'<path d="M32 7L52 16v18c0 11-9 18-20 24-11-6-20-13-20-24V16z"/><path d="M22 32l10 9 11-15"/>',
  thorns:'<circle cx="32" cy="34" r="15"/><path d="M32 6l5 12M55 21l-13 5M53 52l-12-9M12 52l12-9M9 20l13 7M31 49v9"/>',
  sentry:'<path d="M17 27h30v17H17zM22 25l5-10h10l5 10M30 45v10m-9 0h22"/><circle cx="32" cy="35" r="6"/>',
  nova:'<circle cx="32" cy="32" r="9"/><path d="M32 3v15M32 46v15M3 32h15m28 0h15M11 11l11 11m20 20 11 11M53 11L42 22M11 53l11-11"/>',
  health:'<path d="M32 55C4 36 8 15 20 15c6 0 10 4 12 9 3-5 7-9 13-9 13 0 16 21-13 40z"/>',
  speed:'<path d="M8 43l18-13 12 2 14-14-7 23-18 12-6-10zM12 20l13-6M4 32h14"/>',
  damage:'<path d="M31 5l7 20 21 7-21 7-7 20-7-20-21-7 21-7z"/>',
  magnet:'<path d="M13 10h12v28c0 10 14 10 14 0V10h12v28c0 28-38 28-38 0z"/><path d="M13 15h12m14 0h12"/>',
  regen:'<path d="M13 45c-7-21 4-34 18-32 15 2 22 19 11 32-7 9-22 9-29 0z"/><path d="M17 37l7-7 7 7 15-14M30 23l2-7"/>',
  crit:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="12"/><path d="M32 3v16M32 45v16M3 32h16m26 0h16"/>',
  haste:'<path d="M8 17l18 15L8 47zM28 17l18 15-18 15zM48 17l9 15-9 15"/>',
  guard:'<path d="M32 8L49 19 45 46 32 57 19 46 15 19z"/><path d="M19 26l13-6 13 6M23 38h18"/>',
  scholar:'<path d="M8 13c10-6 17-5 24 0 7-5 15-6 24 0v37c-11-5-17-5-24 0-7-5-15-5-24 0zM32 13v37M13 23l12 2m14 0 12-2"/>',
  lifesteal:'<path d="M32 57c-23-13-26-31-16-40 7-6 15-2 16 4 5-8 17-9 22 0 6 12-7 27-22 36z"/><path d="M32 14v24m-8-8h16"/>',
  dodge:'<path d="M13 47c4-19 17-28 39-34-8 11-10 20-9 32-12-6-21-5-30 2z"/><path d="M4 53l13-3m2-35 7 8"/>',
  fortune:'<path d="M15 26h34v27H15zM12 20h40v8H12zM32 20v33M18 15c0-10 14-9 14 5 0-14 14-15 14-5"/>',
  harvest:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="17"/><path d="M40 22H27c-9 0-9 10 1 10h7c10 0 10 11 0 11H22m10-27v32"/>',
  twig:'<path d="M11 51l9-9 29-32 6 6-29 32-9 9zM15 39l12 12M9 44l11 11"/>',
  wand:'<path d="M12 55l34-34 5 5-34 34zM46 8l2 8 9 3-9 4-2 8-4-8-8-4 8-3z"/>',
  bow:'<path d="M18 7c24 12 24 38 0 50M18 7v50M6 32h49m-12-7 12 7-12 7"/>',
  hammer:'<path d="M27 26l22 30M14 11h30v19H14zM12 15h34M16 30h26"/>',
  spear:'<path d="M9 56l36-36M39 12l15-4-4 15-7 3zM15 43l8 8"/>',
  star:'<path d="M10 57l31-32 5 5-31 32zM44 5l5 11 12 4-12 5-5 11-5-11-11-5 11-4z"/>',
  daggers:'<path d="M7 48l21-29 5 5-20 31zM55 48L34 19l-5 5 20 31zM7 43l10 7m38-7-10 7"/>',
  flail:'<path d="M11 56l22-28m-2-5 10-10M42 12l8-5 7 7-6 9-10-2zM42 12l10 10"/>',
  cannon:'<path d="M7 26h34v19H7zM39 22h16v26H39zM13 20h15M13 51h26"/>',
  fan:'<path d="M32 49L10 13Q32 1 54 13L32 49zM32 49V9m0 40L18 9m14 40L46 9M26 48h12v10H26z"/>',
  prism:'<path d="M9 32l13-21 15 21-15 21zM33 24l11-17 13 17-13 20zM21 32h16m7-8 13 0"/>',
  honey:'<path d="M13 23h38v30H13zM17 16h30v8H17zM21 29h22v18H21zM25 11h14"/>',
  axe:'<path d="M9 56l36-42M39 10c13 1 18 9 17 21-9-5-14-3-19 5l-8-10z"/>',
  drum:'<path d="M10 20l22-7 22 7v29l-22 7-22-7zM10 20l22 8 22-8M32 28v28M7 12l8 10m42-10-8 10"/>',
  machine:'<path d="M6 24h43v18H6zM49 28h12v5H49zM18 42v11h15V42M13 19h25v5M38 32h8"/>',
  chakram:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="12"/><path d="M32 4l5 12M59 32l-12 5M32 60l-5-12M5 32l12-5"/>',
  flame:'<path d="M11 25h38v23H11zM49 30h10v14H49zM16 18h23v7M31 6c-6 8 7 10 1 17m9-13c-4 5 3 7 0 12"/>',
  rail:'<path d="M5 25h54v14H5zM11 19h34v6M12 39v9h17v-9M43 29h16m-16 6h16"/>',
  bubblewand:'<path d="M10 56l29-29M47 12a11 11 0 1 0 0 22 11 11 0 1 0 0-22M17 12a5 5 0 1 0 0 10 5 5 0 1 0 0-10"/>',
  pinecone:'<path d="M8 26h32v19H8zM40 28h15v15H40zM15 19h22v7M47 31h5m-5 7h5"/><path d="M14 50l7 7m7-7 7 7"/>',
  gearblade:'<circle cx="44" cy="32" r="16"/><circle cx="44" cy="32" r="7"/><path d="M9 47l22-16M39 8v8m10-8v8m-10 32v8m10-8v8m-29-24h8m32 0h-8"/>',
  sunray:'<path d="M8 31h44v10H8zM50 25h10v22H50zM14 20l8 11m4-12 7 12m3-12 7 12M15 41l-6 11"/>'
 };
 const evolutionMotifs={
 yarn:'<path d="M8 43c0-30 45-38 50-14M5 54c17-4 37-4 54-17"/>',quill:'<path d="M9 10l12 9M55 10L43 20M6 53l14-8m38 7-14-9"/>',bell:'<path d="M8 28h8m32 0h8M10 42l7-6m37 6-7-6"/>',spark:'<path d="M10 16l9 7M54 9l-8 11M50 48l8-10"/>',frost:'<path d="M9 7l8 4m38-4-8 4M8 55l9-4m38 4-8-4"/>',bees:'<path d="M6 21l13 5m39-5-13 5M32 6l4 8"/>',meteor:'<path d="M8 8l12 7M54 50l8 8M4 39l11-2"/>',shield:'<path d="M6 12l6 8M58 12l-6 8M6 48l9-4m43 4-9-4"/>',thorns:'<path d="M5 5l10 8M59 5l-10 8M5 59l10-8m44 8-10-8"/>',sentry:'<path d="M4 20l12 7M60 20l-12 7M11 53l10-9m42 9-10-9"/>',nova:'<circle cx="32" cy="32" r="26"/><path d="M7 7l8 8M57 7l-8 8M7 57l8-8m42 8-8-8"/>',
 twig:'<path d="M5 29c18 0 24-10 29-19M35 50c15-2 19-8 24-21"/>',wand:'<path d="M8 8a20 20 0 0 0 22 24M55 7a13 13 0 0 1-7 16"/>',bow:'<path d="M7 20l27 5M7 44l27-5m-3-21 23-6m-23 34 23 6"/>',hammer:'<path d="M5 33l12 8M50 47l9 9M8 9l6 8"/>',spear:'<path d="M7 17l31 26M54 41l5 10-10-5"/>',star:'<path d="M8 8l11 5M57 8l-9 5M9 50l11-4m38 4-11-4"/>',daggers:'<path d="M4 21l19 15M60 21L41 36M6 12l11 8m41-8-11 8"/>',flail:'<circle cx="32" cy="32" r="24"/><path d="M6 32h10m32 0h10"/>',cannon:'<path d="M7 11l11 10M55 10L45 21M8 56l12-9m36 9-12-9"/>',fan:'<path d="M7 36l12-4M57 36l-12-4M8 54l16-6m32 6-16-6"/>',prism:'<path d="M8 8l10 8m38-8-10 8M8 56l10-8m38 8-10-8"/>',honey:'<path d="M8 15c-3 8 4 10 4 14m44-14c3 8-4 10-4 14M25 8l7-5 7 5"/>',axe:'<path d="M7 7l9 10M59 8l-9 9M8 53l10-7"/>',drum:'<path d="M5 13l14 14M59 13L45 27M6 52l13-11m39 11-13-11"/>',machine:'<path d="M5 13h50M7 55h45M52 8l7 5-7 5"/>',chakram:'<circle cx="32" cy="32" r="27"/><path d="M4 8l10 8M60 56l-10-8"/>',flame:'<path d="M8 8c-9 12 5 11 0 20M56 8c-9 12 5 11 0 20M54 44l7-7"/>',rail:'<path d="M4 15h56M4 51h56M58 10l4 5-4 5"/>',bubblewand:'<circle cx="9" cy="43" r="5"/><circle cx="56" cy="47" r="6"/><circle cx="11" cy="10" r="4"/>',pinecone:'<path d="M7 11l12 8M55 11l-12 8M6 53l12-8m40 8-12-8"/>',gearblade:'<path d="M4 29h10m41 0h7M32 3v10m0 41v8M10 10l7 7m30 30 7 7"/>',sunray:'<path d="M7 7l11 11M57 7L46 18M7 57l11-11m39 11-11-11"/>'
 };
 // Each upgrade has its own toy-paint palette and small identifying details.
 const painted={
  yarn:['#d7a9ea','#805baf','#fff0fb','<path d="M18 37q14-20 29 0M21 45q15-13 24 1"/><circle cx="44" cy="17" r="3"/>'],
  quill:['#b5dd9e','#607c69','#f6f4d0','<path d="M11 44l7-8M51 18l-8 8M32 7v8"/><circle cx="32" cy="34" r="4"/>'],
  bell:['#f5d27d','#a27362','#fff4d0','<circle cx="32" cy="47" r="4"/><path d="M8 51q24 13 48 0"/>'],
  spark:['#ffe8a0','#af8b5f','#fffbe1','<path d="M12 9l4 6M52 9l-4 6M9 53l6-4M55 51l-6-4"/>'],
  frost:['#a5e8f4','#5b90b0','#f4ffff','<circle cx="32" cy="32" r="5"/><circle cx="10" cy="10" r="2"/><circle cx="54" cy="54" r="2"/>'],
  bees:['#ffdb7c','#9a7669','#fff4cb','<path d="M26 29h12M26 35h12M26 41h12"/><circle cx="17" cy="18" r="3"/><circle cx="50" cy="16" r="3"/>'],
  meteor:['#f4a69e','#a6639b','#fff1ca','<path d="M10 10l13 14M6 22l9 7M14 4l8 10"/><circle cx="44" cy="23" r="4"/>'],
  shield:['#b7dce9','#587fa2','#fff5d8','<path d="M18 19l14-5 14 5M19 42l13 10 13-10"/><circle cx="32" cy="31" r="3"/>'],
  thorns:['#a6d696','#537c66','#f6e8b3','<path d="M9 16l7 3M55 16l-7 3M10 51l8-5M54 51l-8-5"/><circle cx="32" cy="33" r="5"/>'],
  sentry:['#a7d4e5','#6878a8','#ffe4ac','<circle cx="32" cy="35" r="4"/><path d="M22 50h20M25 19h14M32 10v7"/>'],
  nova:['#e4b4ed','#8065a8','#fff5c8','<circle cx="32" cy="32" r="4"/><circle cx="11" cy="15" r="2"/><circle cx="52" cy="47" r="2"/>'],
  health:['#f2a8b7','#a76587','#fff1e6','<path d="M25 35h14M32 28v14"/><circle cx="15" cy="16" r="3"/>'],
  speed:['#9ed7e3','#658cad','#f5f2cc','<path d="M8 50l10-3M8 31l11-2M13 15l9-1"/><circle cx="49" cy="20" r="3"/>'],
  damage:['#f1b3a0','#b16b72','#fff3d0','<path d="M17 11l4 7M48 11l-4 7M14 53l7-6M50 53l-7-6"/><circle cx="32" cy="32" r="3"/>'],
  magnet:['#b8c3ec','#7675aa','#fff0d9','<path d="M13 15h12m14 0h12"/><circle cx="32" cy="50" r="4"/>'],
  regen:['#b5dfab','#638d83','#fff6d9','<path d="M18 44q14 13 28-3M32 16l4-8M14 25l-5-4"/><circle cx="31" cy="34" r="3"/>'],
  crit:['#f5cf85','#a77c71','#fff3d2','<circle cx="32" cy="32" r="4"/><path d="M12 12l6 6M52 12l-6 6M13 52l6-6M51 52l-6-6"/>'],
  haste:['#c8b8f1','#776fb0','#fff2d4','<path d="M9 12l9 6M9 52l9-6M54 12l-9 6M54 52l-9-6"/>'],
  guard:['#b7cadd','#657891','#fff0ca','<path d="M18 24l14-8 14 8M23 44l9 8 9-8"/><circle cx="32" cy="33" r="3"/>'],
  scholar:['#d6b8eb','#8a6f9f','#fff4d9','<path d="M13 28l12 3M39 31l12-3M14 36l11 3M39 39l11-3"/><circle cx="32" cy="9" r="3"/>'],
  lifesteal:['#d5a5db','#805d99','#fff1d7','<path d="M24 34h16M32 26v16"/><circle cx="15" cy="19" r="3"/><circle cx="48" cy="19" r="3"/>'],
  dodge:['#a9bce2','#6572a9','#f0edff','<path d="M9 47l10-4M17 12l6 8M47 18l8-7"/><circle cx="35" cy="34" r="3"/>'],
  fortune:['#f2c58f','#aa7982','#fff4d5','<path d="M16 35h32M32 22v30"/><circle cx="11" cy="13" r="3"/><circle cx="53" cy="12" r="3"/>'],
  harvest:['#f6d178','#ab815e','#fff8d4','<path d="M14 15l5 4M49 12l-5 5M11 50l8-4M53 51l-8-4"/><circle cx="32" cy="32" r="3"/>']
 };
 const colors={defense:['#b9edff','#608ca8'],utility:['#ffe39c','#af785f'],weapon:['#ddb8ff','#8175ba']};
 function icon(kind,key,evolved=false){
  if((kind==='defense'||kind==='utility')&&painted[key]){
   const [bright,shade,shine,detail]=painted[key],id=`toy-${kind}-${key}-${evolved?'e':'b'}`,body=motifs[key];
   return `<svg class="ability-art ${evolved?'evolved':''}" viewBox="0 0 64 64" role="img" aria-label="${kind} ${key}${evolved?' evolved':''}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1=".12" y1=".08" x2=".9" y2="1"><stop stop-color="${shine}"/><stop offset=".44" stop-color="${bright}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs><rect x="2" y="4" width="60" height="58" rx="14" fill="${shade}" stroke="#3f526b" stroke-width="2"/><rect x="4" y="2" width="56" height="56" rx="13" fill="url(#${id})" stroke="${shine}" stroke-width="2"/><path d="M8 25V14Q8 8 16 8H49" fill="none" stroke="#ffffff99" stroke-width="2" stroke-linecap="round"/><path d="M14 52h37Q57 52 57 44" fill="none" stroke="${shade}" stroke-width="3" opacity=".7"/><g transform="translate(0 3)" fill="${shade}" stroke="#344459" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">${body}</g><g fill="url(#${id})" stroke="${shine}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g><g fill="none" stroke="${shine}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${detail}</g>${evolved?`<g fill="none" stroke="#fff7c6" stroke-width="2" stroke-linecap="round">${evolutionMotifs[key]||''}</g><circle cx="32" cy="32" r="28" fill="none" stroke="#fff1ad" stroke-width="2" stroke-dasharray="4 4"/>`:''}</svg>`;
  }
  let body=motifs[key]||motifs.twig,[front,side]=colors[kind]||colors.weapon;let marks=evolved?`<path d="M9 8l4 7 7 3-7 4-4 7-4-7-7-4 7-3zM54 48l3 5 5 2-5 3-3 5-3-5-5-3 5-2z" fill="#fff0ae" stroke="none"/><circle cx="32" cy="32" r="28" fill="none" stroke="#ffe2a1" stroke-width="2" stroke-dasharray="5 4"/>`:'';
 return `<svg class="ability-art ${evolved?'evolved':''}" viewBox="0 0 64 64" role="img" aria-label="${kind} ${key}${evolved?' evolved':''}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-${kind}-${key}-${evolved?'e':'b'}" x2=".8" y2="1"><stop stop-color="${front}"/><stop offset="1" stop-color="${side}"/></linearGradient></defs><rect x="2" y="3" width="60" height="59" rx="15" fill="#1b2538" stroke="${evolved?'#ffdf8b':'#64748a'}" stroke-width="2"/><g transform="translate(0 2)" fill="url(#g-${kind}-${key}-${evolved?'e':'b'})" stroke="#25304c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</g><g fill="none" stroke="#fff8d8" stroke-width="1.6" opacity=".9">${body}</g>${evolved?`<g fill="none" stroke="#ffe4a1" stroke-width="2.4" stroke-linecap="round">${evolutionMotifs[key]||''}</g>`:''}${marks}</svg>`}
 return {icon,upgradeKeys:Object.keys(painted)};
})();
