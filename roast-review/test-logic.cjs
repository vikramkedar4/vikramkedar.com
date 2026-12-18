const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let count=0;
const check=(actual,expected,label)=>{count++;assert.deepEqual(actual,expected,label)};
class E {constructor(){this.children=[];this.listeners={};this.attrs={};this.dataset={};this.textContent="";} append(...x){this.children.push(...x)} setAttribute(k,v){this.attrs[k]=v} addEventListener(k,f){this.listeners[k]=f} replaceChildren(f){this.children=[...f.children]} click(){return this.listeners.click?.()}}
const ids=['topic','headline','punchline','number','share','filters','cards','archive-count','filter-status','next'];
const dom=Object.fromEntries(ids.map(id=>[id,new E()]));
let copied;let clipboardFail=false;
const ctx=vm.createContext({document:{getElementById:id=>dom[id],createElement:()=>new E(),createDocumentFragment:()=>new E()},navigator:{clipboard:{writeText:async value=>{if(clipboardFail)throw Error('blocked');copied=value}}},Math});
vm.runInContext(script,ctx);
(async()=>{
check(dom.cards.children.length,24,'Full archive');check(dom.filters.children.length,7,'Category list');
const seen=new Set([dom.headline.textContent]);
for(let i=0;i<23;i++){dom.next.click();seen.add(dom.headline.textContent)}check(seen.size,24,'Draw visits all 24 before repeating');
check(dom.filters.children.filter(b=>b.attrs['aria-pressed']==='true').length,1,'One selected filter at start');
for(const category of dom.filters.children.slice(1)){
 category.click();check(dom.filters.children.filter(b=>b.attrs['aria-pressed']==='true').length,1,'One selected filter');
 const visible=dom.cards.children.length;check(visible>0,true,'Nonempty category archive');
 check(dom.topic.textContent,category.dataset.category,'Feature matches selected topic');
 const seen=new Set([dom.headline.textContent]);for(let i=1;i<visible;i++){dom.next.click();check(dom.topic.textContent,category.dataset.category,'Draw constrained');seen.add(dom.headline.textContent)}
 check(seen.size,visible,'No repeat within category cycle');
}
dom.filters.children[0].click();check(dom.cards.children.length,24,'All restores archive');
await dom.share.click();check(dom.share.textContent,'Copied!','Copy feedback');check(copied.includes(dom.headline.textContent),true,'Copy contains current headline');check(copied.includes(dom.punchline.textContent),true,'Copy contains current punchline');
clipboardFail=true;await dom.share.click();check(dom.share.textContent.startsWith('Copy unavailable'),true,'Blocked clipboard fallback');
check(/<(?:script|link|img|iframe|audio|video)\b[^>]*(?:src|href)\s*=\s*['"]https?:/i.test(html),false,'No external asset requests');
check(/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/.test(script),false,'No network scripts');
check(/name="robots" content="noindex,nofollow"/.test(html),true,'Noindex candidate');
console.log(count+' functional/static assertions passed in a simulated DOM. No layout, screen-reader, or real clipboard behavior claimed.');
})().catch(e=>{console.error(e);process.exitCode=1});
