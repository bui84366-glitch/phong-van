// Lập dữ liệu nhỏ để mở bằng file:// mà không cần máy chủ. Kiểm lại nếu không có --xuat.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const load=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8'))
const sound=load('thuat.json'), visual=load('../hieu-ung/thuat.json')
const {THUAT,NHOM}=require('../../game/luat/thuat.js')
const sheets=JSON.parse(fs.readFileSync(path.join(__dirname,'../hieu-ung/manifest.js'),'utf8').replace(/^window\.PVFX = /,'').replace(/;\s*$/,'')).clips
const old=load('../../bo-tai-nguyen/hieu-ung/manifest.json').clips
const names='ao:Ảo thuật|ban-tay:Chắp tay|bang:Băng vỡ|bo:Đàn bọ|buoc-chan:Bước chân đất|buoc-da:Bước trên đá|canh-bao:Báo nguy|cat:Cát trượt|chan:Khiên|chon:Chọn|chop:Điện tích|chuong:Chuông|da:Đá trúng|da-lan:Đá lăn|dam:Đấm|day:Dây siết|doc:Bọt độc|giay-cat:Giấy tách|giay-chay:Giấy cháy|giay-nhan:Giấy nhăn|giay-uot:Giấy ướt|giay-vun:Giấy vụn|gio-lon:Gió lớn|go-chan:Bước trên gỗ|go-moc:Chạm mộc nhân|ha:Gục|hien:Ảo ảnh|hoa:Đốm lửa|hoi:Hồi phục|ket-an:Kết ấn|khoa:Khóa|khoi:Khói|kiem:Lưỡi kiếm|kim-loai:Chạm kim loại|la:Lá|len:Lên cấp|loi:Tia điện|lua-lon:Lửa bùng|luot-gio:Lướt gió|mo-giay:Mở giấy|ne:Né|nhan:Nhặt đồ|nhay:Nhảy|no:Nổ|nuoc-chan:Bước trên nước|pha-an:Phá ấn|phong:Gió xoáy|set:Sét|song:Sóng|suc:Tụ sức|thieu:Thiếu điều kiện|tho:Đất đá|thuy:Nước|tiep-dat:Tiếp đất|ui-dong:Đóng túi|ui-mo:Mở túi|va-dap:Va đập|vat-nem:Vật ném|xich:Xích|xoay:Xoáy'
const label=Object.fromEntries(names.split('|').map(x=>x.split(':')))
const fmt=(folder,channels)=>fs.readdirSync(path.join(__dirname,folder)).filter(x=>x.endsWith('.wav')).map(name=>{
  const w=fs.readFileSync(path.join(__dirname,folder,name))
  assert.equal(w.toString('ascii',0,4),'RIFF')
  assert.equal(w.toString('ascii',8,12),'WAVE')
  assert.equal(w.readUInt16LE(20),1)
  assert.equal(w.readUInt16LE(22),channels)
  assert.equal(w.readUInt32LE(24),48000)
  assert.equal(w.readUInt16LE(34),16)
  assert.equal(w.readUInt32LE(4),w.length-8)
  return name.slice(0,-4)
}).sort()
const keys=o=>Object.keys(o).sort()
const music={'san-nang':'Sân nắng','vuot-deo':'Vượt đèo','tran-bao':'Trận bão','sau-mua':'Sau mưa'}
assert.deepEqual(fmt('tieng',1),keys(label))
assert.deepEqual(fmt('nhac',2),keys(music))
assert.deepEqual(keys(sound),keys(THUAT))
assert.deepEqual(keys(visual),keys(THUAT))
const data={}
for(const [id,s] of Object.entries(sound)){
  const v=visual[id],t=THUAT[id]
  assert.equal(s.ten,t.ten,id)
  assert.equal(v.ten,s.ten,id)
  assert.equal(s.nhom,t.nhom,id)
  assert.equal(s.mo,t.mo,id)
  assert.equal(!!s.chuanBi,!!t.an.length,id)
  assert.equal(!!s.cham,!!v.cham,id)
  assert.equal(s.kichHoat==='buoc',t.kieu==='bi-dong',id)
  const phases=['chuanBi','chinh','cham'].map(k=>{
    if(!v[k]){assert.equal(s[k],null,id);return null}
    const item=v[k].startsWith('cu/')?old[v[k].slice(3)]:sheets[v[k]]
    assert(item && label[s[k]],id+' '+k)
    return [v[k],s[k]]
  })
  data[id]=[s.ten,NHOM[s.nhom],s.mo,phases,s.kichHoat]
}
const file=path.join(__dirname,'nghe.js')
const js='// Tạo bằng node danh-muc.cjs --xuat. Không sửa tay.\nwindow.THU_AM = '+JSON.stringify({label,music,data})+';\n'
if(process.argv.includes('--xuat'))fs.writeFileSync(file,js)
else assert.equal(fs.readFileSync(file,'utf8'),js,'Chạy lại node danh-muc.cjs --xuat')
console.log(keys(data).length+' thuật, '+keys(label).length+' hiệu ứng, '+keys(music).length+' nhạc, khớp dữ liệu và tệp.')

// Ngăn bảng hướng dẫn trỏ vào mã đã bỏ hoặc nhầm chặng tùy chọn thành chặng chính.
const guide=fs.readFileSync(path.join(__dirname,'38-CHANG.md'),'utf8')
const rows=guide.split(/\r?\n/).filter(s=>/^\| P\d{2} \|/.test(s)).map(s=>s.split('|').map(x=>x.trim()))
const route=require('../../game/luat/suc-manh.js').CHANG.map(c=>c.id).filter(id=>id!=='HV')
assert.deepEqual(rows.map(r=>r[1]),Array.from({length:38},(_,i)=>'P'+String(i+1).padStart(2,'0')))
assert.deepEqual(rows.filter(r=>r[2]==='Chính').map(r=>r[1]),route)
for(const [branch,size] of Object.entries({'Phụ':6,'Săn chung':2,'Sách':6,'Hậu chiến':3}))
  assert.equal(rows.filter(r=>r[2]===branch).length,size,branch)
const papers=guide.split(/\r?\n/).filter(s=>s.includes(' / cu/paper-')&&!/^\| P\d{2} \|/.test(s)).map(s=>s.split('|')[2].trim())
assert.deepEqual(papers,['giay-chay / cu/paper-flame','giay-cat / cu/paper-wind','giay-nhan / cu/paper-storm','giay-vun / cu/paper-dust','giay-uot / cu/paper-aqua'])
for(const pair of [...rows.map(r=>r[3]),...papers]){
  const [s,v]=pair.split(' / ')
  assert(Object.hasOwn(label,s),pair)
  const prev=v.startsWith('cu/'), clip=prev?old[v.slice(3)]:sheets[v]
  assert(clip&&fs.existsSync(path.join(__dirname,prev?'../../bo-tai-nguyen/hieu-ung':'../hieu-ung',clip.src)),pair)
}
console.log('38 chặng, 5 kết quả thử giấy khớp tệp âm thanh và hình.')
