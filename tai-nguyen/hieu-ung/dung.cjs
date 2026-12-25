// Dựng hoạt ảnh pixel từ hình học và quỹ đạo, không đọc ảnh của game.
// node dung.cjs <thư mục xuất mới> [--roi]   Node 22, @napi-rs/canvas 0.1.100, pngjs 7.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const {createCanvas}=require('@napi-rs/canvas'), {PNG}=require('pngjs');
if(!process.argv[2]) throw Error('Chọn một thư mục xuất trống.');
const out=path.resolve(process.argv[2]), loose=process.argv.includes('--roi');
if(fs.existsSync(out) && fs.readdirSync(out).length) throw Error('Thư mục đã có dữ liệu.');
fs.mkdirSync(path.join(out,'sheets'),{recursive:true});
const book={frame:[128,128],columns:4,rows:3,frames:12,clips:{}};
function clip(id,label,group,durationMs,loop,at,note,draw,anchor=[64,64]){
  if(book.clips[id])throw Error(id);
  const src='sheets/'+id+'.png',atlas=new PNG({width:512,height:384});
  book.clips[id]={label,group,src,durationMs,loop,anchor,at,note};
  for(let i=0;i<12;i++){
    const c=createCanvas(128,128).getContext('2d');
    c.imageSmoothingEnabled=false;
    draw(c,i/11,i);
    const pix=c.getImageData(0,0,128,128).data,tile=new PNG({width:128,height:128});
    // Cạnh pixel và mức alpha rời rạc. Không cắt viền để lách kiểm tra.
    for(let j=0;j<pix.length;j+=4){
      const a=17*Math.round(pix[j+3]/17);
      if(!a)continue;
      tile.data[j]=pix[j];tile.data[j+1]=pix[j+1];tile.data[j+2]=pix[j+2];tile.data[j+3]=a;
    }
    PNG.bitblt(tile,atlas,0,0,128,128,(i%4)*128,Math.floor(i/4)*128);
    if(loose){
      const dir=path.join(out,'frames',id);fs.mkdirSync(dir,{recursive:true});
      fs.writeFileSync(path.join(dir,String(i).padStart(2,'0')+'.png'),PNG.sync.write(tile));
    }
  }
  fs.writeFileSync(path.join(out,src),PNG.sync.write(atlas));
}
const M=Math, {sin,cos,PI,round,sqrt,abs}=M, tau=PI*2, phase=i=>tau*i/12;
const ink='#201c38', white='#fffce4', gold='#ffcd48', orange='#fa7239', red='#dc3843',
      teal='#39e7d2', pale='#b9fff1', sea='#2177b0', ice='#71dbff', navy='#243768',
      violet='#a959ef', lilac='#ecadff', green='#76da57', lime='#dbff84', mud='#723932', sand='#d79751';
