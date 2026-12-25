const {PNG}=require('pngjs'),fs=require('fs'),crypto=require('crypto')
let seen=new Map(),total=0,errors=0
function check(path,w,h,ids){
 const a=PNG.sync.read(fs.readFileSync(path+'.png'))
 if(a.width%w||a.height%h)throw Error(path)
 for(let y=0;y<a.height;y+=h)for(let x=0;x<a.width;x+=w){
 let label=path+' '+(ids?.[y/h]||y/h)+' '+x/w,raw=Buffer.alloc(w*h*4),count=0,border=false
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 let k=((y+j)*a.width+x+i)*4
 if(a.data[k+3]>50){
 count++
 raw.writeUInt32LE(a.data.readUInt32LE(k),(j*w+i)*4)
 if(!i||!j||i==w-1||j==h-1)border=true
 }}
 if(!count||border){errors++;console.log('Biên/rỗng',label)}
 let key=crypto.createHash('sha256').update(raw).digest('hex')
 if(seen.has(key)){errors++;console.log('Trùng',label,seen.get(key))}
 seen.set(key,label);total++
 }}
for(let [p,o] of Object.entries(require('./doi-thu/muc.json')))check('doi-thu/'+p,112,112,o.ids)
check('nguoi-choi/nu',384,320)
check('nguoi-choi/phu-kien',32,32)
for(let [k,v] of Object.entries(require("./dan/muc.json").dan))check("dan/"+k,96,96,v.ids)
check("dan/huy-hieu",64,64)
check("dan/dau-toc",64,64)
check("bieu-tuong/thuat",64,64)
console.log({total,errors});process.exitCode=errors?1:0
