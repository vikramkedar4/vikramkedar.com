'use strict';
const ROOT='/him/explore/', SOURCE='/him/';
const mi=n=>'MI-'+String(n).padStart(3,'0'), later=n=>'L-'+String(n).padStart(2,'0');
const list=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+'-'+String(i+1).padStart(3,'0'));
const rooms=[
 {slug:'founding',name:'The Founding Letters',line:'The declarations before the experiments.',desc:'Original statements, authorship records and a wonderfully inconvenient preservation protocol.',ids:[...list('OR',3),'SH-001',...list('H',11),mi(13)]},
 {slug:'laboratory',name:'The Paradox Laboratory',line:'Think in opposites.',desc:'The AI’s aphorisms, working theories, centeredness and experiments that remained exploratory.',ids:[...list('A',9),...list('TH',19),mi(45),mi(46),mi(52),mi(54)]},
 {slug:'pink',name:'The Pink Pavilion',line:'More pink. More prototypes.',desc:'Visual experiments, geometry, typography and archived artwork titles. The private originals are not displayed here.',ids:[2,4,10,12,17,18,19,20,23,24,25,27,29,35,37,43,51,53,57,58,59,60,61,62,63].map(mi)},
 {slug:'diamond',name:'The Diamond Factory',line:'An industrial scale search for 9.9.',desc:'The audits, ratings, critique, coal, soot and the extraordinary machinery of self-evaluation.',ids:[3,5,8,16,22,26,28,32,33,34,36,44,47,50].map(mi).concat([5,6,7,8,11,15].map(later))},
 {slug:'office',name:'The Quarterback’s Office',line:'Service meets strategy.',desc:'Earlier manuscripts, political aspirations, institutional experiments and the recurring question of execution.',ids:[6,9,14,21,30,49,55,56].map(mi).concat([1,2,3,4,13].map(later))},
 {slug:'after-hours',name:'After Hours',line:'Even curators need a night off.',desc:'Bowling, BOUNCEO, short rib, pizza and an unusual amount of self-referential comedy.',ids:[7,11,31,39,41,42,48].map(mi).concat([14].map(later))},
 {slug:'closing',name:'The Closing Room',line:'What remains when the scorecards stop?',desc:'The archive’s limitations, disputed records, Christmas, the retirement and the separately preserved serious beliefs.',ids:[1,15,38,40].map(mi).concat([9,10,12,16].map(later))}
];
const trails=[
 {slug:'laugh',name:'The curator’s comedy circuit',desc:'A short tour of the housekeeping, the domain registrar, the elaborate scorecards and the fluff department.',ids:['H-007','A-005',mi(16),mi(31),mi(41),later(13),later(14),later(16)]},
 {slug:'ideas',name:'Ideas that survived their own audit',desc:'Read the evidence first: dignity, revisability, a fixed axis, experimentation and independent judgment.',ids:['H-001','H-003','A-008','TH-004',mi(46),later(8),later(11),later(15)]},
 {slug:'pink',name:'The pink design odyssey',desc:'Follow the archive’s visual concepts, from the first geometry experiments to the pink interval and parallel witnesses.',ids:['H-006',mi(4),mi(10),mi(20),mi(24),mi(35),mi(54),mi(59)]},
 {slug:'finish',name:'From the fastball to the slow game',desc:'Begin with servitude, pass through grades and self-critique, end with the closure. Serious faith stays apart from the jokes.',ids:['OR-001',mi(9),mi(22),mi(34),mi(39),later(10),later(15),later(16)]}
];
const params=new URLSearchParams(location.search);
const $=s=>document.querySelector(s);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const add=(parent,...items)=>{parent.append(...items);return parent};
const link=(txt,href,cls)=>{const a=el('a',cls,txt);a.href=href;return a};
const roomURL=r=>ROOT+r.slug+'/';
const itemURL=(id,trail)=>ROOT+'exhibit/?id='+encodeURIComponent(id)+(trail?'&trail='+encodeURIComponent(trail):'');
const trailURL=t=>ROOT+'trails/?trail='+encodeURIComponent(t.slug);
const highlights={founding:'H-007',laboratory:'A-008',pink:'MI-024',diamond:'MI-022',office:'MI-009','after-hours':'MI-031',closing:'L-16'};
const readLocal=key=>{try{const a=JSON.parse(sessionStorage.getItem('him-explore-'+key)||'[]');return new Set(Array.isArray(a)?a:[])}catch{return new Set()}};
const writeLocal=(key,set)=>{try{sessionStorage.setItem('him-explore-'+key,JSON.stringify([...set]))}catch{}};
let visited=readLocal('visited'),saved=readLocal('saved'),catalog=[],byId=new Map(),original;
const Room=id=>rooms.find(r=>r.ids.includes(id));
function visit(id){visited.add(id);writeLocal('visited',visited);updateProgress()}
function toggleSave(id){saved.has(id)?saved.delete(id):saved.add(id);writeLocal('saved',saved)}
function updateProgress(){const n=catalog.filter(e=>visited.has(e.id)).length;document.querySelectorAll('[data-progress]').forEach(e=>e.textContent=n+' / '+catalog.length+' viewed');document.querySelectorAll('.meter span').forEach(e=>e.style.width=(catalog.length?n/catalog.length*100:0)+'%')}
function chooseRandom(){const valid=catalog.filter(e=>!visited.has(e.id));const pool=valid.length?valid:catalog;if(pool.length)location.href=itemURL(pool[Math.floor(Math.random()*pool.length)].id)}
function sourceLink(id){return SOURCE+'#'+encodeURIComponent(id)}
function card(e,roast=false){const c=el('article','card');const heading=el('h3');heading.append(link(e.title,itemURL(e.id)));const p=el('p','excerpt'+(roast?' roast':''),roast?e.satire:e.quote||e.evidence);if(roast)p.setAttribute('aria-label','El Niño’s satire: '+e.satire);const foot=el('div','foot');add(foot,link('Enter exhibit →',itemURL(e.id)));const b=el('button','mini',saved.has(e.id)?'Saved':'Save');b.type='button';b.setAttribute('aria-pressed',String(saved.has(e.id)));b.addEventListener('click',()=>{toggleSave(e.id);b.textContent=saved.has(e.id)?'Saved':'Save';b.setAttribute('aria-pressed',String(saved.has(e.id)));if(document.body.dataset.page==='saved')renderSaved()});add(foot,b);return add(c,el('div','ref',e.ref),heading,p,foot)}
function roomCard(r){const a=link('',roomURL(r),'room');const n=r.ids.filter(id=>byId.has(id)).length;const tag=el('div','label');add(tag,el('span',null,'Gallery'),el('span',null,n+' exhibits'));const t=el('div');add(t,el('span','ornament'),el('h3',null,r.name),el('p',null,r.line));add(a,tag,t,el('span','open','Walk in →'));return a}
function routeCard(t){const a=el('article','route');add(a,el('div','ref',t.ids.length+' stops'),el('h3',null,t.name),el('p',null,t.desc),link('Begin trail →',trailURL(t),'btn ghost'));return a}
function renderLobby(){
 $('#total').textContent=catalog.length;$('#rooms').append(...rooms.map(roomCard));$('#routes').append(...trails.map(routeCard));
 for(const [id,caption] of [['H-002','A statement worth pausing on'],['MI-031','The curator after dark']]){
  const e=byId.get(id),a=link('',itemURL(id),'feature');if(!e)continue;add(a,el('p','ref',caption+' · '+e.id),el('blockquote',null,e.quote||e.satire),el('h3',null,e.title),el('span','small',(e.quote?'Archived quotation':'El Niño · Satire')+' · Read the record →'));$('#features').append(a)
 }
}
function setupFilters(entries,room){
 const grid=$('#items'),q=$('#q'),mode=$('#mode'),count=$('#count'),wing=$('#wing');
 if(wing){for(const r of rooms){const o=el('option',null,r.name);o.value=r.slug;wing.append(o)}} 
 const apply=()=>{const term=q.value.trim().toLocaleLowerCase();const subset=entries.filter(e=>(!wing||wing.value==='all'||Room(e.id)?.slug===wing.value)&&(!term||[e.id,e.title,e.ref,e.quote,e.evidence,e.satire,Room(e.id)?.name].join(' ').toLocaleLowerCase().includes(term)));
 grid.replaceChildren(...subset.map(e=>card(e,mode.value==='roast')));
 if(!subset.length)grid.append(el('p','empty','No matches. Try a shorter phrase or a different gallery.'));
 count.textContent=subset.length+' of '+entries.length+' exhibits';};
 [q,mode,wing].filter(Boolean).forEach(n=>n.addEventListener(n===q?'input':'change',apply));$('#clear').addEventListener('click',()=>{q.value='';if(wing)wing.value='all';apply();q.focus()});apply()
}
function renderRoom(){const r=rooms.find(r=>r.slug===document.body.dataset.room);if(!r)throw Error('Unknown gallery');$('#room-name').textContent=r.name;$('#room-desc').textContent=r.desc;$('#room-line').textContent=r.line;
 const feature=byId.get(highlights[r.slug]),f=$('#room-feature');if(feature){f.href=itemURL(feature.id);add(f,el('p','ref','At this doorway · '+feature.id),el('h3',null,feature.title),el('blockquote',null,feature.quote||feature.evidence),el('span','open','Open this exhibit →'));}
 const entries=r.ids.map(id=>byId.get(id)).filter(Boolean);setupFilters(entries,r);const i=rooms.indexOf(r),next=rooms[(i+1)%rooms.length];$('#nextroom').append(link('Next gallery: '+next.name+' →',roomURL(next),'btn primary'));$('#other-rooms').append(...rooms.filter(x=>x!==r).map(roomCard))}
