(() => {
"use strict";
const data=window.WORD_EXPRESS_DATA;
const $=id=>document.getElementById(id);
const root=$("we-app"), modal=$("modal");
const key="ayubowan-word-express-v1";
const initial={tickets:0,unlocked:0,station:0,mode:"builder",counts:{},sound:true,owned:["original"],engine:"original"};
let state={...initial,counts:{},owned:["original"]};
try{
 const saved=JSON.parse(localStorage.getItem(key)||"null");
 if(saved&&typeof saved==="object"){
   state={...state,...saved};
   state.tickets=Math.max(0,Math.floor(Number(state.tickets)||0));
   state.unlocked=Math.max(0,Math.min(5,Math.floor(Number(state.unlocked)||0)));
   state.station=Math.max(0,Math.min(state.unlocked,Math.floor(Number(state.station)||0)));
   if(!data.modes.some(m=>m.id===state.mode))state.mode="builder";
   if(!state.counts||typeof state.counts!=="object")state.counts={};
   state.owned=Array.isArray(state.owned)?["original",...state.owned.filter(id=>data.engines.some(e=>e.id===id))]:["original"];
   if(!state.owned.includes(state.engine))state.engine="original";
 }
}catch(_){}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch(_){}};
const progressKey=()=>state.mode+"-"+state.station;
const count=()=>Math.min(5,Math.max(0,Math.floor(Number(state.counts[progressKey()])||0)));
let word, solution=[], fixed=[], choices=[], activeIndex=0, solved=false, busy=false, hintUsed=false, stationPhase=null, timer, toastTimer, audioCtx, utterance, speechTimer;
const reducedMotion=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mode=()=>data.modes.find(x=>x.id===state.mode);
const station=()=>data.stations[state.station];
// The six full-resolution scenic paintings are shared by the window and route thumbnails.
const BACKDROPS=[
 "assets/station-colombo.webp","assets/station-kandy.webp","assets/station-nanu-oya.webp",
 "assets/station-ella.webp","assets/station-galle.webp","assets/station-anuradhapura.webp"
];


function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el}
function showToast(message){$("toast").textContent=message;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),3200)}
function feedback(message,type=""){const el=$("feedback");el.textContent=message;el.className=type}
function dispatch(name,detail){root.dispatchEvent(new CustomEvent("ayubowan:word-express-"+name,{bubbles:true,detail}))}
function setHeader(){ 
 $("tickets").textContent=state.tickets;
 $("sound-btn").classList.toggle("off",!state.sound);
 $("sound-btn").setAttribute("aria-label",state.sound?"Mute sounds":"Enable sounds");
 $("sound-btn").setAttribute("aria-pressed",String(!state.sound));
 $("sound-btn").querySelector("span").textContent=state.sound?"♫":"♩";
 const engine=data.engines.find(e=>e.id===state.engine)||data.engines[0];
 $("engine").style.setProperty("--engine-filter",engine.filter);
}
function renderRoute(){
 const stationBox=$("stations");stationBox.replaceChildren();
 const unlockedCount=state.unlocked+1;
 $("route-open-count").textContent=unlockedCount+" / "+data.stations.length+" unlocked";
 $("route-progress-fill").style.width=(unlockedCount/data.stations.length*100)+"%";
 data.stations.forEach((item,i)=>{
  const unlocked=i<=state.unlocked,current=i===state.station,completed=(Number(state.counts[state.mode+"-"+i])||0)>=5;
  const btn=element("button","station-stop"+(unlocked?" unlocked":"")+(current?" active":"")+(completed?" completed":""));
  btn.type="button";btn.disabled=!unlocked;
  btn.title=unlocked?item.name+" · "+item.theme:"Complete the previous station to unlock "+item.name;
  btn.setAttribute("aria-label",btn.title+(current?" · Current station":completed?" · Completed":""));
  if(current)btn.setAttribute("aria-current","step");
  const thumb=element("span","stop-image");thumb.style.backgroundImage="url("+JSON.stringify(BACKDROPS[item.scene])+")";
  const disc=element("span","stop-disc",current?"✦":completed?"✓":unlocked?"↗":"🔒");disc.setAttribute("aria-hidden","true");
  const label=element("span","stop-state",current?"Here":completed?"Complete":unlocked?"Unlocked":"Locked");thumb.append(disc,label);
  const names=element("span","stop-names");
  const si=element("span","stop-si",item.si);si.lang="si";
  names.append(element("span","stop-name",item.name),si);
  btn.append(thumb,names);
  btn.addEventListener("click",()=>{
   if(busy)return;if(i===state.station&&!solved){$("scene").scrollIntoView({block:"nearest",behavior:reducedMotion()?"auto":"smooth"});return}
   state.station=i;if(count()===5)state.counts[progressKey()]=0;save();startRound();
   $("scene").scrollIntoView({block:"nearest",behavior:reducedMotion()?"auto":"smooth"})
  });
  stationBox.append(btn)
 });
 $("route-count").textContent=(state.station+1)+" / "+data.stations.length;
 const s=station();$("station-si").textContent=s.si;$("station-name").textContent=s.name;$("station-theme").textContent=s.theme;
 $("scene-station").lastChild.textContent=" "+s.name+" station";
 setBackdrop($("scene-bg"),s);
 updateDeliveries();
}
function setBackdrop(bg,s){
 bg.style.backgroundImage="url("+JSON.stringify(BACKDROPS[s.scene])+")";
 bg.style.backgroundPosition="50% 53%";
}
function updateDeliveries(){
 const n=count();$("delivery-num").textContent=n+" / 5";
 const p=$("cargo-progress");p.replaceChildren();
 for(let i=0;i<5;i++){const piece=element("span","progress-piece"+(i<n?" done":""),i<n?"":"·");piece.setAttribute("aria-label",i<n?station().words[i][1]+" delivered":"Waiting");if(i<n){const sprite=element("span","delivered-cargo");spriteArt(sprite,station().words[i][3]);piece.append(sprite)}p.append(piece)}
}
function setupModes(){
 const sel=$("mode-select");data.modes.forEach(m=>{const opt=element("option","",m.name);opt.value=m.id;sel.append(opt)});
 sel.value=state.mode;
 sel.addEventListener("change",()=>{state.mode=sel.value;if(count()===5)state.counts[progressKey()]=0;save();startRound()})
}
function renderMode(){
 const m=mode();$("age-tag").textContent=m.age;$("mode-desc").textContent=m.desc;$("mode-select").value=m.id;
 const descriptions={
 builder:["Connect the carriages","Tap or drag the letters in order.","Build the Sinhala word from left to right. The glowing freight car is next."],
 master:["Build a sentence","Put the Sinhala words in the right order.","Read the English sentence and arrange the Sinhala words."]
 };
 const d=descriptions[state.mode];$("dock-heading").textContent=d[0];$("dock-instructions").textContent=d[1];$("mission-tip").textContent=d[2]
}
function voice(){
 if(!("speechSynthesis" in window))return null;
 try{return speechSynthesis.getVoices().find(v=>/^si([_-]|$)/i.test(v.lang))||null}catch(_){return null}
}
function speechAvailable(){return typeof window.AYUBOWAN_SINHALA_SPEAK==="function"||!!voice()}
function playSpeech(text,explicit=false){
 if(!explicit&&!state.sound)return false;
 // Optional host-app integration: pass an async Sinhala audio provider before game.js loads.
 if(typeof window.AYUBOWAN_SINHALA_SPEAK==="function"){
  try{Promise.resolve(window.AYUBOWAN_SINHALA_SPEAK(text,{language:"si-LK",rate:.78})).catch(()=>{if(explicit)showToast("Sinhala audio could not play. Use the English clue.")});return true}catch(_){if(explicit)showToast("Sinhala audio could not play. Use the English clue.");return false}
 }
 const v=voice();if(!v){if(explicit)showToast("Sinhala speech is not installed on this device. You can still play using the English clue.");return false}
 try{speechSynthesis.cancel();utterance=new SpeechSynthesisUtterance(text);utterance.voice=v;utterance.lang=v.lang||"si-LK";utterance.rate=.78;utterance.pitch=1;utterance.onerror=e=>{if(e.error!=="interrupted"&&e.error!=="canceled"){if(explicit)showToast("Sinhala speech is unavailable. Use the English clue.")}};speechSynthesis.speak(utterance);return true}catch(_){if(explicit)showToast("Sinhala speech is unavailable on this device.");return false}
}
function sound(type){
 if(!state.sound)return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  audioCtx ||= new C();if(audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
  const t=audioCtx.currentTime;
  const note=(freq,at,len=.18,shape="sine",gain=.07,glide=null)=>{
   const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=shape;o.frequency.setValueAtTime(freq,t+at);
   if(glide)o.frequency.exponentialRampToValueAtTime(glide,t+at+len);
   g.gain.setValueAtTime(.001,t+at);g.gain.exponentialRampToValueAtTime(gain,t+at+.018);g.gain.exponentialRampToValueAtTime(.001,t+at+len);o.connect(g);g.connect(audioCtx.destination);o.start(t+at);o.stop(t+at+len+.02)
  };
  if(type==="fit"){note(660,0,.13,"sine",.10);note(880,.08,.22,"sine",.075)}
  if(type==="wrong"){note(160,0,.12,"triangle",.05,120)}
  if(type==="station"){[523,659,784,1047,784,1047,1319].forEach((f,i)=>note(f,i*.12,.27,"triangle",.078));[523,659,784,1047].forEach(f=>note(f,.93,.66,"sine",.035))}
  if(type==="parade"){note(495,0,.75,"sine",.09,610);note(740,.04,.68,"sine",.035,855);for(let i=0;i<12;i++)note(i%2?88:106,.85+i*.30,.14,"triangle",.027,65)}
  if(type==="arrival"){for(let i=0;i<5;i++)note(95, i*.24,.12,"triangle",.025,63);note(510,.12,.24,"sine",.06,595);note(690,.15,.21,"sine",.025,790)}
  if(type==="journey"){[523,659,784,1047].forEach((f,i)=>note(f,i*.10,.26,"triangle",.08));note(600,.52,.45,"sine",.09,680);note(840,.55,.40,"sine",.05,920);note(600,1.04,.7,"sine",.09,685);note(840,1.07,.62,"sine",.04,910);
     // Soft rhythmic wheel chuffs as the model train departs.
     for(let i=0;i<5;i++)note(105,1.48+i*.17,.09,"triangle",.025,68);
  }
 }catch(_){}
}
function spriteArt(art,id){art.classList.toggle("sheet2",id>=16);const p=id%16;art.style.backgroundPosition=(p%4)*(100/3)+"% "+Math.floor(p/4)*(100/3)+"%"}
function setArt(id,english){
 const art=$("clue-art");art.className="clue-art";spriteArt(art,id);art.setAttribute("aria-label",english)
}
function renderClue(){
 const [si,english,units,img,sentence,translation]=word;
 setArt(img,english);$("clue-si").hidden=true;$("clue-kicker").textContent="TODAY'S CARGO";
 $("clue-title").textContent=english;$("clue-subtitle").textContent="Build the Sinhala word!";
 if(state.mode==="master"){$("clue-kicker").textContent="SENTENCE CHALLENGE";$("clue-title").textContent=translation;$("clue-title").style.fontSize="clamp(17px,2.3vw,25px)";$("clue-subtitle").textContent="Arrange the Sinhala sentence."}
 else $("clue-title").style.removeProperty("font-size")
}
function createCar(index,value){
 const button=element("button","carriage"+(state.mode==="master"?" word-car":"")+(fixed[index]?" filled":""));
 button.type="button";button.dataset.index=index;
 button.setAttribute("aria-label",fixed[index]?"Carriage "+(index+1)+": "+value:"Empty carriage "+(index+1));
 const body=element("div","carriage-body"),label=element("span","carriage-label",fixed[index]?value:"?");label.lang="si";
 body.append(label);button.append(body,element("i","wheel left"),element("i","wheel right"));
 button.addEventListener("dragover",e=>{if(!solved&&!fixed[index]){e.preventDefault();e.dataTransfer.dropEffect="move"}});
 button.addEventListener("drop",e=>{e.preventDefault();const id=Number(e.dataTransfer.getData("text/plain"));if(Number.isInteger(id))attempt(id,index)});
 button.addEventListener("click",()=>{if(!solved&&!fixed[index])feedback("Choose a carriage from the loading dock.")});
 return button
}
function renderTrain(){
 const el=$("carriages");el.replaceChildren();
 solution.forEach((v,i)=>el.append(createCar(i,v)));
 highlightTarget()
}
function highlightTarget(){
 activeIndex=fixed.indexOf(false);
 $("carriages").querySelectorAll(".carriage").forEach((e,i)=>e.classList.toggle("target",i===activeIndex&&!solved))
}
function renderChoices(){
 const el=$("choices");el.replaceChildren();choices.forEach((item,i)=>{
  const btn=element("button","choice"+(state.mode==="master"?" word-choice":""));btn.type="button";btn.draggable=true;btn.dataset.choice=i;btn.setAttribute("aria-label","Carriage "+item.text);btn.lang="si";
  const filters=["none","hue-rotate(72deg) saturate(.8)","hue-rotate(160deg) saturate(.8)","hue-rotate(320deg)","hue-rotate(230deg) saturate(.8)"];btn.style.setProperty("--wagon-filter",filters[i%filters.length]);
  btn.append(element("span","mini-car",item.text),element("i","wheel left"),element("i","wheel right"));
  // Native desktop drag-and-drop; tapping/clicking works on all devices.
  btn.addEventListener("dragstart",e=>{if(item.used||busy||solved){e.preventDefault();return}e.dataTransfer.setData("text/plain",String(i));e.dataTransfer.effectAllowed="move"});
  btn.addEventListener("click",()=>attempt(i,activeIndex));
  el.append(btn)
 })
}
function startRound(animateArrival=false){
 clearTimeout(timer);clearTimeout(speechTimer);if("speechSynthesis" in window)try{speechSynthesis.cancel()}catch(_){}
 if(count()===5)state.counts[progressKey()]=0;
 const arriving=animateArrival&&!reducedMotion();
 solved=false;busy=arriving;hintUsed=false;stationPhase=null;
 $("station-celebration").hidden=true;
 $("scene-bg-next").hidden=true;
 $("mode-select").disabled=false;
 $("replay-audio").disabled=false;
 $("scene").classList.remove("departing","resetting","arriving","station-parade","station-fading","station-celebrating");
 if(arriving)$("scene").classList.add("arriving");$("journey-badge").hidden=true;$("next-btn").hidden=true;$("hint-btn").disabled=false;$("hint-btn").style.opacity="1";$("scene-status").textContent="";
 word=station().words[count()];
 if(state.mode==="master")solution=word[4].replace(/[.!?]$/,"").split(/\s+/);
 else solution=word[2].slice();
 fixed=solution.map(()=>false);
 const answers=solution.filter((_,i)=>!fixed[i]);
 let distractors;
 if(state.mode==="master"){
   const sentenceWords=data.stations.flatMap(s=>s.words.flatMap(w=>w[4].replace(/[.!?]$/,"").split(/\s+/)));
   distractors=shuffle([...new Set(sentenceWords)].filter(x=>!solution.includes(x))).slice(0,2)
 }else{
   const n=Math.max(2,5-answers.length);
   distractors=shuffle(data.decoys.filter(d=>!solution.includes(d))).slice(0,n)
 }
 choices=shuffle([...answers,...distractors]).map(text=>({text,used:false}));
 renderRoute();renderMode();renderClue();renderTrain();renderChoices();setHeader();
 const ready=()=>{
  busy=false;$("scene").classList.remove("arriving");
  $("choices").querySelectorAll("button").forEach(b=>b.disabled=false);
  $("hint-btn").disabled=false;$("hint-btn").style.opacity="1";
  $("scene-status").textContent="";feedback("The train is waiting for its cargo!");
 };
 if(arriving){
  $("choices").querySelectorAll("button").forEach(b=>b.disabled=true);
  $("hint-btn").disabled=true;$("hint-btn").style.opacity=".5";
  $("scene-status").textContent="Approaching the station…";
  feedback("Your next train is arriving…");
  sound("arrival");timer=setTimeout(ready,1660)
 }else ready();
 save();
}
function attempt(id,target){
 if(solved||busy||!Number.isInteger(id)||!choices[id]||choices[id].used)return;
 const item=choices[id],choiceBtn=$("choices").querySelector('[data-choice="'+id+'"]');
 if(target!==activeIndex||item.text!==solution[activeIndex]){
  const car=$("carriages").querySelector('[data-index="'+activeIndex+'"]');
  [choiceBtn,car].forEach(el=>{if(!el)return;el.classList.remove("shake","wrong");void el.offsetWidth;el.classList.add(el===car?"wrong":"shake")});
  sound("wrong");feedback(target!==activeIndex?"Connect the glowing carriage first!":"Not quite. Try another carriage!","try");return
 }
 item.used=true;fixed[activeIndex]=true;choiceBtn.disabled=true;choiceBtn.classList.add("used");choiceBtn.draggable=false;
 const car=$("carriages").querySelector('[data-index="'+activeIndex+'"]');car.classList.add("filled");car.querySelector(".carriage-label").textContent=item.text;
 car.setAttribute("aria-label","Filled carriage "+(activeIndex+1)+": "+item.text);
 car.animate?.([{transform:"translateX(0)"},{transform:"translateX(-2px)"},{transform:"translateX(0)"}],{duration:reducedMotion()?1:200,easing:"ease-out"});
 document.querySelectorAll(".choice.hinted").forEach(el=>el.classList.remove("hinted"));
 sound("fit");highlightTarget();feedback("Great connection!","success");
 if(fixed.every(Boolean))completeRound()
}
function completeRound(){
 solved=true;busy=true;const currentStation=state.station,currentMode=state.mode;
 const n=count()+1;state.counts[progressKey()]=n;let reward=hintUsed?8:10;
 const stationComplete=n===5;
 if(stationComplete){reward+=25;if(state.station<5)state.unlocked=Math.max(state.unlocked,state.station+1)}
 state.tickets+=reward;save();setHeader();updateDeliveries();renderRoute();
 $("choices").querySelectorAll("button").forEach(b=>b.disabled=true);$("hint-btn").disabled=true;$("hint-btn").style.opacity=".5";
 $("clue-si").textContent=state.mode==="master"?word[4]:word[0];$("clue-si").hidden=false;
 $("scene-status").textContent=stationComplete?"Station delivered!":"Excellent! All aboard!";
 const cargo=element("span","loaded-cargo");spriteArt(cargo,word[3]);cargo.setAttribute("aria-label",word[1]+" loaded");$("carriages").lastElementChild.append(cargo);
 feedback(stationComplete?"Five deliveries complete! +25 station bonus.":"Well done! Your cargo is ready to go.","success");
 $("reward-title").textContent=stationComplete?"Station complete!":"All aboard!";
 $("reward-caption").textContent="+"+reward+" golden tickets";
 sound(stationComplete?"station":"journey");if(state.sound&&speechAvailable())speechTimer=setTimeout(()=>playSpeech(state.mode==="master"?word[4]:word[0]),330);
 dispatch("delivery",{station:station().name,mode:state.mode,word:word[0],tickets:reward,stationComplete,usedHint:hintUsed});
 if(stationComplete){
  dispatch("station-complete",{station:station().name,mode:state.mode,tickets:state.tickets});
  stationPhase="loading";
  $("mode-select").disabled=true;
  $("replay-audio").disabled=true;
  timer=setTimeout(()=>{if(solved&&state.station===currentStation&&state.mode===currentMode)showStationCelebration(currentStation)},reducedMotion()?20:550);
  return;
 }
 const startDepart=()=>{if(!solved||state.station!==currentStation||state.mode!==currentMode)return;$("scene").classList.add("departing");timer=setTimeout(finish, reducedMotion()?20:2450)};
 const finish=()=>{if(!solved||state.station!==currentStation||state.mode!==currentMode)return;busy=false;$("journey-badge").hidden=false;$("scene-status").textContent="";
  const next=$("next-btn");next.hidden=false;next.replaceChildren(document.createTextNode(stationComplete?(state.station<5?"Next station":"Finish journey"):"Next delivery"),element("span","","→"));
 };
 timer=setTimeout(startDepart,reducedMotion()?20:700);
}
/* Station finale: acknowledge the five learned items, roll an entire cargo
   convoy across the old station, then crossfade into the next station. */
