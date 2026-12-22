'use strict';
const $=q=>document.querySelector(q), el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const icons={
chevron:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',check:'<path d="m5 12 4 4L19 6"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2zM16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5v1h-3"/>',settings:'<path d="M8.83 4.28 L10.10 3.87 L10.21 1.55 L13.79 1.55 L13.90 3.87 L15.17 4.28 L15.22 4.29 L16.40 4.91 L18.12 3.34 L20.66 5.88 L19.09 7.60 L19.71 8.78 L19.72 8.83 L20.13 10.10 L22.45 10.21 L22.45 13.79 L20.13 13.90 L19.72 15.17 L19.71 15.22 L19.09 16.40 L20.66 18.12 L18.12 20.66 L16.40 19.09 L15.22 19.71 L15.17 19.72 L13.90 20.13 L13.79 22.45 L10.21 22.45 L10.10 20.13 L8.83 19.72 L8.78 19.71 L7.60 19.09 L5.88 20.66 L3.34 18.12 L4.91 16.40 L4.29 15.22 L4.28 15.17 L3.87 13.90 L1.55 13.79 L1.55 10.21 L3.87 10.10 L4.28 8.83 L4.29 8.78 L4.91 7.60 L3.34 5.88 L5.88 3.34 L7.60 4.91 L8.78 4.29 Z M12 8.5 A3.5 3.5 0 1 1 12 15.5 A3.5 3.5 0 1 1 12 8.5 Z" fill="currentColor" stroke="none" fill-rule="evenodd"/>',edit:'<path d="m4 20 1-5L16 4a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L9 19zM14 6l4 4"/>',trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6M14 10v6"/>',reset:'<path d="M4 10a8.5 8.5 0 1 1 2 8M4 4v6h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',bell:'<path d="M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 21h4"/>',shuffle:'<path d="M3 6h3c4 0 7 12 11 12h4M17 14l4 4-4 4M3 18h3c1.5 0 3-2 4-4M14 10c1-2 2-4 4-4h3M17 2l4 4-4 4"/>',palette:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/>',up:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/>',down:'<path d="M12 3v13m-5-5 5 5 5-5M4 15v6h16v-6"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'};
function icon(name){const s=el('span','icon');s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';return s}
document.querySelectorAll('[data-icon]').forEach(x=>x.replaceWith(icon(x.dataset.icon)));
function button(text,fn,{cls='action',glyph,aria}={}){const b=el('button',cls);b.type='button';if(glyph)b.append(icon(glyph));if(text)b.append(document.createTextNode(text));if(aria){b.setAttribute('aria-label',aria);b.title=aria}b.addEventListener('click',fn);return b}
function ib(glyph,aria,fn,danger=false){return button('',fn,{cls:'plain icon-btn'+(danger?' danger':''),glyph,aria})}
const themes={
fuji:{name:"Fuji ’82",bg:"#f8efe5",panel:"#fff7ed",surface:"#f0e2d4",line:"#d6c7b9",muted:"#766c61",accent:"#f8dfc7",ink:"#171713",colors:["#c90928","#ff4810","#ff8c09","#ffd14d","#ffb626","#ef202b"],bands:["#ffb326","#ff6512","#ed252c","#b20d2b"]},
heritage:{name:"Heritage",bg:"#e9e5d7",panel:"#f6f3e8",surface:"#e0decb",line:"#c8c7b2",muted:"#6b725e",accent:"#d5d9bb",ink:"#35432b",colors:["#4c603b","#85966b","#c5c6a0","#e1cf9e","#b97c49","#657951"],bands:["#b5b794","#87976c","#647b51","#405636"]},
swiss:{name:"Swiss",bg:"#f8f7f3",panel:"#fffefa",surface:"#eae9e3",line:"#ccccc3",muted:"#6c6d68",accent:"#e5e6f4",ink:"#171717",colors:["#d92727","#f6c82d","#245ec3","#ecece5","#f8b82d","#2856a9"],bands:["#f6c82d","#e72f31","#2761bd","#171717"]},
california:{name:"California ’75",bg:"#f4ebdc",panel:"#fff8ed",surface:"#e7ded0",line:"#d5c9b8",muted:"#6d7978",accent:"#ead8bb",ink:"#253f42",colors:["#db6437","#dfa638","#4e827d","#285b65","#e4c78c","#b64c36"],bands:["#e3b94e","#d8783c","#4e827d","#285b65"]},
studio:{name:"Studio",bg:"#f5f5f7",panel:"#ffffff",surface:"#e8e8ec",line:"#d4d4d9",muted:"#777780",accent:"#e8e8f3",ink:"#1d1d1f",colors:["#ff453a","#ff9f0a","#ffd60a","#30b46b","#327df5","#a05bea"],bands:["#ffd60a","#ff9f0a","#ff453a","#a05bea"]},
midnight:{name:"Midnight",dark:true,bg:"#212124",panel:"#2c2c30",surface:"#38383c",line:"#505055",muted:"#b7b7bf",accent:"#444449",ink:"#f5f5f7",colors:["#b84336","#d79535","#e9bc60","#507b79","#466a9c","#85569a"],bands:["#d79535","#b84336","#85569a","#466a9c"]},
nordic:{name:"Nordic",bg:"#e9f1f3",panel:"#f6fafb",surface:"#dde9ed",line:"#bdcfd5",muted:"#526b76",accent:"#c6dce1",ink:"#223f50",colors:["#284e67","#7097ad","#b5d4dd","#e1bd83","#598c91","#d68a74"],bands:["#c4dbe3","#78a4b7","#587d94","#284e67"]},
amalfi:{name:"Amalfi",bg:"#fbf1db",panel:"#fff9ec",surface:"#f0e2c6",line:"#d6c6a9",muted:"#736852",accent:"#f8dda0",ink:"#123f65",colors:["#285f92","#f2ca4e","#85bacc","#dd724a","#e9dbc0","#4b886b"],bands:["#f5cb4e","#eaa24a","#4e91b6","#255783"]},
kyoto:{name:"Kyoto",bg:"#f0eee3",panel:"#faf8ef",surface:"#e5e3d4",line:"#c9c8b7",muted:"#626d60",accent:"#d4e0c3",ink:"#334a42",colors:["#526f4d","#b4c797","#e7c8b6","#b86669","#dad7bf","#557888"],bands:["#dce1ba","#a9bd8f","#d99b95","#547367"]},
espresso:{name:"Espresso",bg:"#f4e8d8",panel:"#fff6e9",surface:"#e9d8c3",line:"#cdbba5",muted:"#795e4b",accent:"#e4c4a4",ink:"#53372b",colors:["#654234","#b7794f","#e1ac79","#f0d7b4","#8e6354","#a99275"],bands:["#e9c79d","#be8559","#936044","#674638"]},
riviera:{name:"Riviera",bg:"#e6f4f1",panel:"#f3fcfa",surface:"#d6ebe6",line:"#b4d2cc",muted:"#4e706d",accent:"#c2e3db",ink:"#164e51",colors:["#266f75","#70b6ab","#bddfcf","#f0ae80","#d76c5f","#efda9c"],bands:["#bce3d6","#63b8bd","#f0aa7e","#d76c5f"]},
bloom:{name:"Bloom",bg:"#f8eaf0",panel:"#fff5f9",surface:"#efdee6",line:"#ddc4d1",muted:"#785d70",accent:"#edcfdf",ink:"#523049",colors:["#92516f","#e59aab","#f1c8b1","#a69bd2","#789c89","#c76b86"],bands:["#f1bfd1","#c891c2","#a292c8","#92516f"]},
desert:{name:"Desert",bg:"#f6ecda",panel:"#fff7ea",surface:"#ecddc6",line:"#dbc8aa",muted:"#7a6950",accent:"#edcfab",ink:"#5a4032",colors:["#bd6544","#e1a66e","#eacb8f","#85997a","#567e7c","#994a3f"],bands:["#f0d395","#deaa72","#c97c54","#994a3f"]},
bordeaux:{name:"Bordeaux",bg:"#f4e9e9",panel:"#fff5f3",surface:"#eadbdc",line:"#d9c0c3",muted:"#77575e",accent:"#e8c5c6",ink:"#65283b",colors:["#8b344c","#ce707a","#edb8a8","#d2a35f","#889277","#b35762"],bands:["#edc3b4","#d49b7d","#bf6771","#8b344c"]},
pacific:{name:"Pacific",bg:"#e8eef8",panel:"#f5f8ff",surface:"#dae5f3",line:"#bdcde3",muted:"#556780",accent:"#c5dafa",ink:"#29436c",colors:["#2856a1","#488bd0","#8bc5e4","#c3d5f0","#d9b3d2","#5c999e"],bands:["#b2d8ea","#7aa9dc","#537fcb","#2856a1"]},
afterhours:{name:"After Hours",dark:true,bg:"#211f34",panel:"#302d47",surface:"#3a3654",line:"#514c6b",muted:"#c9c3d8",accent:"#484364",ink:"#f4ecff",colors:["#8c65bf","#df7dac","#e5b16b","#6c9ecc","#67afa4","#a887d2"],bands:["#e3aa75","#d77cb0","#a17bcd","#6d94cc"]}
};
const spinOptions={mechanical:'Mechanisch',drum:'Trommelwirbel',arcade:'Retro-Arcade',tension:'Spannung',wood:'Holzklack',metal:'Metallklick',pop:'Pop',digital:'Digital-Tick',off:'Aus'};
const endOptions={bell:'Glocke',ding:'Ding-Dong',fanfare:'Fanfare',arcade:'Retro-Arcade',marimba:'Marimba',gong:'Warmer Gong',chime:'Windspiel',spark:'Synth-Glanz',off:'Aus'};
const defaults={duration:3,spinSound:'mechanical',endSound:'bell',noRepeat:false,theme:'fuji'};
const KEY='turno-v1';
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const today=()=>{let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)),mod=(v,n)=>((v%n)+n)%n;
const samples=['Emma','Lukas','Mia','Ben','Sophie','Leon','Anna','Paul','Lina','Max','Jonas','Laura','Tim','Ella','Noah','Sara','Felix','Marie','Louis','Clara','David','Lea','Emil','Henry','Nora','Julian','Erik','Timo','Alina','Svea'];
function newClass(name,names=[]){const students=names.map(name=>({id:uid(),name,present:true}));return {id:uid(),name,students,order:shuffle(students.map(s=>s.id)),used:[],queue:[],day:today(),last:null,display:[],rotation:0}}
function initial(){const c=newClass('Beispielklasse',samples);return {version:1,classes:[c],active:c.id,settings:{...defaults}}}
function normalize(data){
 if(!data||typeof data!=='object'||!Array.isArray(data.classes))throw new Error('Die Datei enthält keine Turno-Datensicherung.');
 const settings={...defaults,...data.settings};delete settings.font;settings.duration=clamp(Number(settings.duration)||3,2,20);settings.noRepeat=!!settings.noRepeat;
 if(!Object.hasOwn(spinOptions,settings.spinSound))settings.spinSound=defaults.spinSound;if(!Object.hasOwn(endOptions,settings.endSound))settings.endSound=defaults.endSound;if(!Object.hasOwn(themes,settings.theme))settings.theme='fuji';
 const classes=data.classes.map(raw=>{
  if(!raw||typeof raw.name!=='string'||!raw.name.trim()||!Array.isArray(raw.students))throw new Error('Eine Klasse in der Datei ist ungültig.');
  let seen=new Set();const students=raw.students.map(s=>{if(!s||typeof s.name!=='string'||!s.name.trim())throw new Error('Ungültiger Schülername.');let id=typeof s.id==='string'&&!seen.has(s.id)?s.id:uid();seen.add(id);return {id,name:s.name.trim().slice(0,100),present:s.present!==false}});
  let ids=students.map(s=>s.id),idSet=new Set(ids),presentSet=new Set(students.filter(s=>s.present).map(s=>s.id));const cleanList=a=>Array.isArray(a)?[...new Set(a.filter(id=>idSet.has(id)))]:[];
  let order=cleanList(raw.order),included=new Set(order);order=order.concat(shuffle(ids.filter(id=>!included.has(id))));
  const c={id:typeof raw.id==='string'?raw.id:uid(),name:raw.name.trim().slice(0,80),students,order,used:cleanList(raw.used),queue:cleanList(raw.queue).filter(id=>presentSet.has(id)),day:raw.day||today(),last:ids.includes(raw.last)?raw.last:null,display:cleanList(raw.display),rotation:Number.isFinite(raw.rotation)?mod(raw.rotation,Math.PI*2):0};if(!c.display.includes(c.last))c.last=null;
  return c;
 });
 let seen=new Set();for(const c of classes){if(seen.has(c.id))c.id=uid();seen.add(c.id)}
 return {version:1,classes,active:classes.some(c=>c.id===data.active)?data.active:classes[0]?.id||null,settings};
}
function load(){try{const raw=localStorage.getItem(KEY);return raw?normalize(JSON.parse(raw)):initial()}catch(e){return initial()}}
let state=load(),spinning=false,currentIds=[],rot=0,toastTimer,dialogKind='',pendingEditor=null,modalReturn=null,dayCheck=today();
function cls(){return state.classes.find(c=>c.id===state.active)||null}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){toast('Speicher nicht verfügbar. Bitte Daten exportieren.')}}
function resetRound(c,{keepQueue=false}={}){if(!c)return;c.used=[];c.order=shuffle(c.students.map(s=>s.id));c.last=null;c.display=[];c.rotation=0;if(!keepQueue)c.queue=[];}
function setMultipleHits(allowed){const noRepeat=!allowed;if(state.settings.noRepeat===noRepeat)return;state.settings.noRepeat=noRepeat;for(const c of state.classes)resetRound(c);persist();render()}
function daily(){let changed=false;for(const c of state.classes){if(c.day!==today()){c.day=today();c.students.forEach(s=>s.present=true);resetRound(c);changed=true}}dayCheck=today();if(changed)persist();return changed}
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200)}
function currentTheme(){return themes[state.settings.theme]||themes.fuji}
function applyTheme(){const t=currentTheme();for(const k of ['bg','ink','panel','surface','line','muted','accent'])document.documentElement.style.setProperty('--'+k,t[k]);document.documentElement.style.setProperty('--primary',t.ink);document.documentElement.style.setProperty('--primaryText',contrast(t.ink));document.documentElement.style.colorScheme=t.dark?'dark':'light';document.querySelector('meta[name=theme-color]').content=t.bg;drawRibbons()}
function presentIds(c){if(!c)return [];const present=new Set(c.students.filter(s=>s.present).map(s=>s.id));return c.order.filter(id=>present.has(id))}
function eligible(c){const present=presentIds(c);if(!state.settings.noRepeat||!c)return present;const used=new Set(c.used);return present.filter(id=>!used.has(id))}
function eligibleOrNext(c){const e=eligible(c);return e.length?e:presentIds(c)}
// A class owns its ordered, explicitly targeted hits. Absent or deleted students cannot stay queued.
function pruneQueue(c){if(!c)return;const present=new Set(presentIds(c));c.queue=[...new Set((c.queue||[]).filter(id=>present.has(id)))];}
function toggleNextHit(c,id){if(!c||!presentIds(c).includes(id))return;pruneQueue(c);const i=c.queue.indexOf(id);if(i===-1)c.queue.push(id);else c.queue.splice(i,1);persist();}
function clearNextHits(c){if(!c)return;c.queue=[];persist();}

