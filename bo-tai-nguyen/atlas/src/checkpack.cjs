#!/usr/bin/env node
'use strict';
// Independent read-only checker. Run with: node checkpack.cjs DIR
const fs = require('node:fs');
const path = require('node:path');
const {PNG} = require('pngjs');
const sourceRoot = path.resolve(__dirname,'../..');
const originals = new Map([['actors.json', 'hinh/sprites'], ['effects.json', 'hieu-ung/frames']]);
originals.set("trainee.json","atlas/loose/trainee"); originals.set("icons.json","atlas/loose/icons256"); originals.set("icons32.json","atlas/loose/icons32");
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const natural = n => Number.isSafeInteger(n) && n >= 0;
const size = s => object(s) && natural(s.w) && natural(s.h) && s.w > 0 && s.h > 0;
const rect = (r, bounds) => size(r) && natural(r.x) && natural(r.y) &&
  r.x + r.w <= bounds.w && r.y + r.h <= bounds.h;
function check(condition, message) { if (!condition) throw Error(message); }
function* jsonFiles(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes: true})) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) yield* jsonFiles(file);
    else if (item.isFile() && /\.json$/i.test(item.name)) yield file;
  }
}
function readPng(file, page = false) {
  const bytes = fs.readFileSync(file);
  if (page) {
    check(bytes.length >= 24 && bytes.readUInt32BE(16) <= 2048 && bytes.readUInt32BE(20) <= 2048,
      'PNG bị thiếu dữ liệu hoặc vượt giới hạn 2048 × 2048');
  }
  return PNG.sync.read(bytes, {checkCRC: true});
}
function checkAnimations(animations, frames) {
  if (animations === undefined) return;
  check(object(animations) || Array.isArray(animations), 'animations phải là danh sách hoặc đối tượng');
  function refs(seq, id) {
    check(Array.isArray(seq) && seq.length, 'Danh sách khung rỗng hoặc sai dạng: ' + id);
    for (const name of seq)
      check(typeof name === 'string' && Object.hasOwn(frames,name), id + ' thiếu khung ' + JSON.stringify(name));
  }
  if (Array.isArray(animations) && animations.every(a => typeof a === 'string')) {
    if (animations.length) refs(animations,'animations');
    return;
  }
  for (const [id, anim] of Object.entries(animations)) {
    refs(Array.isArray(anim) ? anim : anim?.frames, anim?.name || id);
  }
}
function pageCheck(file, doc) {
  const {frames,meta} = doc;
  const source = originals.get(path.basename(file));
  const entries = Object.entries(frames);
  check(entries.length, 'Atlas rỗng');
  check(typeof meta.image === 'string' && /\.png$/i.test(meta.image), 'meta.image cần chỉ đến PNG');
  const im = readPng(path.resolve(path.dirname(file),meta.image),true);
  const bounds = {w:im.width,h:im.height};
  if (meta.size !== undefined)
    check(size(meta.size) && meta.size.w === im.width && meta.size.h === im.height, 'meta.size khác kích thước PNG');
  const placed = [];
  let compared = 0, visible = 0;
  for (const [key, data] of entries) {
    const ok = (condition,msg) => check(condition,key + ' · ' + msg);
    ok(key && key.split('/').every(s => s && s !== '..' && s !== '.') &&
      !/\\|\.[a-z0-9]+$/i.test(key), 'Tên khung phải là đường dẫn tương đối không đuôi');
    ok(object(data), 'Dữ liệu khung không hợp lệ');
    const {frame:f,sourceSize:s,spriteSourceSize:b,pivot:p,trimmed,rotated} = data;
    ok(rect(f,bounds), 'frame nằm ngoài PNG hoặc sai kiểu');
    ok(size(s) && rect(b,s), 'Khung sau khi đặt lại nằm ngoài sourceSize');
    ok(f.w === b.w && f.h === b.h, 'Kích thước frame lệch với spriteSourceSize');
    ok(rotated === false, 'rotated phải bằng false');
    ok(typeof trimmed === 'boolean' && (trimmed || (s.w === f.w && s.h === f.h)), 'Cờ trimmed không đúng');
    ok(object(p) && [p.x,p.y].every(v => Number.isFinite(v) && v >= 0 && v <= 1), 'pivot ngoài [0,1]');
    for (const [other,r] of placed) {
      const gap = Math.max(r.x - f.x-f.w, f.x-r.x-r.w, r.y-f.y-f.h, f.y-r.y-r.h);
      ok(gap >= 4, 'Khoảng cách tới ' + other + ' chỉ ' + gap + ' px, cần tối thiểu 4 px');
    }
    placed.push([key,f]);
    let count = 0;
    // The packed rectangle can touch visible content. Its reconstructed outer canvas must not.
    for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) {
      const a = im.data[4*((y+f.y)*im.width + x+f.x)+3];
      if (!a) continue;
      count++;
      if (x+b.x === 0 || y+b.y === 0 || x+b.x === s.w-1 || y+b.y === s.h-1)
        ok(false,'Nét chạm mép khung gốc tại ('+(x+b.x)+','+(y+b.y)+')');
      if (x+f.x === 0 || y+f.y === 0 || x+f.x === im.width-1 || y+f.y === im.height-1)
        ok(false,'Nét chạm mép PNG atlas');
    }
    ok(count > 0, 'Ảnh hoàn toàn trong suốt');
    visible += count;
    if (source) {
      const orig = readPng(path.join(sourceRoot,source,key+'.png'));
      ok(orig.width === s.w && orig.height === s.h, 'sourceSize khác kích thước tệp gốc');
      // Outside the trimmed region the reconstructed sprite is exactly transparent.
      for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
        const inside = x>=b.x && y>=b.y && x<b.x+b.w && y<b.y+b.h;
        const i = 4*(y*s.w+x), j = 4*((y-b.y+f.y)*im.width+x-b.x+f.x);
        const a = inside ? im.data[j+3] : 0;
        if (a !== orig.data[i+3] || (a && (orig.data[i]!==im.data[j] || orig.data[i+1]!==im.data[j+1] || orig.data[i+2]!==im.data[j+2])))
          ok(false,'Khác PNG gốc tại ('+x+','+y+')');
      }
      compared++;
    }
  }
  checkAnimations(doc.animations,frames);
  checkAnimations(meta.animations,frames);
  return {frames:entries.length,compared,visible,width:im.width,height:im.height};
}
function main(dir) {
  check(dir, 'Dùng lệnh node checkpack.cjs DIR');
  let total = 0, compared = 0, failed = 0, pages = 0;
  for (const file of jsonFiles(dir)) {
    const label = path.relative(dir,file);
    try {
      const doc = JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
      if (!(object(doc?.frames) && doc?.meta?.image !== undefined)) {
        check(!originals.has(path.basename(file)), 'Thiếu frames hoặc meta.image');
        continue;
      }
      const result = pageCheck(file,doc);
      pages++; total+=result.frames; compared+=result.compared;
      console.log('PASS',label,result.width+'×'+result.height,'·',result.frames,'khung ·',result.compared,'khớp gốc ·',result.visible,'pixel có alpha');
    } catch (error) {
      console.error('FAIL',label,error.message); failed++;
    }
  }
  check(!failed, failed+' tệp không đạt');
  check(pages, 'Không tìm thấy atlas trong thư mục');
  console.log('PASS',pages,'atlas ·',total,'khung ·',compared,'khung đối chiếu với PNG gốc');
}
if (require.main === module) {
  try { main(process.argv[2]); }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports={pageCheck};
