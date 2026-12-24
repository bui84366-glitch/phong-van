/* Xuất bằng Node.js và @napi-rs/canvas. Đứng trong thư mục này khi chạy. */
const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),pi=Math.PI,cos=Math.cos,sin=Math.sin
let g,f,t
const atlas={}, rnd=n=>{let r=sin(n*314.321)*943.23;return r-Math.floor(r)}
function poly(p,c,s,w=1){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.lineJoin='round';if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}g.fillStyle=c;g.fill()}
function line(p,c,w){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=w;g.lineJoin='round';g.strokeStyle=c;g.stroke()}
function oval(x,y,w,h,c){g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.fillStyle=c;g.fill()}
function glow(x,y,r,c){let grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c+'bc');grad.addColorStop(1,c+'00');oval(x,y,r,r,grad)}
function star(x,y,s,c='#fffde2'){poly([[x,y-s],[x+s*.22,y-s*.18],[x+s*.7,y],[x+s*.22,y+s*.18],[x,y+s],[x-s*.22,y+s*.18],[x-s*.7,y],[x-s*.22,y-s*.18]],c)}
function trail(x,y,r,a,b,w,c,h=1){let p=[];for(let k of [1,-1])for(let i=0;i<=30;i++){let u=k===1?i/30:1-i/30,d=r+k*w*sin(u*pi)/2,v=a+(b-a)*u;p.push([x+cos(v)*d,y+sin(v)*d*h])}poly(p,c)}
function sparks(x,y,n,r,c,angle=0,arc=2*pi,age=t){for(let i=0;i<n;i++){let a=angle+rnd(i+4)*arc,l=r*(.5+rnd(i+23)*.48),b=l*(1-(1-age)**2),dx=cos(a),dy=sin(a),z=1.6*(1-age*.7);poly([[x+b*dx,y+b*dy],[x+(b-z*2)*dx-dy*z,y+(b-z*2)*dy+dx*z],[x+(b-z*7)*dx,y+(b-z*7)*dy],[x+(b-z*2)*dx+dy*z,y+(b-z*2)*dy-dx*z]],i%2?c:'#ffffe2')}}
function strip(key,label,duration,loop,paint,anchor=[64,64]){
 let sheet=createCanvas(512,384),ctx=sheet.getContext('2d');fs.mkdirSync('frames/'+key,{recursive:true})
 for(f=0;f<12;f++){
 t=f/11;let tile=createCanvas(128,128);g=tile.getContext('2d');paint()
 ctx.drawImage(tile,f%4*128,Math.floor(f/4)*128)
 fs.writeFileSync('frames/'+key+'/'+String(f).padStart(2,'0')+'.png',tile.toBuffer('image/png'))
 }
 fs.writeFileSync('sheets/'+key+'.png',sheet.toBuffer('image/png'))
 atlas[key]={label,src:'sheets/'+key+'.png',durationMs:duration,loop,anchor}
}
strip('slash','Liên hoàn trảm',200,false,()=>{
 let a=-2.25+t**2*3.7,b=-1.8+4.1*(1-(1-t)**3),z=.25+.8*sin(pi*t)
 glow(55+cos(b)*44,64+sin(b)*44,16,'#24ceff')
 for(let [r,w,c,shift] of [[46,18,'#1c57cddd',0],[47,13,'#1aeaff',0],[49,7,'#ffffff',.02],[56,2,'#cffaff',-.3],[34,3,'#7bfaff',-.5]])trail(55,64,r,a+shift,b+shift,w*z,c)
 star(55+cos(b)*45,64+sin(b)*45,9*z);sparks(64,64,14,61,'#7efbff',-1.65,3.3)
})
strip('star','Phi tiêu',300,true,()=>{
 glow(85,64,36,'#59bcff')
 for(let j=0;j<7;j++){let x=4+35*rnd(j)+8*sin((j+f/12)*pi*2),y=48+j*5.3;poly([[x,y],[82,y-2],[86,y+2]],j%2?'#69faff':'#3278daaa')}
 g.translate(86,64);g.rotate(f*pi/6)
 for(let k=0;k<4;k++){g.rotate(pi/2);trail(0,0,28,.1,1.6,2,'#a5ffff');poly([[0,0],[-7,-13],[9,-26],[5,-11],[10,-3]],'#929cd1','#172245',3);poly([[0,0],[9,-26],[5,-11],[10,-3]],'#fbffff');poly([[-7,-13],[9,-26],[0,-12]],'#67dbff')}
 oval(0,0,7,7,'#e2fbff');oval(0,0,4,4,'#122247')
},[86,64])
strip('fire','Hỏa cầu',400,true,()=>{
 glow(81,64,44,'#ff5105')
 for(let i=0;i<4;i++){let s=[30,25,19,12][i],c=['#bb1b26','#ff5214','#ffbd11','#ffffad'][i];for(let j=-2;j<=2;j++){let a=pi*(f/6+j*.73+i*.2),y=64+j*s*.33,x=82-s*(1.95+.49*sin(a));poly([[x,y+8*cos(a)+j*7],[x+s*.64,y+4*sin(a)],[83,y-s*.48],[86,y+s*.5],[x+s*.65,y+6]],c)}oval(82,64,s,s*.9,c);trail(81,64,s+2,pi*f/6+i,pi*f/6+i+3,4,i===3?'#fff':'#ffcf29')}
 oval(86,62,9,8,'white');for(let j=0;j<9;j++){let u=(f/12+rnd(j))%1;star(82-72*u,64+(j%2?1:-1)*(25+8*sin(j+u*5)),3*(1-u),'#ffb014')}
},[82,64])
strip('bolt','Lôi trận',410,false,()=>{
 let z=.25+.75*sin(pi*t);glow(64,93,33,'#935bff')
 for(let k=0;k<3;k++){let p=[[64,10]];for(let i=1;i<=9;i++)p.push([64+(rnd(i+Math.floor(f/2)*12+k*75)-.5)*(k?70:24),i*10+3]);p.push([64,101]);for(let [w,c] of [[13,'#723bfa77'],[7,'#7533ed'],[4,'#73deff'],[2,'white']])line(p,c,w*z*(k?.42:1))}
 for(let k=0;k<2;k++)trail(64,101,24+24*t,t*7+k*pi,t*7+k*pi+4,5*z,k?'#a773ff':'#e6ffff',.21)
 sparks(64,101,18,55,'#bb9dff',pi,pi);star(64,101,15*z)
},[64,101])
strip('dash','Ảnh bộ',320,false,()=>{
 for(let i=0;i<17;i++){let y=27+rnd(i+25)*72,x=4+32*rnd(i)+22*t,h=2+7*rnd(i+43),b=93+26*rnd(i+1);poly([[x,y],[b-17,y-h],[b,y-4],[b-25,y+1]],['#088c9b','#31f2ce','#e5fffa'][i%3])}
 for(let k=0;k<4;k++)trail(83,64,26+k*4,-2.2+t*1.4,1.7+t*1.1,5,k%2?'#45ffca':'#d6ffff')
 glow(90,64,35,'#16ffc9')
},[100,64])
strip('heal','Hồi phục',780,false,()=>{
 let z=.12+.88*sin(t*pi)
 glow(64,79,46,'#1edb7c')
 for(let k=0;k<3;k++){let a=t*8+k*pi*.67;trail(64,102-t*35+k*5,36+k*4,a,a+4,8*z,['#51ffad','#edffb8','#06cba6'][k],.31)}
 for(let k=0;k<9;k++){let u=(t*.94+rnd(k))%1,x=64+sin(k*7+u*3)*38,y=102-u*88,s=7*sin(pi*u);if(k%3)star(x,y,s+1);else{g.fillStyle='#aeff94';g.fillRect(x-s,y-s/3,2*s,2*s/3);g.fillRect(x-s/3,y-s,2*s/3,2*s)}}
},[64,112])
strip('hit','Chạm mục tiêu',200,false,()=>{let z=1-.95*t;glow(64,64,40*z,'#ff8433');sparks(64,64,24,60,'#ffbd22',0,2*pi,t*.87+.12);star(64,64,36*z);g.translate(64,64);g.rotate(.9);star(0,0,25*z,'#fff48c')})
strip('burst','Lửa vỡ',480,false,()=>{
 let z=1-t*.95;glow(64,64,55,'#ff5a09')
 for(let k=0;k<10;k++){let a=k*.628,r=11+t*34,x=64+r*cos(a),y=64+r*sin(a)-9*t;for(let [s,c] of [[19,'#ab2733'],[16,'#fc5312'],[11,'#ffb116'],[7,'#ffef63']])oval(x-s*.25*cos(a),y-s*.25*sin(a),s*z,s*z,c)}
 star(64,64,43*z);sparks(64,64,17,62,'#ffe120')
})
function paper(){
 poly([[35,26],[90,26],[95,31],[95,103],[35,103]],'#bd8542','#351e30',4)
 poly([[34,24],[88,24],[93,29],[93,100],[34,100]],'#ffefbd','#452539',2)
 line([[37,95],[37,27],[86,27]],'#ffffeb',2)
 for(let i=0;i<7;i++)line([[42,38+i*8],[82-rnd(i+8)*12,38+i*8]],'#efd79a',1)
 for(let i=0;i<4;i++){g.save();g.translate(64,62);g.rotate(pi/2*i);poly([[0,-2],[-6,-8],[0,-15],[6,-8]],'#bb7338');g.restore()}
}
for(const [key,label] of Object.entries({flame:'Hỏa · Cháy',wind:'Phong · Tách đôi',storm:'Lôi · Nhăn',dust:'Thổ · Vụn',aqua:'Thủy · Ướt'})){
strip('paper-'+key,label,900,false,()=>{
 if(!f){paper();return}
 let u=Math.min(1,t*1.17)
 if(key==='wind'){
 for(let d of [-1,1]){g.save();g.translate(64+u*13*d,64+u*u*5);g.rotate(u*.17*d);g.translate(-64,-64);g.beginPath();g.rect(d===1?64:0,0,64,128);g.clip();paper();line([[64,23],[64,103]],'#6ac4ab',2);g.restore()}
 let a=t*3;for(let i of [0,1])trail(64,64,54,a+pi*i,a+2.4+pi*i,4,'#8afcdf',.7)
 let y=19+t*89;glow(64,y,13,'#67ffdf');star(64,y,8)
 }else if(key==='flame'){
 let y=101-73*t;g.save();g.beginPath();g.rect(0,0,128,y);g.clip();paper();g.restore()
 for(let k=0;k<8;k++){let x=38+k*7,h=9+12*rnd(k+f*13),d=sin(k+t*14)*6;for(let [s,c] of [[1.3,'#b53419'],[1,'#ff6509'],[.65,'#ffcc1d'],[.37,'#ffffbb']]){poly([[x-5*s,y],[x-5*s,y-h*.6*s],[x+d,y-h*s],[x+6*s,y-h*.28*s],[x+4*s,y]],c);oval(x,y,5*s,5*s,c)}}
 glow(64,y,25,'#ff9a00');for(let k=0;k<15;k++)star(34+60*rnd(k+3),Math.max(6,y-34*rnd(k+f*15)),2,'#ffb21c')
 }else if(key==='storm'){
 g.save();g.translate(64,64);g.scale(1-u*.28,1-u*.35);g.translate(-64,-64);paper()
 for(let j=0;j<5;j++)for(let i=0;i<4;i++){let x=35+14*i,y=26+j*14,p=[x+7+4*sin(i+j),y+6+3*cos(i-j)];g.globalAlpha=u;poly([[x,y],[x+14,y],p],'#fff6da');poly([[x+14,y],[x+14,y+14],p],'#ca9d66');poly([[x,y],[x,y+14],p],'#e4b675');line([[x,y],p,[x+14,y+14]],'#a57256',1)}
 g.restore()
 for(let d of [-1,1]){let p=Array.from({length:8},(_,i)=>[64+d*(24+14*rnd(f*12+i)),26+i*10]);line(p,'#9352ee',5);line(p,'#fff9f9',1.7)}
 }else if(key==='dust'){
 for(let i=0;i<8;i++)for(let j=0;j<10;j++){
 let n=i*11+j,u=Math.min(1,Math.max(0,(t-.48*rnd(n+77)) *1.83)),x=37+i*7.4+u*46*(rnd(n+11)-.5),y=28+j*7.5;y+=(108+8*rnd(n+9)-y)*u*u
 g.save();g.translate(x,y);g.rotate(6*u*rnd(n));let s=4-2*u;poly([[-s,-s],[s,-s],[s*.8,s],[-s,s]],u>.2?['#ffcf77','#b96d37','#fee4a4'][n%3]:'#ffecba','#845339',.7);g.restore()}
 }else{
 paper();g.save();g.beginPath();g.rect(35,27,57,72);g.clip()
 for(let k=0;k<8;k++)oval(64+17*cos(k*5),60+24*sin(k*5),u*(27+k%3),u*29,'#3c9ad641')
 for(let k=0;k<6;k++)line([[36,38+11*k],[54,36+11*k],[79,39+11*k],[91,38+11*k]],'#effcff8c',1)
 g.restore();for(let k=0;k<5;k++){let x=40+k*11,y=62+((f*6+9*k)%55),r=2+2*t;poly([[x,y-2*r],[x+r,y],[x-r,y]],'#39aafa');oval(x,y,r,r,'#1c9bff');oval(x-1,y-1,1.25,1.25,'#fffffa')}
 }
})
}
// academy
strip('wind','Phong đao',400,true,()=>{
 glow(79,64,39,'#17d1bb')
 for(let j=0;j<6;j++){let x=14+8*sin(f*pi/6+j),y=37+j*11;poly([[x,y],[73,y-1],[89,y+1]],'#94fff3')}
 for(let i=0;i<5;i++){let a=f*pi/6+i*1.257;trail(59,64,42+5*sin(a),-1.98+.3*sin(a),1.8+.3*cos(a),i===2?10:4,['#0a957d','#00edb8','#f8ffff','#7fffd5','#d6fff9'][i])}
 for(let i=0;i<3;i++){let a=f*pi/6+2.094*i;trail(76,64,25,a,a+3,4,'#8dffdb')}
},[97,64])
strip('water','Thủy triều',600,true,()=>{
 let a=f*pi/6
 glow(79,66,42,'#179bff')
 for(let k=0;k<4;k++){
 let p=[[12,99],[114,99]]
 for(let j=0;j<=44;j++){let x=113-j*2.25,y=91-54*Math.exp(-(((x-86)/23)**2))+4*sin(j*.4+a)+k*7;p.push([x,Math.min(100,y)])}
 poly(p,['#e9ffff','#51eaff','#1986ed','#2443bd'][k])
 }
 for(let k=0;k<4;k++)trail(84,59,28-k*4,3+a*.06,7.3+.5*sin(a),9-k,['#ceffff','#3ad7ff','#2958cc','#ffffff'][k])
 for(let i=0;i<17;i++){let u=(rnd(i)+f/12)%1;oval(92-(rnd(i+15)*70+6)*u,43-23*sin(u*pi)+18*u,1+2*rnd(i+5),2,'#bbfaff')}
},[90,68])
strip('earth','Thổ giáp',4000,false,()=>{
 let z=Math.min(1, .15+f*.65,.2+11-f)
 glow(64,93,30,'#ffb536')
 for(let k=0;k<10;k++){let a=pi*2*k/10+.02*sin(f),x=64+cos(a)*43,y=64+sin(a)*45;g.save();g.translate(x,y);g.rotate(a);g.scale(z,z)
 poly([[-5,-10],[2,-12],[9,-7],[10,8],[2,12],[-7,9]],'#9b532d','#3c2352',3)
 poly([[-5,-10],[2,-12],[6,-7],[2,2],[-7,9]],'#ffcb68')
 poly([[6,-7],[9,-7],[10,8],[2,12],[2,2]],'#69373a')
 line([[-5,-10],[2,-12],[6,-7]],'#fff6ba',2);g.restore()}
 for(let k=0;k<4;k++){let a=f*.39+k*pi/2;trail(64,64,56,a,a+1.3,2,'#ffda61')}
},[64,108])
strip('shadow','Phân thân chiến đấu · Bản cũ',560,false,()=>{
 let z=.1+.9*sin(t*pi);glow(64,67,48,'#834aff')
 for(let i=0;i<7;i++){let a=i*.9+5*t;trail(64,64,27+4*i,a,a+3,7*z,i%2?'#a978ff':'#e0daff',.95)}
 for(let d of [-1,1]){let x=64+d*(12+24*t);star(x,64,z*23,'#ca85ff');star(x,64,z*14)}
},[64,108])
strip('charge','Tụ chakra',720,true,()=>{
 glow(64,72,49,'#19afff')
 for(let k=0;k<4;k++){let a=f*pi/6+k*pi/2
 trail(64,66,40+k*3,a,a+2.7,6,k%2?'#49ccff':'#d9ffff',.92)}
 for(let i=0;i<16;i++){let u=(f/12+rnd(i+6))%1,a=i*2.4+u*.83,r=50-28*u;star(64+r*cos(a),64+r*sin(a),2+2*u)}
},[64,112])
strip('clone','Phân thân cơ bản',520,false,()=>{
 let k=sin(t*pi)*.82+.12
 for(let d of [-1,1]){
 let x=64+d*(14+32*t)
 glow(x,64,Math.min(17,60-Math.abs(x-64)),'#a143ff')
 for(let i=0;i<7;i++){let y=32+11*i;poly([[x-9*k,y+7],[x+6*k,y-5],[x+8*k,y-3],[x-5*k,y+6]],i%2?'#9e6fff':'#ffeaff')}
 for(let i=0;i<4;i++)star(x+8*cos(i*3+4*t),106-23*i-20*t,k*5,'#fcdaff')
 }
 trail(64,101,50,6*t,6*t+5,4*k,'#e6bbff',.18)
},[64,106])
for(let [key,name,c] of [['transform','Biến thân','#ffc461'],['substitute','Thế thân','#61eaee']]){
 strip(key,name,540,false,()=>{
 let z=.1+.9*sin(pi*t)**.72
 for(let i=0;i<10;i++){
 let a=i*2*pi/10,r=7+t*36,x=64+r*cos(a),y=68+r*sin(a)-13*t,w=(11+6*rnd(i))*z
 oval(x,y,w+1,w+1,'#293555');oval(x,y,w,w,'#8697bf');oval(x,y-3*z,w*.93,w*.8,'#d2e4ff');oval(x-2*z,y-6*z,w*.72,w*.59,'#fffefa')}
 for(let i of [0,1,2])trail(64,64,36+i*8,i*2+6*t,i*2+6*t+3,5*z,c,.88)
 sparks(64,64,14,59,c)
 if(key==='transform'){star(64,64,27*z,c);star(64,64,19*z)}
 else{g.save();g.translate(64,68);g.rotate(.27*t);g.scale(z,z)
 poly([[-12,-23],[12,-23],[12,23],[-12,23]],'#a45d2f','#3f2431',4)
 for(let i=0;i<4;i++)line([[-9+i*5,-23],[-10+i*5,19]],i%2?'#7a3d23':'#e8a344',2)
 for(let y of [-10,8]){line([[-13,y],[13,y+2]],'#512f1e',8);line([[-13,y],[13,y+2]],'#ffd275',4)}
 oval(0,-23,13,6,'#593830');oval(0,-23,11,4,'#ffc473');oval(0,-23,6,2,'#9a643c');g.restore()}
 },[64,108])
}
strip('kunai','Phóng kunai',300,true,()=>{
 for(let i=0;i<6;i++){let y=45+i*7;poly([[5+12*sin(f*pi/6+i)+13,y],[68,y-2],[86,y]],i%2?'#58dfff':'#d4fdff')}
 glow(79,64,33,'#5fcfff')
 oval(38,64,9,9,'#142337');oval(38,64,7,7,'#d2e6ff');oval(38,64,4,4,'#263055')
 line([[45,64],[78,64]],'#161728',11);line([[45,64],[78,64]],'#b92135',8)
 for(let x=45;x<70;x+=5)line([[x,68],[x+4,60]],'#fc7644',2)
 poly([[66,64],[82,51],[120,64],[82,77]],'#8599ca','#20243e',4)
 poly([[66,64],[82,51],[120,64]],'#e7fbff');poly([[82,51],[82,77],[66,64]],'#697aab')
 star(86+12*sin(f*pi/6),58,4+sin(f*pi/6)*2)
},[105,64])
fs.writeFileSync('manifest.json',JSON.stringify({frame:[128,128],columns:4,rows:3,frames:12,clips:atlas},null,2)+'\n')