function nameOf(id,c=cls()){return c?.students.find(s=>s.id===id)?.name||''}
function clearResult(c){if(c){c.last=null;c.display=[];c.rotation=0}}
const wheel=$('#wheel'),ctx=wheel.getContext('2d'),TAU=Math.PI*2,center=500,rimR=494,faceR=445,markerR=470;
function contrast(hex){const n=parseInt(hex.slice(1),16),v=[n>>16,(n>>8)&255,n&255].map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]>.19?'#171713':'#fffaf3'}
function drawWheel(ids=currentIds,angle=rot){
 const ratio=Math.max(1,window.devicePixelRatio||1);let px=Math.max(600,Math.min(1800,Math.round(wheel.getBoundingClientRect().width*ratio)));if(wheel.width!==px){wheel.width=px;wheel.height=px}ctx.setTransform(px/1000,0,0,px/1000,0,0);ctx.clearRect(0,0,1000,1000);
 const t=currentTheme(), colors=t.colors,n=ids.length;
 ctx.save();ctx.translate(center,center);ctx.rotate(angle);
 ctx.beginPath();ctx.arc(0,0,rimR,0,TAU);ctx.fillStyle='#181714';ctx.fill();
 if(!n){ctx.beginPath();ctx.arc(0,0,faceR,0,TAU);ctx.fillStyle=t.surface;ctx.fill();ctx.restore();return}
 const a=TAU/n,names=new Map((cls()?.students||[]).map(s=>[s.id,s.name]));
 for(let i=0;i<n;i++){let middle=-Math.PI/2+i*a,start=middle-a/2,end=middle+a/2,ci=i%colors.length;if(n>1&&i===n-1&&ci===0)ci=colors.length-1;
 const color=colors[ci];ctx.fillStyle=color;ctx.beginPath();if(n===1){ctx.arc(0,0,faceR,0,TAU)}else{ctx.moveTo(0,0);ctx.arc(0,0,faceR,start,end+Math.min(.0007,a*.02));ctx.closePath()}ctx.fill();
 const name=names.get(ids[i])||'';ctx.save();ctx.rotate(middle);
 // All labels remain printed on the wheel: correctly oriented at 3 o'clock, inverted at 9.
 const textEnd=faceR-31,maxLen=textEnd-125;
 let size=clamp(n<=8?55: n<=16?45: 35,23,55);ctx.font='800 '+size+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
 let measured=ctx.measureText(name).width;
 // Fit both radial length and available wedge width at the inner edge.
 if(n<=30){while(size>17&&(measured>maxLen||(n>2&&size>2*(textEnd-measured)*Math.tan(a/2)*.80))){size--;ctx.font='800 '+size+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';measured=ctx.measureText(name).width}}
 else{ // Dense wheels must fit names in the narrower wedges, without a fixed minimum font size.
  const glyphRatio=measured/size,slope=2*Math.tan(a/2)*.80;
  size=Math.max(.01,Math.min(size,maxLen/Math.max(glyphRatio,.001),slope*textEnd/(1+slope*glyphRatio)));
  ctx.font='800 '+size+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
 }
 ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillStyle=contrast(color);ctx.fillText(name,textEnd,0,maxLen);ctx.restore();
 if(n>1){let b=end;ctx.fillStyle='#fff9ef';ctx.beginPath();ctx.arc(markerR*Math.cos(b),markerR*Math.sin(b),Math.min(n>22?8:10,markerR*Math.sin(a/2)*.72),0,TAU);ctx.fill()}
 }
 ctx.restore();
}
function drawRibbons(){const cv=$('#ribbons'),r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);cv.width=r.width*d;cv.height=r.height*d;const c=cv.getContext('2d');c.scale(d,d);const w=r.width,h=r.height;if(h>w){return}c.translate(0,-8);const t=currentTheme();let band=Math.max(13,h*.042);for(let i=0;i<t.bands.length;i++){let off=i*band;c.beginPath();c.moveTo(w*.44+off*.9,h+band+off);c.bezierCurveTo(w*.60+off*.25,h*.79+off,w*.73,h*.88+off,w*.83+off*.22,h*.85+off);c.bezierCurveTo(w*.93+off*.8,h*.82+off,w*.94+off*.5,h*.70+off,w+band,h*.55+off);c.lineTo(w+band,h+band);c.lineTo(w*.44+off*.9,h+band);c.closePath();c.fillStyle=t.bands[i];c.fill()}}
function displayWinnerName(name){return name.endsWith('.')?name:name+'.'}
function showResult(kind,name=''){$('#readyText').hidden=kind!=='ready';$('#dots').hidden=kind!=='spin';$('#winner').hidden=kind!=='winner';if(kind==='ready')$('#readyText').textContent=name||'Wer ist dran?';else if(kind==='winner'){$('#winnerName').textContent=displayWinnerName(name);fitWinner()}}
function fitWinner(){
 const e=$('#winnerName');e.style.fontSize='';if(!e.textContent||e.clientWidth<=0)return;
 const style=getComputedStyle(e),size=parseFloat(style.fontSize),spacing=parseFloat(style.letterSpacing)||0;
 const c=document.createElement('canvas').getContext('2d');
 c.font=style.fontWeight+' '+size+'px '+style.fontFamily;
 const width=c.measureText(e.textContent).width+Math.max(0,spacing)*Array.from(e.textContent).length;
 const available=e.clientWidth*.96;
 if(width>available)e.style.fontSize=Math.max(29,size*available/width)+'px';
}
function updateButtons(){let c=cls();$('#className').textContent=c?.name||'Klasse wählen';$('#classPicker').disabled=spinning;$('#attendanceBtn').disabled=spinning||!c;$('#settingsBtn').disabled=spinning;$('#resetBtn').hidden=!c||!state.settings.noRepeat;$('#resetBtn').disabled=spinning||!c||!state.settings.noRepeat;$('#spin').disabled=spinning||!presentIds(c).length}
function render(){const c=cls();daily();applyTheme();updateButtons();if(!c){currentIds=[];rot=0;showResult('ready','Klasse hinzufügen');drawWheel();return}
 if(c.last&&c.display.length&&c.students.some(s=>s.id===c.last&&s.present)&&c.display.every(id=>c.students.some(s=>s.id===id&&s.present))){currentIds=[...c.display];rot=c.rotation;showResult('winner',nameOf(c.last,c))}
 else{currentIds=eligibleOrNext(c);rot=0;showResult('ready',c.students.length===0?'Schüler hinzufügen':currentIds.length?'Wer ist dran?':'Niemand anwesend')}
 drawWheel();
}
let ac=null;function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}catch(e){return null}}
function note(freq,dur=.1,type='sine',amp=.13,delay=0,to=null){let a=audio();if(!a)return;let o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay;o.type=type;o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
function tick(type=state.settings.spinSound,index=0){if(type==='off')return;if(type==='mechanical'){note(1050,.035,'triangle',.075,0,190);note(210,.023,'square',.022)}else if(type==='drum'){note(140,.07,'triangle',.15,0,55)}else if(type==='arcade'){note([440,523,659,784][mod(index,4)],.055,'square',.045,0,250)}else if(type==='tension'){note([190,220,260,300][mod(index,4)],.09,'sine',.10,0,120)}
 else if(type==='wood'){note(620,.032,'sine',.085,0,210);note(1300,.018,'triangle',.022,0,600)}
 else if(type==='metal'){note(1560,.065,'sine',.048);note(2110,.038,'triangle',.025)}
 else if(type==='pop'){note(420,.065,'sine',.105,0,124)}
 else if(type==='digital'){note(850,.025,'square',.034);note(1280,.021,'sine',.035,.035)}}
function endTone(type=state.settings.endSound){if(type==='off')return;if(type==='bell'){note(880,.55,'sine',.17);note(1318,.4,'sine',.07,.02)}else if(type==='ding'){note(784,.3,'sine',.14);note(1047,.42,'sine',.14,.18)}else if(type==='fanfare'){[392,523,659,784].forEach((f,i)=>note(f,.25,'triangle',.09,i*.12))}else if(type==='arcade'){[523,659,784,1047].forEach((f,i)=>note(f,.12,'square',.055,i*.09))}
 else if(type==='marimba'){[523,659,784].forEach((f,i)=>{note(f,.24,'sine',.13,i*.11);note(f*3,.075,'sine',.025,i*.11)})}
 else if(type==='gong'){note(196,.85,'sine',.15);note(293.7,.64,'triangle',.055,.03);note(392,.47,'sine',.04)}
 else if(type==='chime'){[880,1174,1568].forEach((f,i)=>note(f,.5,'sine',.085,i*.13))}
 else if(type==='spark'){[392,587,784,1175].forEach((f,i)=>{note(f,.18,'triangle',.065,i*.085);note(f*2,.11,'sine',.022,i*.085)})}}
// A peg lifts the pointer smoothly before it passes and releases it afterwards.
function pointerTarget(rotation,span,speed,visualPhase=mod((rotation+span/2)/span,1)){
 const phase=mod((rotation+span/2)/span,1);
 const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const contact=p=>p>=.60?smooth((p-.60)/.40):p<.26?1-smooth(p/.26):0;
 // Above the readable peg rate, blend into a continuous, slower mechanical pulse.
 const fast=smooth((speed-5)/8);
 return -21*(contact(phase)*(1-fast)+contact(visualPhase)*fast)-1.5*fast;
}
function stepPointer(s,rotation,span,time){
 if(s.time===null){s.time=time;s.rotation=rotation;s.visualPhase=mod((rotation+span/2)/span,1);return s.angle}
 const elapsed=(time-s.time)/1000;if(elapsed<=0)return s.angle;
 const speed=Math.abs(rotation-s.rotation)/(span*elapsed);
 s.visualPhase=mod(s.visualPhase+Math.min(speed,7)*elapsed,1);
 const target=pointerTarget(rotation,span,speed,s.visualPhase);
 s.time=time;s.rotation=rotation;
 // A damped spring carries its position and velocity across frames, without restarts.
 const dt=Math.min(.055,elapsed),steps=Math.max(1,Math.ceil(dt*180)),h=dt/steps;
 for(let i=0;i<steps;i++){
  s.velocity+=(48*48*(target-s.angle)-62*s.velocity)*h;
  s.angle+=s.velocity*h;
 }
 return s.angle;
}
function paintPointer(angle){
 const p=$('#pointer');p.style.transform='rotate('+(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?0:angle).toFixed(3)+'deg)';
}
function spin(){
 if(spinning)return;if(daily())render();const c=cls();if(!c)return;pruneQueue(c);let ids=eligible(c);if(!ids.length&&presentIds(c).length){resetRound(c,{keepQueue:true});ids=eligible(c)}if(!ids.length)return;
 const planned=c.queue[0]||null;
 // Explicitly targeted selections take precedence. If the chosen student has already
 // been called in a no-repeat round, only that student is temporarily added back.
 if(planned&&!ids.includes(planned))ids=presentIds(c).filter(id=>id===planned||ids.includes(id));
 const picked=planned||ids[Math.floor(Math.random()*ids.length)];const index=ids.indexOf(picked),span=TAU/ids.length;
 // Preserve current angle and use clockwise rotation; target center is aligned with the fixed top pointer.
 let initial=mod(rot,TAU);let target=mod(-index*span,TAU);let duration=state.settings.duration*1000;let turns=Math.max(3,Math.round(state.settings.duration*1.65));const distance=TAU*turns+mod(target-initial,TAU);
 currentIds=[...ids];rot=initial;spinning=true;audio();showResult('spin');updateButtons();drawWheel();let start=null;const pointerState={angle:0,velocity:0,time:null,rotation:initial};paintPointer(0);
 // Audible ratchet uses a maximum of ten virtual pegs, independent of larger classes.
 // Even at maximum speed, leave a short gap to prevent overlapping clicks.
 const soundSpan=TAU/Math.min(ids.length,10),minSoundGap=110;
 let prevSoundCross=Math.floor((initial+soundSpan/2)/soundSpan),lastSoundAt=-Infinity;
 const frame=time=>{if(start===null)start=time;let p=clamp((time-start)/duration,0,1); // eased acceleration and long mechanical deceleration
 let progress=1-(1-p)**3*(1+3*p);rot=initial+distance*progress;drawWheel();
 paintPointer(stepPointer(pointerState,rot,span,time));
 let soundCross=Math.floor((rot+soundSpan/2)/soundSpan);
 if(soundCross!==prevSoundCross){prevSoundCross=soundCross;
  if(p<1&&time-lastSoundAt>=minSoundGap){tick(state.settings.spinSound,soundCross);lastSoundAt=time}
 }
 if(p<1)requestAnimationFrame(frame);else{rot=target;drawWheel();paintPointer(0);spinning=false;if(state.settings.noRepeat&&!c.used.includes(picked))c.used.push(picked);if(planned&&c.queue[0]===planned)c.queue.shift();c.last=picked;c.display=[...ids];c.rotation=target;persist();showResult('winner',nameOf(picked,c));updateButtons();endTone()}
 };requestAnimationFrame(frame);
}
function invalidate(c){clearResult(c);pruneQueue(c);persist();render()}
const modal=$('#modal'),body=$('#modalBody'),footer=$('#modalFooter');
function openModal(title,kind,{right=null,back=null}={}){if(spinning)return;closeSoundMenu();dialogKind=kind;modalReturn=back;$('#modalTitle').textContent=title;$('#modalRight').replaceChildren();if(right)$('#modalRight').append(right);body.replaceChildren();body.scrollTop=0;footer.replaceChildren();footer.hidden=true;if(!modal.open)modal.showModal();$('#modalTitle').focus({preventScroll:true})}
function hideModal(){closeSoundMenu();if(modal.open)modal.close();dialogKind='';modalReturn=null;pendingEditor=null}
function closeAction(){if(activeSoundMenu){closeSoundMenu(true);return}if(modalReturn){const f=modalReturn;modalReturn=null;f()}else hideModal()}
$('#modalClose').addEventListener('click',closeAction);modal.addEventListener('cancel',e=>{e.preventDefault();closeAction()});
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeAction()}});
function foot(...buttons){footer.hidden=false;footer.replaceChildren(...buttons)}
function list(){return el('div','list')}
function showClasses(){pendingEditor=null;openModal('Meine Klassen','classes',{right:ib('plus','Klasse hinzufügen',()=>editClass())});let l=list();if(!state.classes.length)l.append(el('div','empty','Noch keine Klassen. Tippe auf das Plus, um eine Klasse anzulegen.'));
 for(const c of state.classes){let row=el('div','list-row'+(c.id===state.active?' active':''));let pick=el('button','class-select');pick.type='button';let check=icon('check');if(c.id!==state.active)check.style.visibility='hidden';pick.append(check,el('span','',c.name));pick.addEventListener('click',()=>{state.active=c.id;persist();hideModal();render()});row.append(pick,ib('edit',c.name+' bearbeiten',()=>editClass(c)),ib('trash',c.name+' löschen',()=>deleteClass(c),true));l.append(row)}body.append(l)}
