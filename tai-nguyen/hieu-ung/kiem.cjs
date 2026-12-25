// Chỉ kiểm tài nguyên. Chạy từ bất kỳ thư mục nào, cần pngjs 7.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PNG}=require('pngjs');
const dir=process.argv[2]?path.resolve(process.argv[2]):__dirname;
const get=name=>fs.readFileSync(path.join(dir,name));
const book=JSON.parse(get('manifest.js').toString().replace(/^window\.PVFX = /,'').replace(/;\s*$/,''));
const {frame,rows,columns,frames,clips}=book;
assert.deepEqual([frame,rows,columns,frames],[[128,128],3,4,12]);
const n=Object.keys(clips).length;
assert.equal(fs.readdirSync(path.join(dir,'sheets')).filter(x=>x.endsWith('.png')).length,n);
if(fs.existsSync(path.join(dir,'manifest.json')))assert.deepEqual(JSON.parse(get('manifest.json')),book);
const all=new Set();let total=0;
for(const [id,m] of Object.entries(clips)){
  assert.equal(m.src,'sheets/'+id+'.png');
  assert(m.anchor.length===2 && m.anchor.every(x=>Number.isInteger(x)&&x>=0&&x<128),id);
  assert(m.durationMs>0 && typeof m.loop==='boolean' && m.at && m.group && m.label && m.note,id);
  const img=PNG.sync.read(get(m.src)),seen=new Set();
  assert.deepEqual([img.width,img.height,img.colorType],[512,384,6]);
  for(let i=0;i<12;i++){
    const f=new PNG({width:128,height:128});
    PNG.bitblt(img,f,(i%4)*128,Math.floor(i/4)*128,128,128,0,0);
    let visible=0;
    for(let y=0;y<128;y++)for(let x=0;x<128;x++){
      const a=f.data[(x+y*128)*4+3];
      if(a>64)visible++;
      if((x===0||x===127||y===0||y===127)&&a)throw Error(id+' chạm biên ở '+i);
    }
    assert(visible>16 && visible<15000,id+' '+i);
    const key=f.data.toString('base64');seen.add(key);
    if(fs.existsSync(path.join(dir,'frames'))){
      const loose=PNG.sync.read(get('frames/'+id+'/'+String(i).padStart(2,'0')+'.png'));
      assert.deepEqual([loose.width,loose.height],[128,128]);assert(loose.data.equals(f.data),id);
    }
  }
  assert.equal(seen.size,12,id);
  all.add(img.data.toString('base64'));total+=seen.size;
}
assert.equal(all.size,n);
const motion=require('../../game/luat/di-chuyen.js');
assert.equal(clips['vet-lao'].durationMs,1000*motion.NGUOI.neGiay);
for(const [k,v] of Object.entries(motion.DON))assert.equal(clips['bao-'+k].durationMs,1000*v.bao);
console.log('Đạt',n,'bảng,',total,'khung và thời gian né, báo đòn.');
const {HIEU,THUAT}=require('../../game/luat/thuat.js');
for(const [id,name] of Object.entries(HIEU))assert.equal(clips['tt-'+id].label,name);
const legacy=path.resolve(__dirname,'../../bo-tai-nguyen');
const before=JSON.parse(fs.readFileSync(path.join(legacy,'hieu-ung/manifest.json')));
assert.deepEqual(JSON.parse(fs.readFileSync(path.join(legacy,'data.js'),'utf8').replace(/^const FX =\s*/,'')),before);
const map=JSON.parse(fs.readFileSync(path.join(__dirname,'thuat.json')));
assert.deepEqual(Object.keys(map).sort(),Object.keys(THUAT).sort());
for(const [id,t] of Object.entries(THUAT)){
  const m=map[id];
  assert.equal(m.ten,t.ten,id);assert.equal(m.chuanBi,t.an.length?'ket-an':null,id);
  assert(m.chinh && m.rieng.trim().length>0,id);
  for(const key of [m.chuanBi,m.chinh,m.cham]){
    if(key===null)continue;
    if(key.startsWith('cu/')){
      const old=before.clips[key.slice(3)];
      assert(old && fs.existsSync(path.join(legacy,'hieu-ung',old.src)),key);
    }else assert(Object.hasOwn(clips,key),id+' '+key);
  }
}
console.log('Đã đối chiếu',Object.keys(map).length,'mã thuật và',Object.keys(HIEU).length,'trạng thái.');

// Mã chính không được mượn hình riêng của thuật khác.
const owners=new Map()
for(const [id,m] of Object.entries(map)){
  const variants=m.bienThe?Object.values(m.bienThe):[m.chinh]
  const expected=id==='trieu-hoi'?8:id==='cau-xoay-he'?5:1
  assert.equal(variants.length,expected,id)
  assert(variants.includes(m.chinh),id)
  for(const k of variants){
    assert(Object.hasOwn(clips,k),k)
    assert(!owners.has(k),k+' trùng '+owners.get(k))
    owners.set(k,id)
    if(k.startsWith('r-'))assert.equal(clips[k].note,m.rieng,id)
  }
  if(m.coSo)assert(m.coSo.startsWith('cu/')?before.clips[m.coSo.slice(3)]:clips[m.coSo],id)
}
for(const k of Object.keys(clips))if(k.startsWith('r-'))assert(owners.has(k),k)
console.log('Đã kiểm',owners.size,'hình chính và biến thể, không dùng trùng mã.')
