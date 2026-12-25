// Chạy từ tai-nguyen/toan-game. Chọn khung rõ nhất theo tổng độ đục.
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const fs=require('fs'),assert=require('assert/strict')
const {THUAT}=require('../../../game/luat/thuat.js')
const fx=require('../../hieu-ung/thuat.json')
global.window={}
require('../../hieu-ung/manifest.js')
const {clips,frames,columns,frame:[w,h]}=window.PVFX
async function tao(){
 const ids=Object.keys(THUAT)
 assert.equal(ids.length,128)
 const atlas=createCanvas(1024,512),g=atlas.getContext('2d')
 const cell=createCanvas(w,h).getContext('2d'),muc={}
 for(const [n,id] of ids.entries()){
  const ma=fx[id].chinh
  const sheet=await loadImage('../hieu-ung/'+clips[ma].src)
  let best=0,rect,k
  for(let i=0;i<frames;i++){
   const x=i%columns*w,y=Math.floor(i/columns)*h
   cell.clearRect(0,0,w,h)
   cell.drawImage(sheet,x,y,w,h,0,0,w,h)
   const a=cell.getImageData(0,0,w,h).data
   let l=w,t=h,r=0,b=0,sum=0
   for(let j=0;j<w*h;j++){
    const alpha=a[j*4+3]
    if(alpha<60)continue
    sum+=alpha
    const u=j%w,v=Math.floor(j/w)
    l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v)
   }
   if(sum>best){best=sum;rect=[x+l,y+t,r-l+1,b-t+1];k=i}
  }
  assert.ok(best,id)
  const x=n%16*64,y=Math.floor(n/16)*64
  muc[id]={x,y,ma,khung:k}
  g.save();g.translate(x,y)
  const bg=g.createLinearGradient(0,2,0,62)
  bg.addColorStop(0,'#95eaff');bg.addColorStop(.49,'#308be1');bg.addColorStop(1,'#163c85')
  for(const [inset,color] of [[2,'#402038'],[4,'#dc6729'],[6,'#ffde80'],[8,bg]]){
   g.fillStyle=color;g.beginPath();g.roundRect(inset,inset,64-2*inset,64-2*inset,9-inset/2);g.fill()
  }
  const scale=44/Math.max(rect[2],rect[3]),a=rect[2]*scale,b=rect[3]*scale
  g.shadowColor='#11132f';g.shadowBlur=3;g.shadowOffsetY=2
  const icon={"phan-than":"clone","bien-than":"portrait","loc-la":"dash","cau-lua":"fire",kunai:"kunai","phi-tieu":"star"}[id]
  if(icon){
   muc[id]={x,y,icon}
   g.drawImage(await loadImage("../../bo-tai-nguyen/hinh/icons/"+icon+".png"),9,9,46,46)
  }else g.drawImage(sheet,...rect,32-a/2,32-b/2,a,b)
  g.restore()
 }
 fs.writeFileSync('bieu-tuong/thuat.png',atlas.toBuffer('image/png'))
 fs.writeFileSync('bieu-tuong/muc.json',JSON.stringify(muc,null,2)+'\n')
}
tao()