function deleteClass(c){openModal('Klasse löschen?','delete',{back:showClasses});body.append(el('p','', '„'+c.name+'“ und alle zugehörigen Schülernamen werden gelöscht.'));foot(button('Abbrechen',showClasses),button('Löschen',()=>{state.classes=state.classes.filter(k=>k.id!==c.id);if(state.active===c.id)state.active=state.classes[0]?.id||null;persist();render();showClasses();toast('Klasse gelöscht')},{cls:'action danger'}))}
function editClass(c){let students=(c?.students||[]).map(s=>({...s}));let draftName=c?.name||'';openModal(c?'Klasse bearbeiten':'Neue Klasse','editor',{back:showClasses});let f=el('div','field');let lab=el('label','','Klassenname');lab.htmlFor='editClassName';let input=el('input');input.type='text';input.id='editClassName';input.placeholder='z. B. Mathe 10a';input.maxLength=80;input.value=draftName;f.append(lab,input);body.append(f,el('div','field-label','Schülerliste'));let holder=el('div');holder.style.marginTop='8px';body.append(holder);let actions=el('div','inline-actions'),importPanel=el('div','field');importPanel.hidden=true;let text=el('textarea');text.placeholder='Emma\nLukas\nMia';text.setAttribute('aria-label','Schülernamen, ein Name pro Zeile');importPanel.append(el('label','','Namen einfügen (ein Name pro Zeile)'),text,button('Namen übernehmen',()=>{let names=text.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!names.length){toast('Bitte Namen einfügen.');return}for(let name of names)students.push({id:uid(),name:name.slice(0,100),present:true});text.value='';importPanel.hidden=true;drawRoster()},{cls:'action'}));
 let add=button('Schüler hinzufügen',()=>{students.push({id:uid(),name:'',present:true});drawRoster();let inputs=holder.querySelectorAll('input');inputs[inputs.length-1]?.focus()},{glyph:'plus'});let paste=button('Liste einfügen',()=>{importPanel.hidden=!importPanel.hidden;if(!importPanel.hidden)text.focus()},{glyph:'list'});actions.append(add,paste);body.append(actions,importPanel);
 function drawRoster(){holder.replaceChildren();let l=list();if(!students.length)l.append(el('div','empty','Noch keine Schüler. Füge einzelne Namen oder eine Liste hinzu.'));
 students.forEach((s,i)=>{let r=el('div','list-row'),inp=el('input');inp.type='text';inp.placeholder='Name';inp.value=s.name;inp.maxLength=100;inp.setAttribute('aria-label','Schülername '+(i+1));inp.addEventListener('input',()=>s.name=inp.value);r.append(inp,ib('trash','Schüler entfernen',()=>{students.splice(i,1);drawRoster()},true));l.append(r)});holder.append(l)}
 drawRoster();foot(button('Abbrechen',showClasses),button('Speichern',()=>{let name=input.value.trim();if(!name){toast('Bitte einen Klassennamen eingeben.');input.focus();return}let valid=students.filter(s=>s.name.trim()).map(s=>({...s,name:s.name.trim()}));if(valid.length===0){toast('Bitte mindestens einen Schüler hinzufügen.');return}
 if(c){let validIds=new Set(valid.map(s=>s.id)),oldOrder=c.order.filter(id=>validIds.has(id)),oldIds=new Set(oldOrder);c.name=name;c.students=valid;c.order=oldOrder.concat(shuffle(valid.filter(s=>!oldIds.has(s.id)).map(s=>s.id)));c.used=c.used.filter(id=>validIds.has(id));clearResult(c);pruneQueue(c)}else{let nc=newClass(name);nc.students=valid;nc.order=shuffle(valid.map(s=>s.id));state.classes.push(nc);state.active=nc.id}
 persist();render();showClasses();toast('Klasse gespeichert')},{cls:'action primary'}));}
