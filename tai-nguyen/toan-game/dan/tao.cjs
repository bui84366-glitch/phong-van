const {start,save,at,gem,poly:P,line:L,oval:E,ink:I,gold:G,w:W,red:R,blue:B}=require('../ve.cjs'),{person,hues,hash}=require('../than.cjs'),{NGUOI}=require('../../../game/luat/nguoi.js'),{TOC}=require('../../../game/luat/lang.js'),fs=require('fs')
const poses=['dung','di-a','di-b','chao'],data={}
for(let t of new Set(Object.values(NGUOI).map(v=>v.nhom))){
 let ids=Object.keys(NGUOI).filter(k=>k!=='bach-moc'&&NGUOI[k].nhom===t)
 data[t]={ids,poses}
 start(4*96,ids.length*96)
 ids.forEach((id,j)=>poses.forEach((p,i)=>at(i*96+48,j*96+88,()=>{
 person(id,p,true)
 if(t==='nghe')at(-13,-21,()=>{
 let job=id.split('-')[0]
 if(job==='mi'){P(R,[-11,-3,9,-3,5,5,-6,5]);L(W,2,-10,-3,8,-3);L(G,1,-2,-4,6,-12)}
 if(job==='ren'){L(I,4,-6,7,3,-11);P('#8e9ca8',[-6,-14,8,-9,6,-4,-8,-9])}
 if(job==='ban'){P(W,[-5,-9,6,-9,6,6,-5,6]);for(let a of [-5,-2,1])L(I,1,-3,a,4,a)}
 if(job==='y'){E(0,-3,6,7,B);L(W,2,-3,-4,3,-4);L(W,2,0,-7,0,-1)}
 if(job==='cho'){E(0,0,7,5,G);gem(0,-1,4)}
 if(job==='chim'){E(-2,-6,6,5,W);P(G,[2,-7,8,-4,3,-3]);E(0,-7,1,1,I);P(B,[-2,-4,-12,-12,-11,-5,-5,-2])}
 })
 },0,.92)))
 save('dan/'+t)
}
const ids=Object.keys(TOC)
start(384,192)
ids.forEach((id,i)=>at(32+i%6*64,32+Math.floor(i/6)*64,()=>{
 let f=hues[i%12],m=3+i%6
 E(0,0,28,28,I);E(0,0,26,26,G);E(0,0,23,23,f)
 for(let k=0;k<m;k++)at(0,0,()=>{
 if(i<6)P(W,[-4,-10,0,-21,5,-13,0,-6])
 else if(i<12)P(W,[-2,-5,-7,-18,0,-20,4,-11,12,-10,4,-6])
 else {L(W,3,0,-10,0,-17);E(0,-17,3,3,G)}
 },k*2*Math.PI/m)
 gem(0,0,7,i%2?B:R)
}))
save('dan/huy-hieu')
fs.writeFileSync('dan/muc.json',JSON.stringify({dan:data,huyHieu:ids},null,1))
// Mảnh đặc trưng có neo riêng, không gộp nhận diện vào huy hiệu.
let slots=[]
start(384,192)
ids.forEach((id,i)=>at(32+i%6*64,32+Math.floor(i/6)*64,()=>{
 let [slot,draw]=[
 ['mat',()=>{for(let x of [-6,6])E(x,0,3,3,'#ebebff')}],
 ['toc',()=>{P(I,[-5,4,-17,-5,-10,-5,-15,-15,-6,-11,1,-23,6,-11,15,-15,9,2]);L(G,3,-5,3,6,3);E(-10,18,2,3,G)}],
 ['ma',()=>{for(let x of [-8,8])L(R,1.5,x,0,x+2,1,x+1,3,x-2,3,x-3,0,x-2,-2,x+3,-2)}],
 ['ma',()=>{for(let k of [-1,1])P(R,[k*6,0,k*12,-2,k*8,6],null)}],
 ['toc',()=>{P('#ffe3a3',[-3,-6,-14,-10,-21,0,-19,24,-12,16,-10,6,0,-1]);for(let k=0;k<5;k++)at(0,0,()=>E(0,-4,3,4,'#ff83b3'),k*1.257);gem(0,0,3)}],
 ['mat',()=>{L(I,2,-9,0,10,0);for(let x of [-6,6])E(x,0,5,4,I);P('#496747',[-13,5,13,5,10,13,-9,14])}],
 ['lung',()=>{E(0,4,12,14,'#d58644');E(0,-11,8,8,'#f2bc63');L(R,4,-7,-5,7,-5);gem(0,5,6)}],
 ['ma',()=>{for(let x of [-8,8])L('#7d3ba7',2,x-2,-4,x+2,0,x,5)}],
 ['lung',()=>{P(W,[-22,-11,-15,-21,0,-25,15,-21,22,-11,0,22]);for(let x of [-12,0,12]){L(I,1,x,-19,0,21);E(x,-12,3,4,'#804795')}}],
 ['dai',()=>{E(0,0,7,9,B);L(W,3,-3,-9,3,-9);L(W,1,-4,-3,-4,2)}],
 ['toc',()=>{P('#a4d6ff',[-7,-2,-17,-5,-16,23,-9,11,-4,1]);L(W,2,-8,5,5,-10);gem(4,-9,5,B)}],
 ['tran',()=>{for(let x of [-4,4])E(x,0,2,2,R,null)}],
 ['vai',()=>{L(I,2,-5,-4,1,3,4,-3,-4,0);E(1,6,1,1,I)}],
 ['mat',()=>{for(let x of [-6,6]){E(x,0,3,3,'#a00825');gem(x,0,1.5)}}],
 ['lung',()=>{L(I,6,-14,23,13,-23);L(B,3,-14,22,6,-12);L(G,3,0,-16,12,-9)}],
 ['co',()=>{L(I,9,-20,3,-4,0,10,0);for(let j=-16;j<10;j+=6)L(G,3,j,-3,j+2,3)}],
 ['dai',()=>{for(let x of [-10,10]){E(x,0,6,7,'#b87c52');L(W,2,x-5,-2,x+5,-2)}}],
 ['vai',()=>{P('#4c5068',[-9,-5,4,-8,11,1,3,6,-10,4]);for(let x of [-7,0,7])E(x,4,3,3,'#98a3b1')}]
 ][i]
 slots.push(slot);draw()
}))
save('dan/dau-toc')
fs.writeFileSync('dan/neo.json',JSON.stringify(Object.fromEntries(ids.map((id,i)=>[id,slots[i]])),null,1))