function showStationCelebration(completed){
 if(stationPhase!=="loading")return;
 stationPhase="celebrating";
 const s=data.stations[completed];
 $("scene").classList.add("station-celebrating");
 $("scene-status").textContent="";
 $("celebration-description").textContent=s.name+" station complete!";
 const list=$("celebration-cargo-list");list.replaceChildren();
 s.words.forEach(w=>{
  const item=element("div","celebration-cargo-item");
  const art=element("span","celebration-cargo-art");spriteArt(art,w[3]);art.setAttribute("role","img");art.setAttribute("aria-label",w[1]);
  const caption=element("span","celebration-cargo-word",w[0]);caption.lang="si";caption.title=w[1];
  item.append(art,caption);list.append(item)
 });
 const nextName=completed<data.stations.length-1?data.stations[completed+1].name:null;
 const btn=$("celebration-continue");
 btn.replaceChildren(document.createTextNode(nextName?"On to "+nextName:"Celebrate the journey"),element("span",""," →"));
 btn.onclick=()=>stationParade(completed);
 $("station-celebration").hidden=false;
 $("station-celebration").scrollIntoView({block:"nearest",behavior:reducedMotion()?"auto":"smooth"});
 feedback("Congratulations! All five cargo items collected.","success");
 timer=setTimeout(()=>stationParade(completed),4500)
}
function renderConvoy(completed){
 const el=$("carriages");el.replaceChildren();
 data.stations[completed].words.forEach((w,i)=>{
  const car=element("div","carriage filled cargo-wagon");
  car.dataset.cargo=String(w[3]);
  car.setAttribute("role","img");car.setAttribute("aria-label",w[1]+" · "+w[0]);
  const body=element("div","carriage-body"),label=element("span","carriage-label",w[0]);label.lang="si";body.append(label);
  const art=element("span","convoy-cargo");spriteArt(art,w[3]);art.setAttribute("aria-hidden","true");
  car.append(body,element("i","wheel left"),element("i","wheel right"),art);el.append(car)
 })
}
function stationParade(completed){
 if(stationPhase!=="celebrating"||state.station!==completed)return;
 clearTimeout(timer);stationPhase="parade";
 $("station-celebration").hidden=true;$("journey-badge").hidden=true;$("next-btn").hidden=true;
 $("scene").classList.remove("station-celebrating");
 $("scene").classList.add("station-parade");
 renderConvoy(completed);
 $("scene-status").textContent="All five cargo items aboard!";
 feedback("Your fully loaded train is leaving "+data.stations[completed].name+"…","success");
 sound("parade");
 timer=setTimeout(()=>{
  if(stationPhase!=="parade")return;
  if(completed<data.stations.length-1)fadeToStation(completed+1);
  else finishIsland()
 },reducedMotion()?450:5060)
}
function fadeToStation(destination){
 clearTimeout(timer);stationPhase="fading";busy=true;
 $("next-btn").hidden=true;$("journey-badge").hidden=true;
 $("mode-select").disabled=true;$("replay-audio").disabled=true;
 $("scene-status").textContent="Next stop: "+data.stations[destination].name;
 const incoming=$("scene-bg-next");setBackdrop(incoming,data.stations[destination]);incoming.hidden=false;
 $("scene").classList.add("station-fading");
 feedback("Welcome to "+data.stations[destination].name+"!","success");
 const begin=()=>{
  state.station=destination;if(count()===5)state.counts[progressKey()]=0;
  save();startRound(true);
 };
 timer=setTimeout(begin,reducedMotion()?30:1040)
}
function showIslandFinish(){
 const c=fillModal("You've crossed the island!","You have delivered all five cargo items at the final station. Keep exploring in different challenge modes or revisit any unlocked station.");
 const b=element("button","primary","Back to Colombo");b.addEventListener("click",()=>{closeModal();fadeToStation(0)});c.append(b);openModal()
}
function finishIsland(){
 stationPhase="finished";busy=false;
 $("mode-select").disabled=false;$("replay-audio").disabled=false;
 $("scene-status").textContent="Island journey complete!";
 $("reward-title").textContent="Island journey complete!";
 $("reward-caption").textContent="All 6 stations unlocked!";
 $("journey-badge").hidden=false;
 const next=$("next-btn");next.hidden=false;next.replaceChildren(document.createTextNode("Finish journey"),element("span","","→"));
 feedback("You've completed the island railway!","success");
 showIslandFinish()
}
function showHint(){
 if(solved||busy)return;const wanted=solution[activeIndex],id=choices.findIndex(c=>!c.used&&c.text===wanted);
 if(id>=0){hintUsed=true;const b=$("choices").querySelector('[data-choice="'+id+'"]');b.classList.add("hinted");b.focus({preventScroll:true});feedback("Try the glowing carriage. You've got this!");}
}
function openModal(){if(typeof modal.showModal==="function")modal.showModal();else modal.setAttribute("open","")}
function closeModal(){if(typeof modal.close==="function")modal.close();else modal.removeAttribute("open")}
function fillModal(title,description){const content=$("modal-content");content.replaceChildren(element("h2","",title),element("p","",description));return content}
function engineShed(){
 const content=fillModal("Engine shed","Use your golden tickets to unlock a new clay locomotive. You have "+state.tickets+" tickets.");
 const grid=element("div","shed-grid");
 data.engines.forEach(e=>{
  const card=element("div","engine-card"+(e.id===state.engine?" selected":""));
  const img=element("img");img.src="assets/locomotive.webp";img.alt=e.name;img.style.filter=e.filter;
  card.append(img,element("b","",e.name));
  const owned=state.owned.includes(e.id),active=state.engine===e.id;
  const b=element("button","primary",active?"Equipped":owned?"Choose engine":"Unlock · "+e.cost+" tickets");b.type="button";b.disabled=active||(!owned&&state.tickets<e.cost);
  b.addEventListener("click",()=>{if(!owned){if(state.tickets<e.cost)return;state.tickets-=e.cost;state.owned.push(e.id)}state.engine=e.id;save();setHeader();engineShed();sound("fit")});
  card.append(b,element("small","",active?"Ready for departure":owned?"Unlocked":state.tickets>=e.cost?"Ready to unlock":"Keep delivering words!"));grid.append(card)
 });
 content.append(grid);if(!modal.open)openModal()
}
function howTo(){
 const c=fillModal("All aboard the Word Express!","Help the locomotive deliver five cargo words at each station. Every correct carriage makes a happy sound.");
 const ol=element("ol");
 ["Choose a challenge for your age, then look at the cargo picture or listen to the Sinhala word.","Tap or drag the correct carriage from the loading dock onto the glowing spot on the train.","Complete the word to hear the train whistle, collect tickets, and send the locomotive on its journey.","Finish five deliveries to celebrate, send a train carrying all five cargo items, and travel automatically to the next station. Use tickets in the Engine shed to choose another train.","You can switch modes, revisit unlocked stations, and use hints whenever you need help."].forEach(t=>ol.append(element("li","",t)));c.append(ol,element("p","","Sinhala speech uses an installed Sinhala (si-LK) voice. When one is not available, the listening mode gives you an English clue instead."));openModal()
}
function nextArrival(destination){
 const begin=()=>{
  state.station=destination;
  if(count()===5)state.counts[progressKey()]=0;
  save();startRound(true);
 };
 if(reducedMotion()){begin();return}
 // Keep the departed train off screen, and animate the previous backdrop
 // back to its exact base size before presenting the next cargo and train.
 busy=true;$("next-btn").hidden=true;$("journey-badge").hidden=true;
 $("scene").classList.add("resetting");
 feedback("Getting the station ready for the next train…");
 timer=setTimeout(begin,760);
}
function nextRound(){
 if(!solved||busy)return;
 if(count()===5){
  if(state.station<5)fadeToStation(state.station+1);
  else showIslandFinish()
 }else nextArrival(state.station)
}
$("sound-btn").addEventListener("click",()=>{state.sound=!state.sound;if(!state.sound&&"speechSynthesis" in window)speechSynthesis.cancel();setHeader();save();if(state.sound)sound("fit")});
$("shed-btn").addEventListener("click",engineShed);$("how-btn").addEventListener("click",howTo);$("hint-btn").addEventListener("click",showHint);$("next-btn").addEventListener("click",nextRound);
$("replay-audio").addEventListener("click",()=>playSpeech(state.mode==="master"?word[4]:word[0],true));
modal.querySelector(".close-modal").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
// Roll the engine wheels according to CSS train travel rather than elapsed
// time: angle = distance / radius. The two drive wheels share a larger
// radius; the three small wheels rotate faster. Nothing runs while parked.
const engineSprite=$("engine"),movingTrain=$("train");
let wheelFrame=0,wheelSmallAngle=0,wheelDriveAngle=0,lastTravel=0;
function travelX(){
 const matrix=getComputedStyle(movingTrain).transform;
 return matrix==="none"?0:new DOMMatrixReadOnly(matrix).m41;
}
function renderWheelTravel(){
 const x=travelX(),width=engineSprite.offsetWidth,dx=x-lastTravel;
 lastTravel=x;
 if(width>0){
  wheelSmallAngle=(wheelSmallAngle+dx/(width*.055)*180/Math.PI)%360;
  wheelDriveAngle=(wheelDriveAngle+dx/(width*.101)*180/Math.PI)%360;
  engineSprite.style.setProperty("--small-wheel-angle",wheelSmallAngle+"deg");
  engineSprite.style.setProperty("--drive-wheel-angle",wheelDriveAngle+"deg");
 }
}
function rollWheels(){
 renderWheelTravel();wheelFrame=requestAnimationFrame(rollWheels);
}
function stopWheels(){
 cancelAnimationFrame(wheelFrame);wheelFrame=0;
 engineSprite.classList.remove("rolling");
}
const trainMotionNames=new Set(["arrive","depart","stationCargoCross"]);
movingTrain.addEventListener("animationstart",e=>{
 if(e.target!==movingTrain||!trainMotionNames.has(e.animationName)||reducedMotion())return;
 stopWheels();lastTravel=travelX();wheelSmallAngle=wheelDriveAngle=0;
 engineSprite.style.setProperty("--small-wheel-angle","0deg");
 engineSprite.style.setProperty("--drive-wheel-angle","0deg");
 engineSprite.classList.add("rolling");wheelFrame=requestAnimationFrame(rollWheels);
});
for(const event of ["animationend","animationcancel"]){
 movingTrain.addEventListener(event,e=>{
  if(e.target===movingTrain&&trainMotionNames.has(e.animationName))stopWheels();
 });
}
window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{if(e.matches)stopWheels()});

const sceneWindow=$("scene");
sceneWindow.addEventListener("pointermove",e=>{
 if(e.pointerType!=="mouse"||reducedMotion())return;
 const box=sceneWindow.getBoundingClientRect();
 sceneWindow.style.setProperty("--depth-x",((.5-(e.clientX-box.left)/box.width)*10).toFixed(2)+"px");
 sceneWindow.style.setProperty("--depth-y",((.5-(e.clientY-box.top)/box.height)*6).toFixed(2)+"px");
});
sceneWindow.addEventListener("pointerleave",()=>{sceneWindow.style.setProperty("--depth-x","0px");sceneWindow.style.setProperty("--depth-y","0px")});
setupModes();if(count()===5&&state.station<5&&state.unlocked>state.station)state.station++;startRound();
})();