function showAttendance(){const c=cls();if(!c)return;openModal('Anwesenheit','attendance');let l=list();let count=el('p','subtle');const sync=()=>{count.textContent=c.students.filter(s=>s.present).length+' von '+c.students.length+' anwesend';invalidate(c)};const rows=()=>{l.replaceChildren();for(const s of [...c.students].sort((a,b)=>a.name.localeCompare(b.name,'de'))){let r=el('label','attendance-row'),cb=el('input');cb.type='checkbox';cb.checked=s.present;cb.addEventListener('change',()=>{s.present=cb.checked;sync()});r.append(cb,el('span','',s.name));l.append(r)}if(!c.students.length)l.append(el('div','empty','Keine Schüler vorhanden.'));count.textContent=c.students.filter(s=>s.present).length+' von '+c.students.length+' anwesend'};rows();body.append(count,l);foot(button('Alle anwesend',()=>{c.students.forEach(s=>s.present=true);rows();sync()}),button('Fertig',hideModal,{cls:'action primary'}))}

// Small, theme-matched listbox within the settings dialog; no native select popup.
let activeSoundMenu=null;
function closeSoundMenu(restoreFocus=false){
 if(!activeSoundMenu)return;
 const {menu,trigger}=activeSoundMenu;activeSoundMenu=null;
 trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-controls');menu.remove();
 if(restoreFocus&&trigger.isConnected)trigger.focus({preventScroll:true});
}
function soundMenuPlacement(anchor,container,desiredHeight){
 const margin=9,gap=7,width=Math.min(Math.max(222,anchor.width),container.width-2*margin);
 const height=Math.min(desiredHeight,container.height-2*margin);
 const below=container.bottom-anchor.bottom-gap,above=anchor.top-container.top-gap;
 const openBelow=below>=height||below>=above;
 return {width,maxHeight:height,left:clamp(anchor.right-container.left-width,margin,container.width-width-margin),top:clamp(openBelow?anchor.bottom-container.top+gap:anchor.top-container.top-gap-height,margin,container.height-height-margin)};
}
function soundSelect(options,value,onChange){
 const trigger=el('button','sound-select');trigger.type='button';
 const text=el('span','sound-value',options[value]);const arrow=icon('chevron');
 trigger.append(text,arrow);trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
 let selected=value;
 const open=()=>{
  if(activeSoundMenu?.trigger===trigger){closeSoundMenu(true);return}
  closeSoundMenu();
  const menu=el('div','sound-menu');menu.id='sound-menu_'+uid();menu.setAttribute('role','listbox');menu.setAttribute('aria-label',trigger.dataset.settingLabel||'Ton auswählen');
  trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',menu.id);
  const items=[];
  for(const [id,title] of Object.entries(options)){
   const current=id===selected;const option=el('button','sound-option'+(current?' selected':''));option.type='button';option.tabIndex=-1;option.setAttribute('role','option');option.setAttribute('aria-selected',String(current));
   const mark=icon('check');if(!current)mark.style.visibility='hidden';
   option.append(el('span','',title),mark);
   option.addEventListener('click',()=>{
    const changed=id!==selected;selected=id;text.textContent=title;
    trigger.setAttribute('aria-label',(trigger.dataset.settingLabel||'Ton')+': '+title);closeSoundMenu(true);if(changed)onChange(id);
   });
   menu.append(option);items.push(option);
  }
  modal.append(menu);activeSoundMenu={menu,trigger};
  const layout=soundMenuPlacement(trigger.getBoundingClientRect(),modal.getBoundingClientRect(),menu.scrollHeight+2);
  Object.assign(menu.style,{width:layout.width+'px',maxHeight:layout.maxHeight+'px',left:layout.left+'px',top:layout.top+'px'});
  const focusItem=index=>{
   const option=items[clamp(index,0,items.length-1)];items.forEach(o=>o.tabIndex=o===option?0:-1);option.focus({preventScroll:true});
   const r=option.getBoundingClientRect(),m=menu.getBoundingClientRect();if(r.top<m.top)menu.scrollTop-=m.top-r.top;else if(r.bottom>m.bottom)menu.scrollTop+=r.bottom-m.bottom;
  };
  menu.addEventListener('keydown',e=>{
   const index=items.indexOf(document.activeElement);
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSoundMenu(true)}
   else if(e.key==='Tab'){closeSoundMenu(true)}
   else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();focusItem(e.key==='Home'?0:e.key==='End'?items.length-1:index+(e.key==='ArrowDown'?1:-1))}
  });
  focusItem(Object.keys(options).indexOf(selected));
 };
 trigger.addEventListener('click',open);
 trigger.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
 return trigger;
}
modal.addEventListener('pointerdown',e=>{if(activeSoundMenu&&!activeSoundMenu.menu.contains(e.target)&&!activeSoundMenu.trigger.contains(e.target))closeSoundMenu()});
body.addEventListener('scroll',()=>closeSoundMenu(),{passive:true});
window.addEventListener('resize',()=>closeSoundMenu());
function settingRow(glyph,name,control){
 let r=el('div','setting-row');
 if(control.classList.contains('sound-select')){control.dataset.settingLabel=name;control.setAttribute('aria-label',name+': '+control.querySelector('.sound-value').textContent)}
 else control.setAttribute('aria-label',name);
 r.append(icon(glyph),el('span','row-label',name),control);return r;
}
function menuLink(glyph,name,action,last=true){let b=button('',action,{cls:'menulink'});b.append(icon(glyph),el('span','',name));if(last){let k=icon('right');k.classList.add('chev');b.append(k)}return b}
function showSettings(){openModal('Einstellungen','settings');let l=list();
 let next=menuLink('user','Nächster Treffer',showNextHits);
 if(cls()?.queue?.length){let status=el('span','subtle',cls().queue.length+' vorgemerkt');status.style.margin='0 0 0 auto';next.insertBefore(status,next.lastChild)}
 next.disabled=!cls();l.append(next);
 let sw=el('label','switch'),cb=el('input');cb.type='checkbox';cb.checked=!state.settings.noRepeat;cb.setAttribute('role','switch');cb.setAttribute('aria-label','Mehrfachtreffer');cb.addEventListener('change',()=>setMultipleHits(cb.checked));sw.append(cb);l.append(settingRow('shuffle','Mehrfachtreffer',sw));
 let range=el('input');range.type='range';range.min='2';range.max='20';range.step='1';range.value=state.settings.duration;range.setAttribute('aria-label','Drehzeit');let out=el('output','',state.settings.duration+' s');range.addEventListener('input',()=>{state.settings.duration=+range.value;out.textContent=range.value+' s';persist()});let w=el('div','range-wrap');w.append(range,out);l.append(settingRow('clock','Drehzeit',w));
 let s=soundSelect(spinOptions,state.settings.spinSound,v=>{state.settings.spinSound=v;persist();if(v!=='off'){audio();tick(v,0);setTimeout(()=>tick(v,1),120);setTimeout(()=>tick(v,2),290)}});l.append(settingRow('sound','Drehgeräusch',s));
 l.append(settingRow('bell','Entscheidungston',soundSelect(endOptions,state.settings.endSound,v=>{state.settings.endSound=v;persist();endTone(v)})));
 let themeLink=menuLink('palette','Farbdesign',showThemes);let value=el('span','menu-value',currentTheme().name);themeLink.insertBefore(value,themeLink.lastChild);l.append(themeLink);body.append(l,el('div','section-title','Datensicherung'));let files=list();files.append(menuLink('up','Daten exportieren',exportData,false),menuLink('down','Daten importieren',()=>$('#importFile').click(),false));body.append(files)}