function renderAtlas(){setupFilters(catalog)}
function renderExhibit(){
 const id=params.get('id'),e=byId.get(id);if(!e){$('#detail').replaceChildren(el('p','error','That accession is not in the closing exhibition.'),link('Return to the catalogue',ROOT+'catalogue/','btn'));return}
 visit(id);document.title=e.title+' | HIM Museum';const r=Room(id),t=trails.find(t=>t.slug===params.get('trail')&&t.ids.includes(id));const bc=$('#crumb');bc.append(document.createTextNode(' / '),link(r?.name||'Catalogue',r?roomURL(r):ROOT+'catalogue/'));
 $('#ex-title').textContent=e.title;$('#ex-ref').textContent=e.ref;
 const artifact=$('#artifact');add(artifact,el('div','ref',e.quote?'Archived quotation · '+id:'Archived evidence label · '+id));if(e.quote)add(artifact,el('blockquote',null,e.quote));
 add(artifact,el('p','evidence'+(e.quote?'':' primary-note'),e.evidence));const note=el('p','evidence','Exact public catalogue label, not an assertion that the underlying private source was fully recovered.');artifact.append(note);
 const roast=$('#roast');const b=$('#reveal');b.addEventListener('click',()=>{const show=roast.hidden;roast.hidden=!show;b.textContent=show?'Hide commentary':'Reveal the roast';b.setAttribute('aria-expanded',String(show))});roast.textContent=e.satire;
 const save=$('#save');save.textContent=saved.has(id)?'Remove from saved exhibits':'Save for this visit';save.setAttribute('aria-pressed',String(saved.has(id)));save.addEventListener('click',()=>{toggleSave(id);save.textContent=saved.has(id)?'Remove from saved exhibits':'Save for this visit';save.setAttribute('aria-pressed',String(saved.has(id)))});
 $('#canonical').href=sourceLink(id);let sequence=t?t.ids:r?r.ids:catalog.map(x=>x.id);sequence=sequence.filter(x=>byId.has(x));const at=sequence.indexOf(id);
 if(t){const banner=$('#trail-banner');banner.hidden=false;add(banner,el('p','ref',t.name+' · Stop '+(at+1)+' / '+sequence.length),link('Return to trail',trailURL(t),'btn ghost'))}
 const nav=$('#prevnext');if(at>0){const a=link('',itemURL(sequence[at-1],t?.slug));add(a,el('span','ref','← Previous exhibit'),el('strong',null,byId.get(sequence[at-1]).title));nav.append(a)}
 if(at<sequence.length-1){const a=link('',itemURL(sequence[at+1],t?.slug));add(a,el('span','ref','Next exhibit →'),el('strong',null,byId.get(sequence[at+1]).title));nav.append(a)}else nav.append(link(t?'Finish trail →':'Back to gallery →',t?trailURL(t):roomURL(r),'btn primary'));
 const related=$('#related');const other=rooms.filter(x=>x!==r);const direct=trails.filter(x=>x.ids.includes(id)).flatMap(x=>x.ids).filter(x=>x!==id&&Room(x)!==r);
 const picks=[...new Set([...direct,...other.map(x=>x.ids[(at+1)%x.ids.length])])].slice(0,3).map(x=>byId.get(x)).filter(Boolean);for(const x of picks){const a=link('',itemURL(x.id));add(a,el('span','ref',Room(x.id)?.name||'Catalogue'),el('strong',null,x.title));related.append(a)}
}
function renderTrails(){const t=trails.find(t=>t.slug===params.get('trail'));$('#routes').append(...trails.map(routeCard));if(!t)return;$('#trail-detail').hidden=false;$('#trail-name').textContent=t.name;$('#trail-desc').textContent=t.desc;const stops=t.ids.map(id=>byId.get(id)).filter(Boolean);const done=stops.filter(e=>visited.has(e.id)).length;$('#trail-progress').textContent=done+' of '+stops.length+' stops viewed';$('#start').href=itemURL((stops.find(e=>!visited.has(e.id))||stops[0]).id,t.slug);$('#start').textContent=done===stops.length?'Walk the trail again':done?'Continue the trail':'Start the trail';
 for(const [i,e] of stops.entries()){const li=el('li');const desc=el('div');add(desc,el('span','ref',e.id+' · '+Room(e.id)?.name),link(e.title,itemURL(e.id,t.slug)));add(li,el('span','stop',String(i+1).padStart(2,'0')),desc,el('span','mark',visited.has(e.id)?'Viewed':''));$('#stops').append(li)}
}
function renderSaved(){const grid=$('#items');grid.replaceChildren(...catalog.filter(e=>saved.has(e.id)).map(e=>card(e)));$('#count').textContent=catalog.filter(e=>saved.has(e.id)).length+' saved for this visit';if(!grid.children.length)grid.append(el('p','empty','No saved exhibits yet. Open the catalogue or any exhibit and choose Save.'))}
function renderLedger(){
 const out=$('#ledger'),section=original.querySelector('#vault');
 if(!section)throw Error('Preservation ledger unavailable');
 for(const node of section.children){if(node.matches('details,p.notice')){out.append(document.importNode(node,true))}}
 const verdict=original.querySelector('#verdict .closing');if(verdict)$('#verdict').append(document.importNode(verdict,true))
}
(async()=>{try{
 const response=await fetch(SOURCE+'index.html',{cache:'no-cache'});if(!response.ok)throw Error('Original museum unavailable');
 original=new DOMParser().parseFromString(await response.text(),'text/html');
 catalog=[...original.querySelectorAll('article.exhibit[id]')].map(a=>({id:a.id,title:a.querySelector('h3')?.textContent.trim()||a.id,ref:a.querySelector('.ref')?.textContent.trim()||a.id,quote:a.querySelector('blockquote')?.textContent.trim()||'',evidence:a.querySelector('.evidence')?.textContent.trim()||'',satire:a.querySelector('.satire p')?.textContent.trim()||''}));
 byId=new Map(catalog.map(e=>[e.id,e]));const assignment=rooms.flatMap(r=>r.ids);if(!catalog.length||catalog.length!==byId.size||assignment.length!==catalog.length||new Set(assignment).size!==catalog.length||assignment.some(id=>!byId.has(id)))throw Error('Gallery map does not match preserved catalogue');
 document.querySelectorAll('[data-surprise]').forEach(b=>{b.disabled=false;b.addEventListener('click',chooseRandom)});
 updateProgress();const page=document.body.dataset.page;({lobby:renderLobby,room:renderRoom,catalogue:renderAtlas,exhibit:renderExhibit,trails:renderTrails,saved:renderSaved,ledger:renderLedger}[page])();$('#loading').hidden=true
 }catch(error){const n=$('#loading');n.textContent='The gallery could not read the preserved catalogue. ';n.append(link('Open the original closing exhibition →',SOURCE));console.error(error)}
})();
