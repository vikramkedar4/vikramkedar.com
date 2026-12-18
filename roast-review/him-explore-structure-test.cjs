// Run from repository root: node roast-review/him-explore-structure-test.cjs
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const source=fs.readFileSync('him/index.html','utf8');
const digest=crypto.createHash('sha256').update(source).digest('hex');
assert.equal(digest,'86e67e50834ce5f9e0e7849dcbec3b7679043b09950ee7c2ceb7709f972d2c2c','The original must remain byte-identical');
const sourceItems=[...source.matchAll(/<article class="exhibit" id="([^"]+)">([\s\S]*?)<\/article>/g)];
const ids=sourceItems.map(x=>x[1]);assert.equal(ids.length,122);assert.equal(new Set(ids).size,122);
for(const [_,id,body] of sourceItems)for(const check of ['class="ref"','<h3>','class="evidence"','class="satire"'])assert(body.includes(check),id+' '+check);
const js=fs.readFileSync('him/explore/museum.js','utf8');new vm.Script(js);
const c={};vm.createContext(c);vm.runInContext(js.split('const params=')[0]+'\nthis.rooms=rooms;this.trails=trails;',c);
const assigned=c.rooms.flatMap(x=>x.ids);
assert.equal(c.rooms.length,7);assert.equal(c.trails.length,4);assert.equal(assigned.length,ids.length);assert.equal(new Set(assigned).size,ids.length);
for(const id of assigned)assert(ids.includes(id),id);
for(const t of c.trails)for(const id of t.ids)assert(ids.includes(id),id);
const highlight=js.match(/const highlights=([^;]+);/)[1];const h=vm.runInNewContext('('+highlight+')');
for(const r of c.rooms){assert(r.ids.includes(h[r.slug]),r.slug);assert(fs.existsSync(path.join('him/explore',r.slug,'index.html')));}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(path.join(dir,d.name)):[path.join(dir,d.name)])}
for(const f of walk('him/explore').filter(f=>f.endsWith('.html'))){
 const markup=fs.readFileSync(f,'utf8');assert(markup.includes('<main id="main">'),f);
 const pageIds=[...markup.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(pageIds.length,new Set(pageIds).size,f+' duplicate IDs');
 for(const m of markup.matchAll(/href="(\/him\/explore\/[^"]*)"/g)){const href=m[1].split('?')[0].split('#')[0].slice(1);assert(fs.existsSync(href.endsWith('/')?path.join(href,'index.html'):href),f+' '+href)}
}
assert(fs.readFileSync('index.html','utf8').includes('href="/him/explore/">HIM Museum'));
console.log('PASS: preserved source SHA-256, 122/122 accession coverage, 7 galleries, 4 trails, highlights, JS syntax, static routes and unique IDs.');