function showThemes(){openModal('Farbdesign','themes',{back:showSettings});let grid=el('div','theme-grid');for(const [id,t] of Object.entries(themes)){let b=el('button','theme-tile'+(id===state.settings.theme?' current':''));b.type='button';let art=el('div','theme-art');art.style.background=t.bg;let w=el('div','theme-wheel');w.style.background='conic-gradient('+t.colors.map((c,i)=>c+' '+i*100/t.colors.length+'% '+(i+1)*100/t.colors.length+'%').join(',')+')';art.append(w);let label=el('div','theme-label',t.name);if(id===state.settings.theme)label.append(icon('check'));b.append(art,label);b.addEventListener('click',()=>{state.settings.theme=id;persist();render();showThemes()});grid.append(b)}body.append(grid)}
function showNextHits(){
 const c=cls();if(!c)return;pruneQueue(c);
 openModal('Nächster Treffer','nextHits',{back:showSettings});
 body.append(el('p','subtle','Tippe die Namen in der gewünschten Reihenfolge an. Tippe erneut, um einen Namen zu entfernen. Danach wählt Turno wieder automatisch.'));
 if(state.settings.noRepeat&&eligible(c).length&&c.used.some(id=>presentIds(c).includes(id))){
  body.append(el('p','subtle','Gezielte Vormerkungen haben Vorrang: Bereits aufgerufene Schüler können bewusst erneut gewählt werden.'));
 }
 const summary=el('p','field-label queue-summary');summary.setAttribute('aria-live','polite');
 const l=list();body.append(summary,l);
 let clear=button('Auswahl leeren',()=>{clearNextHits(c);rows()});
 const rows=()=>{
  const roster=c.students.filter(s=>s.present).sort((a,b)=>a.name.localeCompare(b.name,'de'));
  l.replaceChildren();summary.textContent=c.queue.length?c.queue.length+' vorgemerkt':'Keine Vormerkung';
  clear.disabled=c.queue.length===0;
  if(!roster.length){l.append(el('div','empty','Keine anwesenden Schüler.'));return;}
  for(const student of roster){
   const index=c.queue.indexOf(student.id),selected=index!==-1;
   const b=button('',()=>{toggleNextHit(c,student.id);rows()},{cls:'queue-row'+(selected?' selected':'')});
   b.setAttribute('aria-pressed',String(selected));
   const name=el('span','queue-name',student.name);
   if(state.settings.noRepeat&&eligible(c).length&&c.used.includes(student.id))name.append(el('span','queue-meta','Bereits dran'));
   const number=el('span','queue-order',selected?String(index+1):'');
   number.setAttribute('aria-hidden','true');
   b.setAttribute('aria-label',student.name+(selected?', Platz '+(index+1):', vormerken'));
   b.append(name,number);l.append(b);
  }
 };
 rows();foot(clear,button('Fertig',hideModal,{cls:'action primary'}));
}
function exportData(){let a=el('a');let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});let url=URL.createObjectURL(blob);a.href=url;a.download='turno-sicherung-'+today()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Datensicherung erstellt')}
$('#importFile').addEventListener('change',async e=>{let file=e.target.files[0];e.target.value='';if(!file)return;try{if(file.size>5e6)throw Error('Die Datei ist zu groß.');let imported=normalize(JSON.parse(await file.text()));openModal('Daten importieren?','import',{back:showSettings});body.append(el('p','','Die Sicherung enthält '+imported.classes.length+' Klassen. Beim Import werden deine bisherigen Klassen und Einstellungen ersetzt.'));foot(button('Abbrechen',showSettings),button('Importieren',()=>{state=imported;daily();persist();hideModal();render();toast('Daten importiert')},{cls:'action primary'}))}catch(err){toast(err.message||'Die Sicherung konnte nicht gelesen werden.')}});
$('#spin').addEventListener('click',spin);$('#attendanceBtn').addEventListener('click',showAttendance);$('#settingsBtn').addEventListener('click',showSettings);$('#resetBtn').addEventListener('click',()=>{if(spinning||!state.settings.noRepeat)return;resetRound(cls());persist();render();toast('Runde zurückgesetzt')});
$('#classPicker').addEventListener('click',showClasses);
window.addEventListener('resize',()=>{drawRibbons();drawWheel();fitWinner()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!spinning&&daily()){hideModal();render()}});setInterval(()=>{if(!spinning&&today()!==dayCheck&&daily()){hideModal();render()}},30000);
daily();persist();render();
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
