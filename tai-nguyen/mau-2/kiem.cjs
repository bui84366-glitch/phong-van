// Kiểm theo ô và theo nội dung các PNG trong kho. Chạy từ gốc kho.
const {PNG}=require('pngjs'),fs=require('fs'),hash=b=>require('crypto').createHash('sha256').update(b).digest('hex')
const assert=require('assert/strict')
process.chdir(__dirname+'/../..')
const root='tai-nguyen/mau-2/',frames=new Set(),ids=new Set(),sheets=new Map()
for(const dir of fs.readdirSync(root)){
 const base=root+dir+'/'
 if(!fs.existsSync(base+'muc.json'))continue
 const {cot,hang,ten}=JSON.parse(fs.readFileSync(base+'muc.json'))
 const file=base+'bang.png',buf=fs.readFileSync(file),a=PNG.sync.read(buf)
 assert(!sheets.has(hash(buf)),file)
 sheets.set(hash(buf),file)
 assert.equal(cot*hang,ten.length)
 let w=a.width/cot,h=a.height/hang
 assert(Number.isInteger(w)&&Number.isInteger(h))
 const {rong,cao,neo}=JSON.parse(fs.readFileSync(base+"muc.json"))
 assert.equal(rong,w);assert.equal(cao,h);assert.equal(neo.length,ten.length)
 assert(neo.every(([x,y])=>x>=0&&x<w&&y>=0&&y<h))
 for(const [i,id] of ten.entries()){
  const raw=Buffer.alloc(w*h*4)
  let n=0,l=w,t=h,r=0,b=0
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const j=((Math.floor(i/cot)*h+y)*a.width+i%cot*w+x)*4
   if(a.data[j+3]<64)continue
   n++;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
   raw.writeUInt32LE(a.data.readUInt32LE(j),(y*w+x)*4)
  }
  console.log(dir,id,l,t,r,b)
  assert(n>w*h*.025&&l>0&&r<w-1&&t>0&&b<h-1,id)
  const key=hash(raw)
  assert(!frames.has(key)&&!ids.has(dir+'/'+id),id)
  frames.add(key);ids.add(dir+'/'+id)
 }
}
for(const f of fs.readdirSync(root+"ban-do")){
 const path=root+"ban-do/"+f,key=hash(fs.readFileSync(path))
 assert(!sheets.has(key),path);sheets.set(key,path)
}
for(const d of ['tai-nguyen','bo-tai-nguyen','game','godot','ban-thu','tai-lieu']){
 for(const f of fs.readdirSync(d,{recursive:true}).filter(s=>s.endsWith('.png'))){
  const path=d+'/'+f,match=sheets.get(hash(fs.readFileSync(path)))
  if(match)assert.equal(path,match)
 }
}
console.log(sheets.size-fs.readdirSync(root+'ban-do').length,'bảng,',ids.size,'ô đạt')
const ds=['hanh-trinh-a','hanh-trinh-b'].flatMap(d=>require('./'+d+'/muc.json').ten)
const truyen=Array.from(fs.readFileSync('game/HANH-TRINH.md','utf8').matchAll(/^(?:### |\| )(P\d{2}) /gm),m=>m[1]).sort()
assert.equal(truyen.length,38)
assert.deepEqual(ds,['HV',...truyen,'so'])
const thu=Object.keys(require('../../game/luat/thu.js').THU)
for(const [dir,cot] of [['trieu-hoi',['di','danh']],['bao-ve',['do','trung']]]){
 assert.deepEqual(require('./'+dir+'/muc.json').ten,cot.flatMap(d=>thu.map(k=>k+'-'+d)))
}
console.log('Khớp 38 chặng và 8 thú × 4 động tác')
const {AN,THUAT}=require('../../game/luat/thuat.js')
const an=require('./an/muc.json').ten.slice(0,14)
assert.deepEqual(an,Object.keys(AN))
for(const t of Object.values(THUAT))assert(t.an.every(s=>an.includes(s)),t.ten)
console.log('Khớp 14 mã ấn trong',Object.keys(THUAT).length,'thuật')
const index=require('./tra-cuu.json'),nguon=new Map(),oDaDung=new Set()
for(const [ma,{tep,cat,neo}] of Object.entries(index)){
 const key=tep+JSON.stringify(cat)
 assert(!oDaDung.has(key),ma)
 oDaDung.add(key)
 if(!nguon.has(tep)){
  const b=fs.readFileSync(tep)
  nguon.set(tep,tep.endsWith('.png')?[b.readUInt32BE(16),b.readUInt32BE(20)]:null)
 }
 const size=nguon.get(tep)
 if(cat){
  const [x,y,w,h]=cat
  assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=size[0]&&y+h<=size[1],ma)
 }
 if(neo){
  const [w,h]=cat?cat.slice(2):size
  assert(neo[0]>=0&&neo[0]<w&&neo[1]>=0&&neo[1]<h,ma)
 }
}
const {QUAI,BOSS}=require('../../game/luat/quai.js')
for(const [nhom,luat] of [['quai',QUAI],['trum',BOSS],['thuat',THUAT]]){
 const co=new Set(Object.keys(index).filter(k=>k.startsWith(nhom+'/')).map(k=>k.split('/')[1]))
 assert.deepEqual(co,new Set(Object.keys(luat)),nhom)
}
console.log(oDaDung.size,'mục,',nguon.size,'tệp')
const than=require('./than/muc.json'),toc=require('./toc/muc.json')
for(const [i,k] of than.ten.entries()){
 const [x,y]=than.co[i]
 assert(x>=0&&x<than.rong&&y>=0&&y<than.neo[i][1],k)
 assert.equal(toc.ten.filter(t=>t.split('-')[0]===k.split('-')[0]).length,3)
}
const {LANG}=require('../../game/luat/lang.js')
const phong=Object.values(index).filter(m=>m.tep.startsWith(root+'ban-do/'))
for(const {tep,lang,rong,cao,duong,chan} of phong){
 assert(LANG[lang],lang)
 const a=PNG.sync.read(fs.readFileSync(tep))
 assert.equal(a.width,rong);assert.equal(a.height,cao)
 assert(rong>=1672&&Math.abs(rong/cao-16/9)<.02,tep)
 assert(0<duong[0]&&duong[0]<chan&&chan<duong[1]&&duong[1]<cao,tep)
 for(let i=3;i<a.data.length;i+=4)if(a.data[i]<255)assert.fail(tep)
}
console.log(phong.length,'phông nguyên khung')