function poly(c,col,pts,edge=ink,w=3){
  c.beginPath();for(const [x,y] of pts)c.lineTo(round(x),round(y));c.closePath();
  if(edge){c.lineJoin='round';c.lineWidth=w;c.strokeStyle=edge;c.stroke()}
  c.fillStyle=col;c.fill();
}
function oval(c,x,y,rx,ry,col,edge=ink,w=3){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
  if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke()}
  c.fillStyle=col;c.fill();
}
function line(c,col,w,pts){
  c.beginPath();for(const [x,y] of pts)c.lineTo(round(x),round(y));
  c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function around(c,x,y,angle,fn){c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()}
function glow(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'99');g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function arc(c,x,y,rx,ry,from,to,w,col,edge=ink){
  let pts=[];for(let j=0;j<=36;j++){
    const a=from+(to-from)*j/36;pts.push([x+rx*cos(a),y+ry*sin(a)]);
  }
  if(edge)line(c,edge,w+2,pts);line(c,col,w,pts);
}
function blade(c,x,y,a,len,w,pal){
  around(c,x,y,a,()=>{
    poly(c,pal[0],[[0,0],[-len*.35,-w],[-len,0],[-len*.42,w*.55]],ink,2);
    poly(c,pal[1],[[0,0],[-len*.35,-w*.5],[-len*.85,0],[-len*.35,w*.17]],null);
  });
}
function spark(c,x,y,r,col=gold){
  let pts=[];for(let k=0;k<8;k++){
    const a=k*PI/4,rad=k%2?r*.29:r;pts.push([x+rad*cos(a)*.8,y+rad*sin(a)]);
  }
  poly(c,col,pts,ink,1.8);oval(c,x,y,r*.22,r*.28,white,null);
}
function sweep(c,x,y,rx,ry,a,b,w,pal,edge=ink){
  const p=(j,r)=>{const u=a+(b-a)*j/32;return [x+(rx+r)*cos(u),y+(ry+r)*sin(u)]};
  for(let n=0;n<pal.length;n++){
    let pts=[];
    for(let j=n*3;j<=32;j++)pts.push(p(j,-n*1.3));
    for(let j=32;j>=n*3;j--)pts.push(p(j,-n*1.3-w*(1-n/pal.length)*sin(j*PI/32)));
    poly(c,pal[n],pts,n?null:edge,2);
  }
}
function puff(c,x,y,r,pal){
  oval(c,x,y,r,r*.87,pal[0],ink,2.6);
  oval(c,x-r*.09,y-r*.18,r*.88,r*.64,pal[1],null);
  oval(c,x-r*.27,y-r*.41,r*.46,r*.25,pal[2],null);
}
const smoke=['#737594','#cbcfe0','#fffbea'],earth=['#976048','#e7ae69','#fff1b8'];
function cloud(c,t,kind){
  const low=kind==='bui',palette=low?earth:smoke;
  // Vẽ đường bao chung rồi mới lên khối cho từng cụm.
  const hull=[], rise=1-(1-t)**3, size=.38+.81*sin(PI*sqrt(t))-.10*t;
  for(let j=0;j<(low?2:3);j++){
    const a=t*.63+j*tau/3-1.22;
    const x=low?64+(j?1:-1)*(10+27*rise):63+cos(a)*(7+27*rise);
    const y=low?96-11*t:70+sin(a)*(7+23*rise)-16*t;
    const r=(low?10:16)*size*(j===1?.82:1);
    hull.push([x,y,r*1.14]);
    for(let k=0;k<6;k++){
      const b=t*.7+k*tau/6+sin(k*4+j)*.33;
      hull.push([x+r*1.06*cos(b),y+r*.9*sin(b),r*(.66+.19*cos(k*12.7+j+k*4))]);
    }
  }
  const layer=createCanvas(128,128),q=layer.getContext('2d');
  for(const [x,y,r] of hull)oval(q,x,y,r,r*.89,palette[0],ink,3.7);
  for(const [x,y,r] of hull)oval(q,x,y,r,r*.89,palette[0],null);
  for(const [x,y,r] of hull)oval(q,x-.1*r,y-.15*r,.91*r,.74*r,palette[1],null);
  for(const [x,y,r] of hull)if(r>3){
    sweep(q,x,y,r*.83,r*.73,-3.04,-1.01,r*.34,[palette[2]],null);
  }
  for(let j=0;j<9;j++){
    let b=j*2.39,r=21+32*rise;
    const x=64+r*cos(b),y=(low?88:63)-11*t+sin(b)*r*(low?.27:.78);
    oval(q,x,y,2+1.6*sin(j*5),2+1.2*sin(j*5),palette[2],ink,1.7);
  }
  c.save();c.globalAlpha=1-.71*t**3;c.drawImage(layer,0,0);c.restore();
}
function burst(c,t,n,pal,shift=0){
  const r=9+42*sqrt(t);
  for(let k=0;k<n;k++){
    const a=k*tau/n+sin(k*17)*.17+shift, d=r*(.85+.13*cos(k*8));
    blade(c,64+d*cos(a),64+d*sin(a),a,d*(1-.8*t),2+(1-t)*(k%3+3),pal);
  }
  if(t<.78){glow(c,64,64,35,pal[0]);spark(c,64,64,5+19*sin(PI*(t+.15)),white)}
}
const HV='Học viện', TC='Thể thuật', CK='Chakra', BAO='Báo đòn', near='Điểm chạm', foot='Dưới chân';
clip('dam','Đấm trúng',TC,200,false,near,'Tia ngắn. Chỉ phát khi nắm tay chạm đích.',(c,t)=>{
  burst(c,t,9,[orange,gold],.1);
  if(t<.68)arc(c,64,64,14+22*t,14+22*t,-1.24,1.24,4,white);
});
clip('da','Đá trúng',TC,270,false,near,'Vòng cung hất lên theo hướng đá.',(c,t)=>{
  const a=1.5-2.5*t;
  sweep(c,58,63,45,47,a+1.2,a-2.1,19,[orange,gold,white]);
  sweep(c,58,63,54,55,a+.2,a-1.9,4,[white]);
  burst(c,t,5,[gold,white],.5);
});
clip('va-dap','Va đập mạnh',TC,320,false,near,'Dùng cho lực đánh mạnh đã xác nhận, không tự tính đòn thứ ba.',(c,t)=>{
  for(let j=0;j<5;j++)arc(c,64,64,16+39*t,16+39*t,1.257*j+t,1.257*j+t+.95,5-3*t,orange);
  burst(c,t,13,[red,white],.37);
});
clip('vet-lao','Vệt né',TC,260,false,'Sau lưng','Theo sự kiện luot. Không kéo dài thời gian né.',(c,t)=>{
  for(let j=0;j<8;j++){
    const y=27+j*10+3*sin(j*17),x=115-32*t-9*cos(j*4);
    blade(c,x,y,-.045,(x-6)*(.28+.62*sin(PI*sqrt(t)))*(.81+.16*sin(j*23)),2+(j%3),[sea,j%2?white:ice]);
  }
  sweep(c,74-22*t,64,38,49,1.46,-1.24,9,[teal,pale]);
},[111,64]);
clip('bui','Bụi tiếp đất',TC,350,false,foot,'Đặt ở chỗ tiếp đất. Giảm số lần phát khi chạy.',(c,t)=>cloud(c,t,'bui'),[64,97]);
clip('the-do','Đỡ đòn',TC,260,false,'Trước người','Chỉ hiện khi đỡ thành công.',(c,t)=>{
  sweep(c,44,64,49+9*t,50,-1.41,1.41,18-10*t,[sea,teal,white]);
  for(let j=-2;j<=2;j++)spark(c,93+24*t-4*j*j,64+j*(6+13*t),5+(j===0?5:1)*(1-t),ice);
});
clip('giu-la','Giữ lá',HV,960,true,'Giữa trán','Bài tập tập trung. Không hiện kết quả hệ.',(c,t,i)=>{
  const a=phase(i);glow(c,64,65,46,teal);
  for(let j=0;j<3;j++)sweep(c,64,66,41,31,a+2.1*j,a+2.1*j+1.75,6,[sea,pale]);
  around(c,64,61+4*sin(a),-.75+.1*cos(a),()=>{
    poly(c,'#128357',[[-28,0],[-14,-14],[1,-16],[17,-12],[30,0],[10,14],[-8,16],[-18,12]]);
    poly(c,green,[[-26,0],[-14,-13],[0,-15],[16,-11],[29,0]],null);
    line(c,lime,3,[[-31,2],[-4,-2],[21,0]]);line(c,lime,2,[[-9,0],[-3,-10]]);
  });
  spark(c,86,36+4*cos(a),5+2*sin(a),lime);
});
clip('go-vo','Mộc nhân vỡ',HV,460,false,near,'Thớ gỗ và mảnh vỡ rơi theo quỹ đạo.',(c,t)=>{
  if(t<.55)burst(c,t,6,[orange,white]);
  for(let j=0;j<10;j++){
    let a=j*tau/10+.15;
    around(c,64+cos(a)*(9+39*t),68+sin(a)*(5+27*t)-108*t+120*t*t,a+3*t,()=>{
      let s=1-.52*t;c.scale(s,s);
      poly(c,mud,[[-9,-6],[10,-6],[6,1],[10,5],[-13,6],[-8,1]]);
      poly(c,sand,[[-8,-5],[9,-5],[4,1],[-11,4]],null);
      line(c,'#ffe29a',1,[[-7,-3],[5,-4]]);
    });
  }
});
clip('trung-bia','Kunai trúng bia',HV,190,false,near,'Dấu ghim tại điểm tiếp xúc, không vẽ thêm phi tiêu.',(c,t)=>{
  for(let k=0;k<4;k++)arc(c,64,64,10+33*t,10+33*t,k*PI/2+.13,k*PI/2+1.44,4-2*t,gold);
  burst(c,t,6,[sand,white],.27);
});
clip('khoi-guc','Tan trong khói',HV,640,false,'Giữa thân','Khói bay lên khi gục, không có máu.',(c,t)=>cloud(c,t,'khoi'));
function seal(c,t,col,r=38,n=8){
  arc(c,64,64,r,r,0,tau,2,col);
  for(let j=0;j<n;j++){
    const a=t+j*tau/n;
    around(c,64+cos(a)*r,64+sin(a)*r,a,()=>{
      poly(c,col,[[-6,0],[0,-5],[9,0],[0,5]]);
      oval(c,0,0,2,2,white,null);
    });
  }
}
clip('ket-an','Kết ấn',HV,400,false,'Giữa hai tay','Co giãn với thời gian kết ấn thực. Hủy ngay khi bị ngắt.',(c,t)=>{
  glow(c,64,64,39,teal);seal(c,t*1.5,pale,46-28*t,6);
  spark(c,64,64,5+18*t,teal);
});
clip('an-vo','Ngắt ấn',HV,240,false,'Giữa hai tay','Dấu đứt đoạn, không sinh đòn hoặc báo trúng.',(c,t)=>{
  for(let j=0;j<6;j++){
    const a=t+.3+j*PI/3;
    arc(c,64,64,18+32*t,18+32*t,a,a+.71-.4*t,5-3*t,j%2?orange:white);
  }
  line(c,ink,10,[[54-7*t,49],[74+7*t,79]]);line(c,red,6,[[54-7*t,49],[74+7*t,79]]);
});
clip('phan-than','Phân thân',HV,450,false,'Hai bên thân','Hai vệt hé mở. Ảo ảnh do cảnh đặt, không phát va đập.',(c,t)=>{
  for(const h of [-1,1]){
    const x=64+h*(6+30*sqrt(t));
    for(let j=0;j<4;j++)arc(c,x,62,16+4*t,37,j*PI/2+t,j*PI/2+1.17+t,3,ice);
    for(let j=0;j<3;j++)spark(c,x+9*sin(t*5+j*4),87-19*j-18*t,4+3*sin(PI*t),pale);
  }
});
clip('bien-than','Biến thân',HV,500,false,'Giữa thân','Màn khói xoáy. Đổi hình khi cảnh xác nhận.',(c,t)=>{
  cloud(c,t,'khoi'); for(let j=0;j<3;j++){
    const a=j*tau/3+5*t;
    sweep(c,64,61,51,49,a,a+1.8,8,[sea,pale,white]);
  }
});
clip('the-than','Thế thân',HV,540,false,'Vị trí cũ','Hiện khúc gỗ ở chỗ rời đi. Thời gian này không phải cửa sổ né.',(c,t)=>{
  cloud(c,t,'khoi');around(c,64,71+18*t-21*sin(PI*t),-.4+1.6*t,()=>{
    c.scale(.54+.44*sin(PI*t),.54+.44*sin(PI*t));
    poly(c,mud,[[-18,-30],[18,-30],[18,28],[8,32],[-12,32],[-18,27]]);
    for(let j=-14;j<16;j+=6)line(c,j<5?sand:'#9f5134',3,[[j,-25],[j+1,8],[j-1,26]]);
    for(let j=-6;j<=7;j+=6)line(c,'#ffe19a',4,[[-18,j],[18,j-3]]);
    oval(c,0,-30,18,8,'#ffd58a');oval(c,0,-30,10,4,sand,mud,2);
  });
});
function warning(c,t){
  glow(c,64,64,47,red);
  for(const h of [-1,1])arc(c,64,64,48,48,h*PI/2-1.12,h*PI/2+1.12,4,gold);
  poly(c,red,[[63,29],[93,84],[35,84]],ink,5);
  line(c,white,6,[[64,48],[64,65]]);oval(c,64,74,3,3,white,null);
}
clip('bao-xoay','Mộc nhân báo xoay',BAO,700,false,'Trên mộc nhân','Hai đầu tên xoay. Hủy khi mục tiêu ngừng báo.',(c,t)=>{
  for(let j=0;j<2;j++){
    const a=j*PI+3*t;
    sweep(c,64,64,47,46,a-2.4,a,14,[red,orange,gold]);
    around(c,64+41*cos(a),64+41*sin(a),a,()=>poly(c,gold,[[-11,-6],[0,10],[12,-6]]));
  }
  poly(c,red,[[63,31],[90,81],[37,81]],ink,4);
  line(c,white,6,[[64,48],[64,62]]);oval(c,64,72,3,3,white,null);
});
clip('bao-chem','Báo chém gần',BAO,600,false,'Trước trùm','Theo hướng nhìn. Mốc sát thương do sự kiện vung quyết định.',(c,t)=>{
  sweep(c,35,64,71,55,-1.5,-.36+1.78*t,19,[red,orange,gold]);
  for(let j=0;j<5;j++)arc(c,35,64,78,59,-1.17+j*.49,-.84+j*.49,2,white);
  blade(c,90,66,0,65,7,[red,gold]);
},[25,66]);
clip('bao-lao','Báo lao tới',BAO,750,false,'Chân trùm','Hướng lao, không kéo vệt qua tường hay mép nền.',(c,t)=>{
  for(const y of [42,86])line(c,ink,6,[[10,y],[115,y]]);
  for(const y of [42,86])line(c,gold,3,[[10,y],[60+55*t,y]]);
  for(let j=0;j<4;j++)around(c,18+23*j+11*t,64,0,()=>poly(c,j<=3*t?gold:red,[[-8,-14],[3,-14],[16,0],[3,14],[-8,14],[4,0]]));
},[10,64]);
clip('bao-nhay','Báo chỗ giáng',BAO,850,false,'Tâm đích đến','Đường tròn bán kính 52 px. Giữ khung cuối khi đang bay.',(c,t)=>{
  oval(c,64,64,52,52,'#f535432c',ink,5);
  arc(c,64,64,52,52,0,tau,3,gold,null);
  for(let j=0;j<4;j++){
    const a=j*PI/2;
    arc(c,64,64,45,45,a+.06,a+.25+t*1.22,4,red);
    around(c,64,64,a,()=>poly(c,white,[[36-18*t,0],[46-18*t,-6],[46-18*t,6]]));
  }
  line(c,ink,9,[[64,52],[64,66]]);line(c,gold,5,[[64,52],[64,66]]);oval(c,64,76,3,3,gold);
});
clip('bao-nem','Báo ném ba hướng',BAO,600,false,'Gốc đạn','Xoay theo hướng ngắm. Hai tia ngoài lệch 0,22 radian.',(c,t)=>{
  for(let j of [-1,0,1])around(c,10,64,j*.22,()=>{
    line(c,ink,5,[[0,0],[99,0]]);line(c,red,2,[[0,0],[99,0]]);
    blade(c,75+31*t,0,0,34,8,[orange,white]);
  });
  spark(c,12,64,8,gold);
},[10,64]);
clip('bao-chung','Dấu báo nguy hiểm',BAO,550,false,'Trên đầu đối thủ','Giữ cả khi giảm hiệu ứng. Lấy thời gian từ luật của từng loài.',(c,t)=>{
  warning(c,t);for(let j=0;j<3;j++)line(c,white,3,[[45+j*16,92],[49+j*16+13*t,92]]);
});
require('./trang-thai.cjs')(clip);

// Năm hệ có cùng ba loại điểm gắn. Thời gian lặp chỉ quyết định nét vẽ.
function element(id,name,desc,flight,ray,area){
  const labels=['Khối bay','Đường phóng','Vùng tác động'];
  [flight,ray,area].forEach((paint,k)=>clip(id+'-'+['cau','duong','vung'][k],
    name+' · '+labels[k],name+' Độn',[480,360,620][k],k===0,
    ['Tâm vật bay','Gốc luồng','Tâm mặt nền'][k],desc[k],paint,[[82,64],[10,64],[64,99]][k]));
}
function flame(c,x,y,w,h,a){
  // Ba lớp lửa cùng uốn theo gió, phần lõi thấp hơn đầu ngọn.
  for(let j=0;j<3;j++){
    const ww=w*(1-.26*j),hh=h*(1-.235*j),dx=sin(a)*ww*.56;
    const pt=(u,v)=>[x+u*ww+v*dx,y-v*hh];
    poly(c,[red,orange,gold][j],[pt(-.97,.11),pt(-.74,.52),pt(-.45,.41),
      pt(-.25,.66+.07*sin(a)),pt(-.5,1),pt(.19,.75),pt(.41,.44),pt(.86,.67),
      pt(.77,.45),pt(1,.18),pt(.62,.02),pt(0,-.01),pt(-.59,.02)],j?null:ink,2);
  }
  poly(c,white,[[x-w*.3,y-2],[x-1,y-h*.32],[x+w*.33,y-3]],null);
}
element('hoa','Hỏa',['Đầu tròn nặng, đuôi lửa cuốn lên.','Dòng lửa gấp khúc, đầu tiến theo luồng.','Lửa bám đất rồi lan hai bên.'],
(c,t,i)=>{
  const a=phase(i);
  glow(c,78,64,46,orange);
  around(c,110,65,-PI/2,()=>flame(c,0,0,27,92+6*sin(a),a));
  oval(c,83,64,29,28,'#e2572b',ink,3);
  oval(c,83,64,25,24,orange,null);
  flame(c,85,85,19,48,a);oval(c,87,69,11,12,white,null);
  for(let j=0;j<4;j++){
    const u=(i+j*3)%12/12,s=1-(1-u)**2;
    c.save();c.globalAlpha=1-u*u;
    blade(c,67-s*52,56-35*u*u+11*sin(j*4),.14+.95*u,14-9*u,3.5-2*u,[red,gold]);
    c.restore();
  }
  sweep(c,82,63,36,36,-1.9+.26*sin(a),1.41,5,[orange,white]);
  sweep(c,83,64,28,28,a,a+2.57,6,[red,orange,gold],null);
  sweep(c,85,65,20,22,a+3,a+5.5,4,[gold,white],null);
},(c,t)=>{
  const x=40+74*sqrt(t), pts=[];
  for(let j=0;j<22;j++)pts.push([15+(x-15)*j/21,64+10*sin(j*.42-7*t)]);
  [ink,red,orange,gold,white].forEach((color,j)=>line(c,color,[22,19,14,8,3][j],pts));
  for(let j=0;j<5;j++)flame(c,18+(x-21)*j/5,64+10*sin(j*1.78-7*t),8,22+11*sin(j*3+9*t),j+7*t);
  for(let j=0;j<4;j++)blade(c,x,49+11*j,0,16+6*j,4,[red,gold]);
},(c,t)=>{
  const r=8+39*sqrt(t),f=.24+.76*sin(PI*t);
  oval(c,64,99,r+6,8,'#84202b',ink);
  for(const j of [-3,3,-2,2,-1,1,0]){
    const x=64+j*r*.31;
    flame(c,x,99+4*cos(j),10+(3-abs(j))*2,(77-abs(j)*13)*f*(.87+.13*sin(14*t+j*5)),13*t+j*3);
    const u=(t+.17*(j+3))%1;
    spark(c,x+6*sin(j*19+u),85-70*u,3+2*sin(t*3),gold);
  }
});

function leaf(c,x,y,a,s=1){
  around(c,x,y,a,()=>{
    c.scale(s,s);
    poly(c,'#52be69',[[-8,0],[-2,-4],[4,-3],[9,0],[0,4],[-6,3]],ink,2);
    line(c,lime,1.5,[[-6,1],[4,-1]]);
  });
}
const air=[sea,'#7cc6a4',pale,white];
element('phong','Phong',['Vành gió rỗng, lá cuốn quanh mép.','Cánh gió cắt theo hướng nhìn.','Lốc cuốn lá từ đất lên cao.'],
(c,t,i)=>{
  let a=phase(i);glow(c,82,64,44,teal);
  for(let j=0;j<3;j++){
    let r=a+j*tau/3;
    sweep(c,82,64,36,36,r,r+2.4,15,air);
    sweep(c,82,64,19,19,r-.72,r+1.4,6,[teal,white]);
    leaf(c,82+39*cos(r),64+39*sin(r),r+1.6,.62);
  }
  for(let j=0;j<3;j++)blade(c,53,49+j*16,.05,31+9*sin(a+j*4),2,[teal,white]);
},(c,t)=>{
  for(let j=-1;j<=1;j++){
    let x=50+20*t+3*sin(7*t+j*5);
    sweep(c,x,64+j*21,48,25,2.65,-.32,9,air);
    sweep(c,x,64+j*21,43,18,2.6,.2,4,[pale]);
    leaf(c,14+t*97,61+j*24+9*sin(j+9*t),t*9+j,.86);
  }
},(c,t)=>{
  for(let j=0;j<6;j++){
    const r=15+6*j, a=t*8+j*2, x=64+7*sin(t*7+j*.72),y=98-j*14;
    sweep(c,x,y,r,9+j,a,a+4.2,6+j*.84,air);
    leaf(c,x+cos(a)*r,y+sin(a)*(9+j),a*1.5,.88);
  }
});


function zap(c,x,y,X,Y,a,w){
  const dx=X-x,dy=Y-y,d=M.hypot(dx,dy)||1,pts=[];
  for(let k=0;k<=8;k++){
    const f=[0,.23,.18,.41,.61,.56,.76,.83,1][k];
    const r=(k===0||k===8)?0:sin(a*.63+k*15.3)*(k===3||k===6?10.8:6.3)*M.min(1,d/50);
    pts.push([x+dx*f-r*dy/d,y+dy*f+r*dx/d]);
  }
  if(w>=6)for(let k of [3,6]){
    const [u,v]=pts[k],h=k===3?1:-1;
    const p=[[u,v],[u+.13*dx-h*dy*.09,v+.13*dy+h*dx*.09],
      [u+.16*dx-h*dy*.07,v+.16*dy+h*dx*.07],
      [u+.21*dx-h*dy*.22,v+.21*dy+h*dx*.22]];
    line(c,navy,3,p);line(c,ice,1.4,p);
  }
  [ink,'#6255c5','#f2c94c',white].forEach((col,j)=>line(c,col,w*(1-.265*j),pts));
}
element('loi','Lôi',['Tâm điện đan nhánh vàng, viền tím.','Nhánh chính gãy góc, tách hai nhánh nhỏ.','Điện đánh xuống rồi phân nhánh sát đất.'],
(c,t,i)=>{
  const a=phase(i);glow(c,82,64,44,violet);
  for(let j=0;j<5;j++){
    const b=a+j*tau/5, dx=cos(b),dy=sin(b);
    zap(c,82+6*dx,64+6*dy,82+34*dx,64+37*dy,3*a+j*11,6);
  }
  zap(c,10,69+16*sin(a),78,64,5*a,8);
  spark(c,82,64,21+4*cos(3*a),white);
},(c,t,i)=>{
  const x=58+55*sqrt(t);
  for(const h of [-1,1])zap(c,39,65,x-13,64+h*(28+9*cos(8*t+h)),i+h,6);
  zap(c,10,64,x,64,M.floor(i/2)*2.1,11-4*t);spark(c,x,64,9,gold);
},(c,t,i)=>{
  glow(c,64,79,43,orange);
  for(const h of [-1,1]){
    zap(c,64,50,64+h*(30+11*t),26+9*sin(t*7+h),i*h,6);
    zap(c,64,97,64+h*51,94-8*sin(t*8+h),i*2,5);
  }
  zap(c,66+22*cos(5*t),13,64,97,M.floor(i/2)*2,11-5*t);
  spark(c,64,96,19+6*sin(t*3),white);
});
function rock(c,x,y,r,a,stretch=1){
  around(c,x,y,a,()=>{
    c.scale(1,stretch);
    const p=arr=>arr.map(([a,b])=>[a*r,b*r]);
    poly(c,'#744238',p([[-1,-.4],[-.45,-1],[.58,-.87],[1,-.2],[.69,.86],[-.43,.95],[-.91,.55]]),ink,3);
    poly(c,'#a87c4f',p([[-.89,-.32],[.03,-.53],[.65,-.23],[.5,.66],[-.31,.76],[-.81,.44]]),null);
    poly(c,'#dda461',p([[-.98,-.38],[-.43,-.91],[.57,-.78],[.9,-.27],[.24,-.1]]),null);
    line(c,'#ffdb8e',2,p([[-.8,-.47],[-.38,-.86],[.39,-.75]]));
    if(r>10){
      poly(c,'#54323d',p([[.59,-.21],[.95,-.24],[.63,.82],[-.39,.88],[.35,.53]]),null);
      poly(c,'#c58d58',p([[-.89,-.32],[-.53,-.24],[-.7,.27],[-.81,.36]]),null);
      poly(c,'#85533f',p([[-.63,.56],[-.35,-.15],[.41,-.07],[.04,.11],[-.08,.5]]),null);
      const fault=p([[.22,-.76],[.09,-.32],[-.23,-.08],[.00,.17],[-.32,.69]]);
      line(c,'#472c35',3,fault);line(c,'#ffc14e',1.45,fault);
      line(c,'#ffea90',1.2,p([[-.22,-.08],[-.47,-.18],[-.56,-.38]]));
      line(c,'#ffe09c',1,p([[.39,.35],[.49,.04]]));
    }
  });
}
function stones(c,t){
  for(let j=0;j<8;j++){
    const dx=(j%2?1:-1)*(21+j*4),h=25+(j*31)%53;
    rock(c,64+dx*(.25+.75*t),98-h*4*t*(1-t)+t*j,4+2*sin(j*2),j+4*t);
  }
}
element('tho','Thổ',['Khối đá có mặt vát, vụn nhỏ theo sau.','Các phiến lần lượt trồi dọc mặt đất.','Ba mũi đá trồi nặng, mảnh vụn văng rồi rơi.'],
(c,t,i)=>{
  let a=phase(i);
  for(let j=-1;j<2;j++){
    blade(c,67,64+j*14,0,55+5*sin(j+a),3,[mud,sand]);
    rock(c,36+8*sin(a+j),65+j*24,6+2*cos(a+j),a+j);
  }
  glow(c,79,64,43,orange);rock(c,82,64,31,a);
  for(let j=0;j<3;j++)sweep(c,82,64,39,41,a+j*2.1,a+j*2.1+1.21,4,[orange,gold]);
  spark(c,82+36*cos(a),64+36*sin(a),5,gold);
},(c,t)=>{
  for(let j=0;j<6;j++){
    let u=M.min(1,M.max(0,t*2-.21*j)),h=7+25*sin(u*PI*.88);
    if(u>0||!j){
      rock(c,17+j*18,94-h,11,.19,h/11);
      puff(c,15+j*18,93+3*sin(j),4+5*sin(PI*u),earth);
      if(h>15)blade(c,14+j*18,84-h*2,-1.4,h*.8,2,[orange,gold]);
    }
  }
},(c,t)=>{
  const f=M.min(1,.17+1.15*sin(M.min(t*2,1)*1.56))*(1-.33*t*t);
  oval(c,64,99,51,7,mud);
  for(const j of [-1,1,0]){
    let h=(j?29:43)*f;
    rock(c,64+j*30,99-h,17,j*.17,h/17);
  }
  for(let j=0;j<9;j++){
    const a=PI*j/8;
    puff(c,64+46*cos(a),99+8*sin(a)-5*t,3+6*sin(t*PI)*(.85+.25*sin(j*9)),earth);
  }
  for(let h of [-1,1])blade(c,64+h*53,85-33*f,h>0?-1.21:-1.93,30*f,3,[orange,gold]);
  stones(c,t);
});

const water=['#263c87','#276aca','#37b4ee','#79effc',white];
function drop(c,x,y,r,a){
  around(c,x,y,a,()=>{
    poly(c,'#399cf5',[[0,-r*1.6],[r*.91,-r*.05],[r*.7,r*.6],[0,r],[-r*.8,r*.5],[-r*.88,-r*.18]],navy,1.8);
    oval(c,-r*.21,-r*.2,r*.37,r*.5,pale,null);
  });
}
function foam(c,x,y,r){
  oval(c,x,y,r,r*.89,'#a3eaff',navy,1.7);
  oval(c,x,y-r*.17,r*.9,r*.67,white,null);
}
function crest(c,x,y,s,a){
  around(c,x,y,a,()=>{
    c.scale(s,s);
    for(let j=0;j<4;j++){
      c.beginPath();
      c.moveTo(-44,30-j*2);
      c.bezierCurveTo(-24,10,-36,-32,8,-35+j*4);
      c.bezierCurveTo(31,-34+j*4,41,-11,23,1);
      c.bezierCurveTo(28,-18,12,-19+j*3,9,-8);
      c.bezierCurveTo(2,7,15,20,41,30-j*2);
      c.closePath();c.fillStyle=water[j];c.fill();
      if(!j){c.strokeStyle=ink;c.lineWidth=2.5;c.stroke()}
    }
    sweep(c,6,-3,26,28,-3.3,-.36,6,[pale,white]);
    for(let k=0;k<6;k++)foam(c,2+6*k,-33+k*k*.68,3+(k%3));
    foam(c,31,-9,4);foam(c,24,-1,3);
    sweep(c,-43,-9,34,34,1.39,-.51,7,['#3a91e7',pale]);
  });
}
element('thuy','Thủy',['Màng nước quay quanh tâm, hạt tách thành giọt.','Sóng cuộn về trước với lớp bọt mỏng.','Hai ngọn sóng dâng lệch nhau rồi đổ xuống.'],
(c,t,i)=>{
  const a=phase(i);
  for(let j=-1;j<=1;j++){
    sweep(c,48,61+j*13,41,15,3.3,-.18,10,water);
    drop(c,21+8*sin(a+j*3),69+j*23,4,1.5);
  }
  oval(c,82,64,33,33,'#174f9b',ink);
  oval(c,82,61,30,29,'#238ce5',null);
  oval(c,81,59,25,22,'#4bcbef',null);
  for(let j=0;j<3;j++){
    const b=a+j*tau/3;
    sweep(c,82,64,35,34,b,b+1.89,9,[navy,ice,white]);
    foam(c,82+34*cos(b),64+33*sin(b),3.5);
    sweep(c,82,64,20,19,b+2,b+.25,7,[sea,pale]);
  }
  oval(c,95,46,6,4,white,null);
},(c,t)=>{
  let x=39+42*t,s=.69+.31*sin(t*PI);
  for(let j=0;j<3;j++)sweep(c,39,74+j*6,31,14,2.85,.18,7,water);
  crest(c,x,66,s,.29*t);
  for(let j=0;j<5;j++)drop(c,x+19+4*j,28+j*7+8*sin(5*t+j),2+j%3,2.2);
},(c,t)=>{
  const f=sin(t*PI),r=28+24*f;
  oval(c,64,99,r,9,'#207ade');
  for(let j=0;j<2;j++)arc(c,64,99,r-5*j,8-3*j,1+t*3+j,5+t*3+j,2,pale,null);
  for(let h of [-1,1]){
    const s=.32+f*(h===1?.35:.56);
    around(c,64+h*(8+17*t),96-30*s,0,()=>{c.scale(h,1);crest(c,0,0,s,.08*h)});
    for(let j=0;j<5;j++){
      const u=M.min(1,t*(.87+j*.15));
      drop(c,64+h*(7+u*(28+j*4)),92-(53+j*6)*u*(1-u)*4,2.6+1.4*cos(j*4),h*(.62+1.7*u));
    }
  }
});
clip('nuoc-ban','Bọt chạm nước','Di chuyển',430,false,foot,'Khi có sự kiện tom. Không lặp mỗi khung.',(c,t)=>{
  for(let h of [-1,1]){
    around(c,64,54,0,()=>{c.scale(h,1);sweep(c,0,0,15+39*t,43,1.51,.06,13*(1-t)+2,water)});
    for(let j=0;j<6;j++){
      const u=M.min(1,t*(1+j*.055));
      drop(c,64+h*(2+u*(23+j*5)),95-4*u*(1-u)*(74-7*j),2+j%3,h*(.1+2.4*u));
    }
  }
  arc(c,64,98,18+36*t,6,0,tau,3,pale,sea);
},[64,98]);
clip('gon-nuoc','Gợn dưới chân','Di chuyển',510,false,foot,'Một lần mỗi bước khi đang chạy trên nước.',(c,t)=>{
  for(let j=0;j<3;j++){
    const r=(9+45*sqrt(t))*(1-.25*j), a=j*.82+t;
    for(let k=0;k<2;k++)arc(c,64,80,r,r*.34,a+k*PI,a+k*PI+2.75,4-2*t,j===1?ice:white,sea);
  }
  for(let j=0;j<4;j++)foam(c,64+(9+29*t)*cos(1.57*j+t),80+13*sin(1.57*j+t),3-1.4*t);
},[64,80]);




// Bốn điểm tập trung chakra. Các vòng lặp dùng thời gian tuần hoàn i/12.
clip('tu-tay','Tụ trong lòng tay',CK,720,true,'Hai tay','Các đốm hút vào tâm. Dừng ngay khi nhả hoặc bị ngắt.',(c,t,i)=>{
  const a=phase(i);glow(c,64,64,56,ice);
  for(let j=0;j<7;j++){
    const u=((i+5*j)%12)/12,r=51-34*u,b=a+j*tau/7;
    sweep(c,64,64,r,r,b-u,b+.73,6,[sea,teal,white]);
    spark(c,64+r*cos(b+.73),64+r*sin(b+.73),4+3*u,pale);
  }
  oval(c,64,64,15,15,sea);oval(c,64,64,12,12,teal,null);
  spark(c,64,64,14+4*sin(a),white);
});
clip('toa-than','Chakra tỏa thân',CK,840,true,'Giữa thân','Đặt sau người để không che mặt hoặc động tác kết ấn.',(c,t,i)=>{
  const a=phase(i);
  for(let j=0;j<2;j++)sweep(c,64,66,42,54,a+j*PI,a+j*PI+2.89,11,[sea,ice,pale,white]);
  for(let h of [-1,1])for(let j=0;j<4;j++){
    const u=((i+j*3)%12)/12,x=64+h*(29+10*sin(u*PI)+5*sin(a+j));
    blade(c,x,14+82*(1-u),-PI/2+h*.24,15+7*sin(j+a),4,[sea,ice]);spark(c,x,14+82*(1-u),4,pale);
  }
},[64,66]);
clip('don-chan','Chakra bám chân',CK,540,true,foot,'Xoay theo mặt tựa khi leo. Gỡ khi rời chỗ bám.',(c,t,i)=>{
  const a=phase(i);glow(c,64,82,40,teal);
  for(let j=0;j<3;j++){
    const u=((i+j*4)%12)/12;
    for(let h of [0,PI])sweep(c,64,88-21*u,19+30*u,9+4*u,a+h,a+h+2.8,6,[sea,teal,pale]);
  }
  for(let j=0;j<6;j++){
    const u=((i+2*j)%12)/12;
    spark(c,31+j*13,86-41*u,3+4*(1-u),pale);
  }
},[64,89]);
clip('giai-phong','Giải phóng',CK,320,false,'Tâm thi triển','Vành tách khỏi người khi xả. Không coi là đòn trúng.',(c,t)=>{
  burst(c,t,8,[sea,pale],.36);
  for(let j=0;j<4;j++){
    const a=j*PI/2+t;
    sweep(c,64,64,10+46*sqrt(t),10+46*sqrt(t),a,a+1.4,12-8*t,[sea,teal,white]);
  }
});

// Ảo thuật dùng các lớp rời, không làm biến dạng toàn bộ màn hình.
const mind=[navy,violet,lilac,white];
clip('meo','Sóng ảo giác','Ảo thuật',840,true,'Giữa thân','Gợn lệch pha trong vùng hẹp. Không làm rung camera.',(c,t,i)=>{
  const a=phase(i);glow(c,64,64,51,violet);
  for(let j=0;j<5;j++){
    let b=a+j*1.16,r=52-j*8;
    sweep(c,64+5*cos(b),64+5*sin(b),r,r*.91,b,b+3.9,8,mind);
    spark(c,64+r*cos(b),64+r*.91*sin(b),4,lilac);
  }
});
clip('bong-doi','Bóng đôi','Ảo thuật',760,true,'Giữa thân','Hai bóng lệch nhau. Không tạo thêm mục tiêu.',(c,t,i)=>{
  for(let h of [-1,1]){
    const a=phase(i);
    around(c,64+h*(20+9*sin(a)),61+7*h*cos(a),h*.12,()=>{
      const color=h===1?lilac:ice;
      glow(c,0,0,30,h===1?violet:ice);
      poly(c,navy,[[-21,-31],[-9,-26],[0,-32],[9,-26],[21,-31],[16,2],[0,19],[-16,2]],color,4);
      poly(c,ink,[[-12,-20],[0,-25],[12,-20],[10,0],[0,13],[-10,0]],null);
      for(let k of [-1,1])poly(c,color,[[k*15,-15],[k*3,-10],[k*5,-5],[k*12,-8]],null);
      for(let k=-1;k<2;k++)blade(c,k*9,36+4*sin(a+k*3),1.4,k===0?19:24,4,[violet,color]);
    });
  }
});
clip('dau-me','Dấu mê','Ảo thuật',960,true,'Trước mục tiêu','Đồng tử khép lại, cánh hoa xoay chậm.',(c,t,i)=>{
  const a=phase(i);glow(c,64,64,56,violet);
  for(let j=0;j<8;j++)around(c,64,64,j*PI/4+a,()=>{
    poly(c,'#7734ad',[[18,0],[31,-10],[45,-8],[54,0],[42,8],[34,9]]);
    poly(c,lilac,[[31,0],[43,-4],[52,0],[42,2]],null);
  });
  const h=10+13*(1+cos(a))*.5;
  poly(c,ink,[[24,64],[43,64-h*.83],[64,64-h],[85,64-h*.83],[104,64],[84,64+h*.83],[64,64+h],[44,64+h*.83]],lilac,4);
  oval(c,64+6*sin(a),64,h*.83,h*.83,violet,null);
  oval(c,64+6*sin(a),64,h*.39,h*.7,ink,null);oval(c,59+6*sin(a),64-h*.39,3,3,white,null);
});
clip('hoi','Hồi phục','Y thuật',720,true,'Giữa thân','Lá và dấu cộng hướng lên, chỉ hiện trên người được chữa.',(c,t,i)=>{
  glow(c,64,64,52,green);
  for(let j=0;j<6;j++){
    const u=((i+2*j)%12)/12,x=64+39*(j%2===0?1:-1)+6*sin(j+6*u),y=106-84*u;
    if(j%3)leaf(c,x,y,j+u*3,.88);else spark(c,x,y,5,lime);
  }
  around(c,64,62+4*sin(phase(i)),0,()=>{
    poly(c,'#24b576',[[-9,-29],[9,-29],[9,-9],[29,-9],[29,9],[9,9],[9,29],[-9,29],[-9,9],[-29,9],[-29,-9],[-9,-9]]);
    line(c,lime,10,[[-21,0],[21,0]]);line(c,lime,10,[[0,-21],[0,21]]);
    spark(c,5,-4,10,white);
  });
  sweep(c,64,81,45,21,3.36,.13,8,['#14815d',green,lime]);
});
clip('giai','Giải trạng thái','Y thuật',480,false,'Tâm người được giải','Hai nửa khóa tách ra, ánh xanh quét lên.',(c,t)=>{
  for(const h of [-1,1]){
    around(c,64+h*(1+28*t),62+17*t*t,h*.44*t,()=>{
      c.scale(h,1);
      line(c,ink,9,[[0,-25],[9,-24],[15,-17],[15,0]]);
      line(c,lilac,5,[[0,-25],[9,-24],[15,-17],[15,0]]);
      poly(c,violet,[[0,-5],[21,-5],[21,19],[0,19],[6,10],[2,5],[6,0]]);
      line(c,lilac,2,[[10,-2],[16,-2],[16,12]]);
    });
  }
  sweep(c,64,98-67*t,50,17,3.3,-.18,10,[sea,teal,lime]);
  spark(c,64,79-46*t,8+12*sin(PI*t),lime);
});


// Dấu ấn được vẽ bằng đường hình học, không dùng chữ hoặc huy hiệu của phim.
function glyph(c,a,r,col){
  seal(c,a,col,r,6);
  arc(c,64,64,r-6,r-6,0,tau,1.5,col,ink);
  for(let j=0;j<6;j++)around(c,64,64,a+j*PI/3,()=>{
    line(c,ink,6,[[r-10,-9],[r-20,-5],[r-20,5],[r-10,9]]);
    line(c,col,2,[[r-10,-9],[r-20,-5],[r-20,5],[r-10,9]]);
    line(c,col,2,[[r-16,0],[r-7,0]]);
  });
}
const PA='Phong ấn';
clip('tran','Trận ấn',PA,1440,true,foot,'Vẽ dưới lớp người. Giữ tâm theo vị trí trận đã xác nhận.',(c,t,i)=>{
  const a=phase(i);glow(c,64,73,49,red);
  around(c,64,82,0,()=>{
    c.scale(1,.53);c.translate(-64,-64);glyph(c,a,49,gold);
    for(let j=0;j<3;j++)sweep(c,64,64,24,24,-a+2.1*j,-a+2.1*j+1.97,11,[red,orange,white]);
  });
  for(let j=0;j<6;j++){
    const b=a+j*PI/3,x=64+43*cos(b),y=82+21*sin(b)-8;
    blade(c,x,y-16-7*sin(a+j),-PI/2,20,4,[red,gold]);
  }
},[64,82]);
clip('troi','Dây trói',PA,520,false,'Giữa mục tiêu','Dây thắt dần, sau đó giữ dấu Trói trên đầu nếu trúng.',(c,t)=>{
  const u=1-(1-t)**3;glow(c,64,64,46,violet);
  for(const h of [-1,1])around(c,64,64,h*(.68+.5*(1-u)),()=>{
    let r=50-21*u;
    for(let j=0;j<8;j++){
      const x=r*(j-3.5)/4.1, y=8*cos(x*.09)+h*3;
      oval(c,x,y,r*.19,5,j%2?gold:'#e88534',ink,2.75);oval(c,x,y,r*.09,2,mud,null);
    }
  });
  around(c,64,64,t*PI/2,()=>{
    poly(c,red,[[0,-15],[15,0],[0,15],[-15,0]],gold,4);spark(c,0,0,9,white);
  });
});
clip('khoa','Khóa chakra',PA,560,false,'Tâm mục tiêu','Cánh khóa khép kín, không tự đặt trạng thái mới.',(c,t)=>{
  const u=sqrt(t);glow(c,64,64,48,violet);glyph(c,u*1.3,49-11*u,lilac);
  for(const h of [-1,1])around(c,64+h*17*(1-u),64,0,()=>{
    c.scale(h,1);
    line(c,ink,10,[[0,-21],[10,-18],[11,1]]);line(c,gold,5,[[0,-21],[10,-18],[11,1]]);
    poly(c,'#653b9e',[[0,-5],[17,-5],[17,19],[0,21]],gold,3);
  });
  oval(c,64,67,4,4,gold,null);line(c,gold,4,[[64,68],[64,77]]);
});
clip('trieu-hoi','Gọi thú','Triệu hồi',790,false,'Dưới chân thú','Tách dấu gọi khỏi hình thú. Chỉ hiện khi đã được phép triệu hồi.',(c,t)=>{
  around(c,64,90,0,()=>{c.scale(1,.48);c.translate(-64,-64);glyph(c,t*2,31+18*sin(PI*t),orange)});
  if(t>.19)cloud(c,(t-.19)/.81,'khoi');
  for(let j=0;j<5;j++){
    const a=t*5+j*tau/5;
    spark(c,64+43*cos(a),82-44*t+19*sin(a),4+3*sin(t*PI),gold);
  }
},[64,90]);
clip('doc','Vũng độc','Địa hình',1080,true,foot,'Viền sáng bán kính 52 px. Dùng tỉ lệ 78/52 theo vung-doc.',(c,t,i)=>{
  oval(c,64,64,52,52,'#3d1458ac',ink,5);
  arc(c,64,64,52,52,0,tau,3,lilac,null);
  for(let j=0;j<6;j++){
    const a=phase(i)+j*tau/6;
    sweep(c,64,64,44,44,a,a+.86,7,[violet,lilac]);
    const u=((i+j*2)%12)/12,x=64+30*cos(j*5),y=77-30*u+19*sin(j*5);
    oval(c,x,y,4+4*u,4+4*u,'#7d32c9',lilac,2);
    oval(c,x-2,y-2,1.8,1.8,white,null);
  }
});
clip('khien','Khiên phía trước','Địa hình',920,true,'Trước người','Chỉ mặt có khiên. Lật theo hướng đang đỡ.',(c,t,i)=>{
  const a=phase(i);
  poly(c,navy,[[49,13],[76,23],[91,43],[90,79],[70,103],[49,115],[38,65]],ink,6);
  poly(c,'#386e9c',[[51,19],[72,27],[85,46],[85,76],[67,98],[52,106],[44,65]],gold,3);
  for(let j=-1;j<=1;j++)poly(c,j===0?white:ice,[[57,42+j*18],[72,57+j*18],[57,72+j*18],[64,57+j*18]]);
  sweep(c,50,64,54,51,-1.2,1.18,6,[sea,teal,pale]);
  spark(c,70+9*cos(a),59+29*sin(a),6+1.3*cos(a),white);
});

require('./vat-lieu.cjs')({clip,oval,poly,arc,line,glow,around,spark,sweep,phase,ink,gold,white,sea,teal,pale,ice,navy,mud,sand,lilac,violet});
require('./tu-thuat.cjs')({clip,oval,arc,line,glow,around,blade,spark,sweep,phase,ink,white,gold,teal,pale,sea,ice,navy,lilac,violet});
require('./hanh-trinh.cjs')({clip,oval,poly,arc,line,glow,around,spark,sweep,phase,ink,gold,white,sea,teal,pale,ice,navy,mud,sand,orange,red});
require('./rieng.cjs')({clip,oval,poly,line,spark,around});
fs.writeFileSync(path.join(out,'manifest.js'),'window.PVFX = '+JSON.stringify(book,null,2)+';\n');
if(loose)fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(book,null,2)+'\n');
console.log(Object.keys(book.clips).length+' bảng.');
