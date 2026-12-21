/* Ayubowan Sinhala Studio | district puzzle
 * Standalone module, no external dependencies. Integration events documented in README.
 */
(() => {
'use strict';
const root = document.getElementById('sl-district-puzzle');
if (!root || root.dataset.initialized) return;
root.dataset.initialized = 'true';
const D = window.SL_DISTRICT_DATA, list = D.districts, byId = Object.fromEntries(list.map(d=>[d.id,d]));
const $ = id => root.querySelector('#slp-'+id), NS='http://www.w3.org/2000/svg', map=$('map'), board=$('board'), grid=$('grid');
const STORAGE='ayubowan.sri-lanka-district-puzzle.v1', modes=['explorer','master'];
const state={placed:new Set(), hinted:new Set(), selected:null, order:[], mode:'explorer', xp:0, elapsed:0, started:null, completed:false, reference:false,sound:true};
let paths={}, labels={}, buttons={}, drag=null, hintTimeout=0, activeHover=null, pendingReward=null, audioContext=null, pendingPieceClick=null, previewEntered=false, previewDistance=null, lastDragClick=null;
function svg(tag, attrs={}){const node=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v));return node;}
function shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function text(el,s){el.textContent=s;}
function safeStorage(){try{return localStorage}catch{return null}}
function getElapsed(){return state.elapsed+(state.started===null?0:Math.max(0,Date.now()-state.started)/1000)}
function formatTime(s){s=Math.floor(s);return Math.floor(s/60).toString().padStart(2,'0')+':'+(s%60).toString().padStart(2,'0')}
function save(){try{safeStorage()?.setItem(STORAGE,JSON.stringify({placed:[...state.placed],hinted:[...state.hinted],mode:state.mode,xp:state.xp,elapsed:getElapsed(),completed:state.completed,order:state.order,sound:state.sound}));}catch{}}
function restore(){
  state.order=shuffle(list.map(d=>d.id));
  try{const s=JSON.parse(safeStorage()?.getItem(STORAGE)||'null');if(!s)return;
    state.placed=new Set((s.placed||[]).filter(k=>byId[k]));
    state.hinted=new Set((s.hinted||[]).filter(k=>byId[k]));
    state.mode=modes.includes(s.mode)?s.mode:'explorer';
    state.sound=s.sound!==false;
    state.elapsed=Number.isFinite(s.elapsed)?Math.max(0,s.elapsed):0;
    state.completed=state.placed.size===25;
    state.xp=[...state.placed].reduce((n,k)=>n+(state.hinted.has(k)?8:10),0)+(state.completed?50:0);
    if(Array.isArray(s.order)&&new Set(s.order).size===25&&s.order.every(k=>byId[k]))state.order=s.order;
  }catch{}
}
function startTimer(){if(!state.completed&&state.started===null)state.started=Date.now();}
function pauseTimer(){if(state.started!==null){state.elapsed=getElapsed();state.started=null;}}
function syncStats(){
  const n=state.placed.size;text($('count'),n);text($('remaining'),25-n);text($('timer'),formatTime(getElapsed()));text($('xp'),state.xp);
  $('progress').setAttribute('aria-valuenow',n);$('progress-fill').style.width=100*n/25+'%';
  $('hint').disabled=state.completed;$('shuffle').disabled=state.completed;
}
function makePreview(d){const [x,y,w,h]=d.bbox,pad=Math.max(6,Math.max(w,h)*.07);const s=svg('svg',{viewBox:[x-pad,y-pad,w+2*pad,h+2*pad].join(' '),'aria-hidden':'true',focusable:'false'});const p=svg('path',{d:d.path,class:'slp-piece-svg'});s.append(p);return s}
function makeMap(){
  map.setAttribute('viewBox',`0 0 ${D.width} ${D.height}`);
  const defs=$('defs'), pattern=svg('pattern',{id:'slp-texture',patternUnits:'userSpaceOnUse',x:0,y:0,width:D.width,height:D.height});
  const tex=svg('image',{x:0,y:0,width:D.width,height:D.height,preserveAspectRatio:'none',href:window.SL_PUZZLE_TEXTURE_URL||'assets/district-texture.webp'});
  pattern.append(tex);defs.append(pattern);
  root.style.setProperty('--slp-map-fill','url(#slp-texture)');
  // Gold silhouette under each district makes an assembled wooden-map edge.
  list.forEach(d=>{
    const shadow=svg('path',{d:d.path,class:'slp-shadow'});$('shadow').append(shadow);
    const p=svg('path',{d:d.path,class:'slp-target','data-id':d.id,tabindex:'0',role:'button','aria-label':d.name+' placement area','fill-rule':'evenodd'});
    paths[d.id]=p;$('targets').append(p);
    bindPiecePreview(p,d,'map',e=>placeSelected(d.id,e));
    p.addEventListener('keydown',e=>{
      if(e.defaultPrevented)return;
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        if(state.placed.has(d.id)){cancelPieceClick();showReference(d);}
        else placeSelected(d.id);
      }
    });
    const [x,y]=d.anchor,label=svg('text',{x,y,class:'slp-label'});
    // Avoid collision in the very small western districts.
    if(['colombo','gampaha','kalutara','kegalle','matara','kilinochchi','vavuniya'].includes(d.id))label.style.fontSize='15px';
    if(d.id==='nuwara-eliya')label.style.fontSize='16px';
    text(label,d.name);labels[d.id]=label;$('labels').append(label);
  });
  tex.addEventListener('load',()=>$('loading').hidden=true,{once:true});
  tex.addEventListener('error',()=>{text($('loading'),'Artwork could not load. District outlines remain playable.');root.style.setProperty('--slp-map-fill','#9dbe83');});
  // SVG load listeners are not consistently fired for data URLs. Verify using an HTML image.
  const check=new Image();check.onload=()=>$('loading').hidden=true;check.onerror=()=>{text($('loading'),'Artwork could not load. District outlines remain playable.');};check.src=tex.getAttribute('href');
}
function syncMap(){for(const d of list){
  const done=state.placed.has(d.id),p=paths[d.id];
  p.classList.toggle('slp-placed',done);
  p.setAttribute('tabindex','0');
  p.setAttribute('role','button');
  p.setAttribute('aria-label',d.name+(done?' — placed; click or press Enter to explore its fun facts':state.reference?' — double-click or Shift+Enter for landmark preview':' placement area'));
  labels[d.id].classList.toggle('slp-placed-label',done);
}}
function renderTray(){
  const scroll=grid.scrollTop, q=$('search').value.trim().toLowerCase();grid.replaceChildren();buttons={};
  const remaining=state.order.filter(id=>!state.placed.has(id)), filtered=remaining.filter(id=>!q||byId[id].name.toLowerCase().includes(q)||byId[id].si.includes(q));
  if(!filtered.length){const info=document.createElement('p');info.className='slp-empty';text(info,state.completed?'All districts placed!':q?'No matching districts.':'No pieces left.');grid.append(info);}
  filtered.forEach(id=>{
    const d=byId[id], btn=document.createElement('button');btn.type='button';btn.className='slp-piece';btn.dataset.id=id;btn.setAttribute('aria-label',d.name+' '+d.si);btn.setAttribute('aria-pressed',state.selected===id?'true':'false');btn.classList.toggle('slp-active',state.selected===id);
    const art=document.createElement('span');art.className='slp-piece-art';art.append(makePreview(d));btn.append(art);
    const name=document.createElement('strong');text(name,d.name);btn.append(name);
    const si=document.createElement('small');si.lang='si';text(si,d.si);btn.append(si);grid.append(btn);buttons[id]=btn;
    bindPiecePreview(btn,d,'tray',()=>{if(!state.placed.has(id)&&!drag?.moved){select(id);}});
    btn.addEventListener('pointerdown',e=>beginDrag(e,id,btn));
  });grid.scrollTop=scroll;
}
function status(s){text($('status'),s);}
function renderSelection(){
  Object.entries(buttons).forEach(([key,btn])=>{btn.classList.toggle('slp-active',key===state.selected);btn.setAttribute('aria-pressed',key===state.selected?'true':'false');});
  const el=$('selected');el.replaceChildren();
  const icon=document.createElement('div');icon.className='slp-selected-icon';icon.setAttribute('aria-hidden','true');const copy=document.createElement('div'), title=document.createElement('strong'), desc=document.createElement('p');
  if(state.selected){const d=byId[state.selected];icon.append(makePreview(d));text(title,d.name+' · '+d.si);text(desc,d.province+' Province');text($('board-message'),'Place '+d.name);}
  else if(state.completed){text(icon,'✓');text(title,'Island complete!');text(desc,'All 25 districts are in place.');text($('board-message'),'Island complete');}
  else{text(icon,'✧');text(title,'Pick a piece');text(desc,'Drag it to the matching shape, or tap to select.');text($('board-message'),'Choose a district to begin');}
  copy.append(title,desc);el.append(icon,copy);
}
function clearHint(){clearTimeout(hintTimeout);Object.values(paths).forEach(p=>p.classList.remove('slp-highlight'))}
function select(id){if(!byId[id]||state.placed.has(id))return;clearHint();startTimer();state.selected=id;renderSelection();status('Find '+byId[id].name+' ('+byId[id].si+') on the map.');syncStats();save();}
function event(name,detail){root.dispatchEvent(new CustomEvent(name,{bubbles:true,detail:{game:'sri-lanka-district-puzzle',...detail}}));}

