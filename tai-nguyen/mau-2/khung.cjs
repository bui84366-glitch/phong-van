// Ba dáng đứng dung.png, thay.png và moc.png đã tách sẵn. Chỉ dựng lại chín tư thế động.
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const fs=require('fs')
process.chdir(__dirname)
async function tao(){
 const bang=await loadImage('dong-tac.png')
 const ten=['chay-a','chay-qua','chay-b','dam','da','nem','nhay','ket-an','trung-don']
 for(const [i,id] of ten.entries()){
  const c=createCanvas(160,144),g=c.getContext('2d')
  const x=i%3*418,y=Math.floor(i/3)*418
  const [cx,cy]=[[215,354],[215,364],[212,360],[209,780],[205,780],[200,778],[219,1155],[208,1193],[208,1194]][i]
  const k=112/316
  g.drawImage(bang,x,y,418,418,80-cx*k,136-(cy-y)*k,418*k,418*k)
  fs.writeFileSync(id+'.png',c.toBuffer('image/png'))
 }
}
tao()
