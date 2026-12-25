// Node.js + @napi-rs/canvas. Tọa độ tính theo điểm ảnh thiết kế.
const {createCanvas}=require('@napi-rs/canvas'), fs=require('fs')
const ink='#20152c',gold='#ffa135',light='#fff592',red='#db3351',skin='#ffbb7e',w='#fff6da',blue='#378acc',dark='#35325b'
let c,g
function start(W,H){c=createCanvas(W,H);g=c.getContext('2d');g.lineJoin='round';g.lineCap='round'}
function save(path){fs.mkdirSync(require('path').dirname(path),{recursive:true});fs.writeFileSync(path+'.png',c.toBuffer('image/png'))}
function pen(fill,b=ink,d=1.4){if(fill){g.fillStyle=fill;g.fill()}if(b){g.strokeStyle=b;g.lineWidth=d;g.stroke()}}
function poly(f,a,b,d){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();pen(f,b,d)}
function oval(x,y,r,h,f,b,d){g.beginPath();g.ellipse(x,y,r,h,0,0,7);pen(f,b,d)}
function line(f,d,...a){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);pen(null,f,d)}
function at(x,y,fn,a=0,s=1){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
function gem(x,y,r,f=gold){poly(f,[x-r,y,x,y-r,x+r,y,x,y+r],ink,.8);line(light,.8,x-r*.55,y,x,y-r*.55)}
module.exports={start,save,poly,oval,line,at,gem,ink,gold,light,red,skin,w,blue,dark,ctx:()=>g}