// Gentle, original bell-like arpeggio rendered locally via Web Audio: no downloads or autoplay.
function unlockSound(){
  if(!state.sound)return null;
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return null;
  try{
    if(!audioContext)audioContext=new Audio();
    if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});
    return audioContext;
  }catch{return null;}
}
function rewardChime(complete=false){
  if(!state.sound)return;
  const ctx=unlockSound();if(!ctx)return;
  const play=()=>{
    if(!state.sound||ctx.state!=='running')return;
    const now=ctx.currentTime+.012,notes=complete?[523.25,659.25,783.99,1046.50]:[523.25,659.25,783.99];
    notes.forEach((frequency,i)=>{
      const start=now+i*.085,elapsed=.4;
      const gain=ctx.createGain();
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.055,start+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,start+elapsed);gain.connect(ctx.destination);
      const bell=ctx.createOscillator();bell.type='sine';bell.frequency.value=frequency;bell.connect(gain);bell.start(start);bell.stop(start+elapsed+.01);
      const overtone=ctx.createOscillator(),soft=ctx.createGain();overtone.type='sine';overtone.frequency.value=frequency*2;soft.gain.value=.13;overtone.connect(soft);soft.connect(gain);overtone.start(start);overtone.stop(start+elapsed+.01);
      bell.onended=()=>{bell.disconnect();overtone.disconnect();soft.disconnect();gain.disconnect();};
    });
  };
  if(ctx.state==='running')play();else ctx.resume().then(play).catch(()=>{});
}
function soundUI(){
  $('sound').setAttribute('aria-pressed',String(state.sound));
  text($('sound-label'),state.sound?'Sound on':'Sound off');
}
// Placing a district unlocks its preview for a single click, permanently
// during this puzzle run. Unplaced districts still require Reference mode
// and a double-click (or Shift+Enter) to explore without placing them.
const DOUBLE_CLICK_MS=400;
function canExplore(d){return state.reference||state.placed.has(d.id);}
function cancelPieceClick(){if(pendingPieceClick){clearTimeout(pendingPieceClick.timer);pendingPieceClick=null;}}
function flushPieceClick(){const previous=pendingPieceClick;cancelPieceClick();if(previous)previous.action();}
function bindPiecePreview(node,d,kind,action){
  node.addEventListener('click',e=>{
    if($('reference-preview').open||$('win').open)return;
    if(kind==='tray' && e.detail!==0 && lastDragClick?.id===d.id && performance.now()-lastDragClick.time<250)return;
    if(kind==='map'&&state.placed.has(d.id)){
      cancelPieceClick();showReference(d,e);return;
    }
    if(!state.reference||e.detail===0){cancelPieceClick();action(e);return;}
    if(pendingPieceClick?.id===d.id && pendingPieceClick.kind===kind){
      cancelPieceClick();showReference(d,e);return;
    }
    flushPieceClick();
    if($('reference-preview').open||$('win').open)return;
    pendingPieceClick={id:d.id,kind,action:()=>action(e),timer:setTimeout(flushPieceClick,DOUBLE_CLICK_MS)};
  });
  node.addEventListener('dblclick',e=>{
    if(canExplore(d)){e.preventDefault();cancelPieceClick();if(!$('reference-preview').open)showReference(d,e);}
  });
  node.addEventListener('keydown',e=>{
    if(canExplore(d)&&e.key==='Enter'&&e.shiftKey){e.preventDefault();cancelPieceClick();showReference(d);}
  });
}
function distanceToPreview(e){
  const r=$('reference-preview').getBoundingClientRect();
  return Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom));
}
function pointerInPreview(e){return distanceToPreview(e)===0;}
function positionDialogToVisibleCenter(dialog){
  dialog.style.top='';
  dialog.style.bottom='';
  dialog.style.margin='';
  dialog.style.maxHeight='';
  try{
    if(window.parent && window.parent!==window && window.frameElement){
      const rect=window.frameElement.getBoundingClientRect();
      const parentH=window.parent.innerHeight||window.innerHeight;
      const isCompact=(window.parent.innerWidth||window.innerWidth)<=760;
      const safeTop=isCompact?68:72;
      const safeBottom=isCompact?(parentH-68):(parentH-24);
      const availH=Math.max(280,safeBottom-safeTop-16);
      dialog.style.maxHeight=Math.round(availH)+'px';
      const dlgH=Math.min(dialog.offsetHeight||availH,availH);
      const safeCenterY=(safeTop+safeBottom)/2;
      const rawTop=safeCenterY-rect.top-(dlgH/2);
      const pad=10;
      const maxTop=Math.max(pad,rect.height-dlgH-pad);
      const clampedTop=Math.max(pad,Math.min(maxTop,rawTop));
      dialog.style.top=Math.round(clampedTop)+'px';
      dialog.style.bottom='auto';
      dialog.style.margin='0 auto';
    }
  }catch{}
}
function showReference(d,e,reward=null){
  if(!canExplore(d)||!d.discovery||$('win').open)return;
  const dialog=$('reference-preview'),art=$('preview-art');
  if(dialog.open)return;
  $('preview-earned').hidden=reward===null;
  text($('preview-earned'),reward===null?'':'✓ +'+reward+' Gold Coins');
  // Render the very same textured polygon used by the tray and board.
  // Its viewBox zooms into the district without changing its silhouette,
  // artwork, orientation, or alignment with the continuous island map.
  art.replaceChildren(makePreview(d));
  art.dataset.district=d.id;
  art.setAttribute('aria-label','Enlarged '+d.name+' puzzle piece, showing '+d.discovery.title);
  text($('preview-district'),d.name+' · '+d.si+' · '+d.province+' Province');
  text($('preview-title'),d.discovery.title);
  text($('preview-description'),d.discovery.description);
  $('preview-facts').replaceChildren(...(d.discovery.funFacts||[]).map(f=>{const li=document.createElement('li');text(li,f);return li;}));
  $('preview-food').hidden=!d.discovery.food;
  text($('preview-food-text'),d.discovery.food||'');
  dialog.showModal();
  requestAnimationFrame(()=>positionDialogToVisibleCenter(dialog));
  // Reward popups stay open until explicitly dismissed; hover-away auto-close is for non-reward reference previews only.
  previewDistance=reward===null&&e&&e.pointerType!=='touch'?distanceToPreview(e):null;
  previewEntered=reward===null&&previewDistance===0;
}
function closeReference(){const dialog=$('reference-preview');if(dialog.open)dialog.close();previewEntered=false;previewDistance=null;}
// If the trigger lies outside the centered card, allow the pointer to
// approach it, but dismiss once it intentionally moves farther away.
document.addEventListener('pointermove',e=>{
  if(!$('reference-preview').open||pendingReward||e.pointerType!=='mouse')return;
  const distance=distanceToPreview(e);
  if(distance===0){previewEntered=true;previewDistance=0;}
  else if(previewEntered||(previewDistance!==null&&distance>previewDistance+16))closeReference();
  else if(previewDistance!==null)previewDistance=Math.min(previewDistance,distance);
},{capture:true,passive:true});
$('reference-preview').addEventListener('pointerleave',e=>{
  if(!pendingReward&&e.pointerType==='mouse'&&previewEntered&&!pointerInPreview(e))closeReference();
});
$('reference-preview').addEventListener('click',e=>{if(e.target===$('reference-preview')&&!pointerInPreview(e))closeReference();});
$('reference-preview').addEventListener('close',()=>{
  previewEntered=false;previewDistance=null;
  const reward=pendingReward;pendingReward=null;
  if(!reward)return;
  if(reward.finished&&state.completed){$('win').showModal();requestAnimationFrame(()=>positionDialogToVisibleCenter($('win')));return;}
});
$('preview-close').addEventListener('click',closeReference);
const previewDoneBtn=$('preview-done');if(previewDoneBtn)previewDoneBtn.addEventListener('click',closeReference);
function correct(id,e){
  const d=byId[id];if(state.placed.has(id)||id!==state.selected||$('reference-preview').open||$('win').open)return;
  clearHint();startTimer();state.placed.add(id);const earned=state.hinted.has(id)?8:10;state.xp+=earned;
  state.selected=null;const finished=state.placed.size===25;state.completed=finished;if(finished){pauseTimer();state.xp+=50;}syncMap();renderTray();renderSelection();
  status('✓ '+d.name+' · '+d.si+' — '+d.discovery.title+'  +'+earned+' XP');
  rewardChime(finished);
  syncStats();save();
  event('ayubowan:puzzle-piece',{district:d.name,placed:state.placed.size,xpDelta:earned,totalXP:state.xp});
  if(finished){
    text($('win-time'),formatTime(getElapsed()));text($('win-xp'),state.xp);text($('win-text'),'You have rebuilt all 25 districts of Sri Lanka. Your 50 XP completion bonus is included.');
    event('ayubowan:puzzle-complete',{placed:25,xpDelta:50,totalXP:state.xp,seconds:Math.floor(getElapsed()),difficulty:state.mode,hints:state.hinted.size});
  }
  // A reward uses precisely the same artwork and facts as revisiting the
  // district. When the last piece is placed, show completion after dismissal.
  pendingReward={finished};
  showReference(d,e,earned);
}
function placeSelected(targetId,e){
  // Only unplaced regions are legal placement targets. Clicking a placed
  // piece is handled by bindPiecePreview, not by placement or drag logic.
  if(state.placed.has(targetId)||!state.selected)return false;
  if(targetId===state.selected){correct(targetId,e);return true;}
  const p=paths[targetId];if(p){p.classList.remove('slp-wrong');void p.getBoundingClientRect();p.classList.add('slp-wrong');setTimeout(()=>p.classList.remove('slp-wrong'),450);}
  status('Not quite — try a different location for '+byId[state.selected].name+'.');return false;
}
function targetAt(x,y,forgiving=false){
  let el=document.elementFromPoint(x,y);
  if(el){let p=el.closest?.('.slp-target');if(p&&map.contains(p))return p.dataset.id;}
  // Small island areas can be hard to hit; use true point-in-path when needed.
  const rect=map.getBoundingClientRect();if(x<rect.left-20||x>rect.right+20||y<rect.top-20||y>rect.bottom+20)return null;
  const ctm=map.getScreenCTM();if(!ctm)return null;
  const inv=ctm.inverse();
  const checkPt=(px,py)=>{
    let pt=map.createSVGPoint();pt.x=px;pt.y=py;pt=pt.matrixTransform(inv);
    if(state.selected&&paths[state.selected]?.isPointInFill?.(pt))return state.selected;
    for(const d of list){if(paths[d.id]?.isPointInFill?.(pt))return d.id}
    return null;
  };
  const direct=checkPt(x,y);
  if(direct)return direct;
  if(forgiving){
    for(const [ox,oy] of [[0,-14],[0,14],[-14,0],[14,0],[-10,-10],[10,-10],[-10,10],[10,10]]){
      const hit=checkPt(x+ox,y+oy);
      if(hit&&hit===state.selected)return hit;
    }
  }
  return null;
}
function updateHover(id){if(activeHover&&paths[activeHover])paths[activeHover].classList.remove('slp-over');activeHover=id;if(id&&paths[id])paths[id].classList.add('slp-over')}
function clearDragHold(){if(drag?.holdTimer){clearTimeout(drag.holdTimer);drag.holdTimer=0;}}
function activateDrag(clientX,clientY){
  if(!drag||drag.moved)return;
  clearDragHold();
  cancelPieceClick();
  drag.moved=true;
  select(drag.id);
  drag.btn.classList.add('slp-lifting');
  if(drag.isTouch){
    root.classList.add('slp-dragging-touch');
    try{drag.btn.setPointerCapture(drag.pointerId);}catch{}
  }
  drag.ghost=document.createElement('div');
  drag.ghost.className='slp-drag-ghost';
  drag.ghost.append(makePreview(byId[drag.id]));
  root.append(drag.ghost);
  const gy=clientY+(drag.isTouch?-42:0);
  drag.ghost.style.left=clientX+'px';
  drag.ghost.style.top=gy+'px';
  updateHover(targetAt(clientX,gy,drag.isTouch));
}
function beginDrag(e,id,btn){
  if(e.button!==0&&e.pointerType==='mouse')return;
  if(state.placed.has(id))return;
  const isTouch=e.pointerType==='touch';
  drag={id,x:e.clientX,y:e.clientY,curX:e.clientX,curY:e.clientY,pointerId:e.pointerId,btn,isTouch,moved:false,scrolling:false,ghost:null,holdTimer:0};
  if(isTouch){
    // Brief hold lifts the piece immediately; swiping left toward the map also lifts immediately.
    drag.holdTimer=setTimeout(()=>{if(drag&&!drag.moved&&!drag.scrolling)activateDrag(drag.curX,drag.curY);},170);
  }else{
    try{btn.setPointerCapture(e.pointerId)}catch{}
  }
}
function moveDrag(e){
  if(!drag||e.pointerId!==drag.pointerId)return;
  drag.curX=e.clientX;drag.curY=e.clientY;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,dist=Math.hypot(dx,dy);
  if(drag.isTouch&&!drag.moved){
    if(drag.scrolling)return;
    if(dist<8)return;
    // Vertical swipe inside tray = scroll piece list naturally
    if(Math.abs(dy)>Math.abs(dx)*1.2){
      clearDragHold();drag.scrolling=true;return;
    }
    // Horizontal/diagonal swipe out of tray onto map = drag piece!
    activateDrag(e.clientX,e.clientY);
  }else if(!drag.moved){
    if(dist<7)return;
    activateDrag(e.clientX,e.clientY);
  }
  if(drag.moved){
    if(e.cancelable)e.preventDefault();
    const gy=e.clientY+(drag.isTouch?-42:0);
    drag.ghost.style.left=e.clientX+'px';
    drag.ghost.style.top=gy+'px';
    updateHover(targetAt(e.clientX,gy,drag.isTouch));
  }
}
function endDrag(e,cancel=false){
  if(!drag||e.pointerId!==drag.pointerId)return;
  clearDragHold();
  let previous=drag;drag=null;
  previous.ghost?.remove();
  previous.btn?.classList.remove('slp-lifting');
  root.classList.remove('slp-dragging-touch');
  updateHover(null);
  try{previous.btn.releasePointerCapture(e.pointerId)}catch{}
  if(cancel)return;
  if(previous.moved){
    lastDragClick={id:previous.id,time:performance.now()};
    const dropY=e.clientY+(previous.isTouch?-42:0);
    const id=targetAt(e.clientX,dropY,previous.isTouch);
    if(id)placeSelected(id,e);
    else status('Drop '+byId[previous.id].name+' onto the map, or tap its matching area.');
  }
}
root.addEventListener('pointermove',moveDrag,{passive:false});
root.addEventListener('touchmove',e=>{if(drag?.moved&&e.cancelable)e.preventDefault();},{passive:false});
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',e=>endDrag(e,true));
function hint(){if(state.completed)return;if(!state.selected){const next=state.order.find(k=>!state.placed.has(k));if(next)select(next);}if(!state.selected)return;clearHint();const d=byId[state.selected];state.hinted.add(d.id);paths[d.id].classList.add('slp-highlight');status('Look for the glowing outline of '+d.name+'. This piece will earn 8 XP.');hintTimeout=setTimeout(clearHint,6500);save();}
function setMode(mode){state.mode=modes.includes(mode)?mode:'explorer';board.dataset.mode=state.mode;$('mode').value=state.mode;save();}
function reset(){cancelPieceClick();pendingReward=null;closeReference();pauseTimer();clearHint();state.placed.clear();state.hinted.clear();state.selected=null;state.xp=0;state.elapsed=0;state.started=null;state.completed=false;state.reference=false;board.classList.remove('slp-show-reference');$('reference').setAttribute('aria-pressed','false');state.order=shuffle(list.map(d=>d.id));$('search').value='';syncMap();renderTray();renderSelection();syncStats();status('Select or drag a district from the tray, then place it on the map.');save();}
restore();makeMap();setMode(state.mode);syncMap();renderTray();renderSelection();syncStats();soundUI();
root.addEventListener('pointerdown',e=>{root.dataset.input='pointer';unlockSound();},{passive:true,capture:true});
root.addEventListener('keydown',e=>{root.dataset.input='keyboard';unlockSound();},true);
$('sound').addEventListener('click',()=>{state.sound=!state.sound;soundUI();if(state.sound)unlockSound();save();});
$('search').addEventListener('input',renderTray);
$('shuffle').addEventListener('click',()=>{state.order=shuffle(state.order);renderTray();save();status('Pieces shuffled.');});
$('hint').addEventListener('click',hint);
$('reference').addEventListener('click',()=>{cancelPieceClick();state.reference=!state.reference;if(!state.reference)closeReference();board.classList.toggle('slp-show-reference',state.reference);$('reference').setAttribute('aria-pressed',String(state.reference));syncMap();status(state.reference?(state.mode==='master'?'Reference on — study individual pieces. Master artwork reveals only on placement.':'Reference on — double-click unplaced pieces or click placed districts to explore.'):'Reference off — click placed districts to explore their fun facts.');});
$('mode').addEventListener('change',()=>{setMode($('mode').value);status({explorer:'Explorer mode: district outlines without names.',master:'Master mode: artwork appears only when a district is placed.'}[state.mode]);});
$('reset').addEventListener('click',()=>{if(state.placed.size||state.selected||state.elapsed)$('confirm').showModal();else reset()});
$('restart-confirm').addEventListener('click',()=>{$('confirm').close();reset()});
$('play-again').addEventListener('click',()=>{$('win').close();reset()});
$('help-btn').addEventListener('click',e=>{e.preventDefault();$('instructions').showModal()});
root.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.close).close()));
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseTimer();save();}else if(state.placed.size&&!state.completed)startTimer();});
window.addEventListener('pagehide',()=>{pauseTimer();save()});
setInterval(()=>{text($('timer'),formatTime(getElapsed()));if(state.started!==null)save();},1000);
})();
