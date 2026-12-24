'use strict';
const canvas=$('#world'), ctx=canvas.getContext('2d',{alpha:false});
function imageSource(src){
 const img=new Image();img.src=src;return img
}
const sheet=imageSource('assets/hero.png');
const landscape=['village','land','moon'].map(name=>imageSource('assets/'+name+'.png'));
const iconCache={};
function iconImage(name){return iconCache[name]??=imageSource(pixelIcon(name))}
const spriteRects=[
 [42,0,274,336,165],[402,30,310,299,174],[767,0,273,334,143],[1135,2,286,331,165],
 [31,371,286,314,165],[390,377,317,330,151],[754,381,330,326,151],[1121,381,286,325,165],
 [67,730,255,348,119],[428,727,226,353,123],[750,730,292,349,158],[1120,812,288,262,137]
];
let sx=1,sy=1,scrollX=0,visibleWidth=WIDTH,ratio=1,dpr=1;
function resize(){
 dpr=Math.min(2,devicePixelRatio||1);
 canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);
 sy=innerHeight/768;
 sx=Math.max(innerWidth/WIDTH,sy*.79);visibleWidth=innerWidth/sx;
 ratio=clamp(sy/sx,.78,1.2);
 const portrait=innerWidth/innerHeight<1;
 document.documentElement.style.fontSize=(portrait?clamp(innerWidth/535,.57,1.18):Math.min(innerWidth/1320,innerHeight/639,1.75))+'px';
 document.documentElement.style.setProperty('--panelScale',clamp(innerWidth/555,.78,1.25)+'px');
}
function camera(){scrollX=clamp(hero.x-visibleWidth/2,0,Math.max(0,WIDTH-visibleWidth))}
function coordinates(e){return {x:e.clientX/sx+scrollX,y:FLOOR-e.clientY/sy}}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function label(text,x,y,color='#fff1d2',size=17,stroke=5){
 ctx.save();ctx.translate(x,y);ctx.scale(ratio,1);
 ctx.font='800 '+size+'px Be, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 ctx.strokeStyle='#100e1c';ctx.lineWidth=stroke;ctx.strokeText(text,0,1);ctx.fillStyle=color;ctx.fillText(text,0,0);ctx.restore()
}
function shadow(x,w,lift=0){
 const k=1-clamp(lift/550,0,.38);ctx.fillStyle='#2918266e';ctx.beginPath();ctx.ellipse(x,FLOOR+1,w*k*ratio,7*k,0,0,Math.PI*2);ctx.fill()
}
function sprite(id,x,y,h,dir=1){
 if(!sheet.naturalWidth)return;
 const [u,v,w,t,center]=spriteRects[id],s=h/t;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.translate(Math.round(x),Math.round(y));ctx.scale(dir*ratio,1);
 ctx.drawImage(sheet,u,v,w,t,Math.round(-center*s),-h,Math.round(w*s),h);
 ctx.restore()
}
function avatar(el,id=0){
 if(!sheet.naturalWidth)return;
 const c=el.getContext('2d'),[x,y,w,h]=spriteRects[id];
 c.clearRect(0,0,el.width,el.height);c.imageSmoothingQuality='high';
 const len=id===0?214:Math.min(w,h*.76);
 c.drawImage(sheet,id===0?100:x+(w-len)/2,y+(id===0?8:0),len,len,0,0,el.width,el.height)
}
function flag(x,y,available){
 const n=Math.round(4*Math.sin(now*4));
 if(available){
  const ly=Math.round(y+n-45);
  ctx.save();ctx.translate(x,ly);
  ctx.shadowColor='#ffbb00';ctx.shadowBlur=15;
  rect(-8,0,16,10,'#291728');rect(-6,9,12,15,'#291728');rect(-6,25,12,12,'#291728');
  ctx.shadowBlur=0;rect(-5,3,10,6,'#fff9ac');rect(-5,6,10,5,'#ffce1a');rect(-3,10,6,11,'#ffbe12');rect(-3,28,6,6,'#ffce1a');
  rect(-4,3,4,5,'#ffffbf');rect(-3,28,5,2,'#fffbb5');ctx.restore()
 }else{
  ctx.save();ctx.translate(x,Math.round(y+n-24));ctx.scale(1.12,1.12);
  const arr=['111111111111111','122222222222221',' 1322222222231 ','  13333333331  ','   133333331   ','    1333331    ','     13331     ','      131      ','       1       '];
  arr.forEach((row,j)=>[...row].forEach((a,i)=>{if(a!==' ')rect((i-7.5)*1.5,j*1.5,2,2,['','#0f2227','#ccffb4','#45ff80'][a])}));
  ctx.restore()
 }
}
function scenery(){
 const bg=landscape[Math.ceil(p.zone/2)],sh=p.zone?665:941,offset=p.zone&&p.zone%2===0?sh:0;
 ctx.imageSmoothingEnabled=true;
 if(bg.naturalWidth)ctx.drawImage(bg,0,offset,bg.naturalWidth,sh,0,0,WIDTH,768);
 else rect(0,0,WIDTH,768,'#182137');
 ctx.imageSmoothingEnabled=false;
 const gradient=ctx.createLinearGradient(0,596,0,768);
 gradient.addColorStop(0,'#0d102000');gradient.addColorStop(1,'#060819a8');
 ctx.fillStyle=gradient;ctx.fillRect(0,596,WIDTH,172);
 if(side?.rule==='snow')rect(0,0,WIDTH,595,'#bcf6ff39');
 if(side?.rule==='mirror')rect(0,0,WIDTH,595,'#7b56dd50');
 if(p.fx){
  const snow=side?.rule==='snow',fire=p.zone===4;
  for(let i=0;i<(snow?82:26);i++){
   const x=((i*377.11+now*(20+i%13*4))%1440)-40;
   const y=fire?568-((i*75+now*39)%540):(i*167.35+now*(snow?66:15+i%4*6))%566;
   const a=now*2.4+i*77;
   ctx.globalAlpha=.6+Math.sin(a)*.28;
   if(snow||i%3||fire)rect(x,y,3,fire?6:3,fire?'#ff9638':'#fff8bd');
   else{
    ctx.save();ctx.translate(x,y+Math.cos(a)*9);ctx.rotate(.45+Math.sin(a));ctx.scale(.6+i%4*.14,Math.cos(a+.43));
    rect(-6,-2,13,5,p.zone>1?'#f77079':'#9cc828');rect(-3,-4,9,3,p.zone>1?'#ffd5a5':'#e0f63c');
    rect(-8,1,9,2,p.zone>1?'#ac4950':'#427929');ctx.restore()
   }
  }
  ctx.globalAlpha=1
 }
}
const SIGN=1218;
function sign(){
 const x=SIGN,y=FLOOR;
 ctx.save();ctx.translate(x,y);ctx.scale(ratio,1);
 rect(-10,-86,20,82,'#301829');rect(-7,-82,14,77,'#76402b');rect(-5,-54,4,46,'#b87346');rect(2,-41,4,30,'#562a27');
 for(let i=0;i<2;i++){
  ctx.fillStyle=i?'#94512e':'#26182a';ctx.beginPath();
  const m=i*4;
  ctx.moveTo(-73+m,-99+m);ctx.lineTo(46,-99+m);ctx.lineTo(46,-106+m);ctx.lineTo(80-m,-80);ctx.lineTo(46,-53-m);
  ctx.lineTo(46,-59-m);ctx.lineTo(-73+m,-59-m);ctx.closePath();ctx.fill()
 }
 rect(-68,-95,114,4,'#e7a951');rect(-66,-91,111,5,'#b67236');rect(-66,-68,110,5,'#572b28');
 for(let i=0;i<2;i++){rect(-65,-90+17*i,5,5,'#351f27');rect(-65,-90+17*i,3,2,'#dbc090')}
 ctx.drawImage(iconImage('right'),36+Math.round(Math.sin(now*4)*3),-90,21,21);
 ctx.restore();label(places[1],x-12*ratio,y-79,'#fff3ba',15.5,4);
}
function village(){
 sign();shadow(TEACHER,43);
 sprite(8,TEACHER,FLOOR+3,Math.round(135+Math.sin(now*3)*1.6),hero.x<TEACHER-25?-1:1);
 if(mission()?.kind==='talk')flag(TEACHER,FLOOR-175,true);
 label('Thầy Ren',TEACHER,FLOOR-155,'#ffdd48',18)
}
function drawHero(){
 const h=hero,x=h.x,y=FLOOR-h.y;
 shadow(x,46,h.y);
 let pose=h.attack>0?h.pose:h.y>2?4:h.walk?[1,2,3,2][Math.floor(h.run*14)%4]:0;
 let height=[131,111,117,116,124,122,119,127][pose];
 if(!pose)height+=Math.round(Math.sin(now*3.8)*2);
 if(h.clone>0){
  ctx.globalAlpha=.69;sprite(pose,x-h.dir*54,y-10,height,h.dir);ctx.globalAlpha=1
 }
 if(h.shield>0){
  ctx.strokeStyle='#fed77c';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y-68,68,90,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#e7ab442e';ctx.fill()
 }
 if(h.hit>0||h.inv>0&&h.inv<=.58)ctx.globalAlpha=.72+.24*Math.cos(now*55);
 sprite(pose,x,y+3,height,h.dir);ctx.globalAlpha=1;
 if(!h.walk&&!h.attack&&h.y<=2)flag(x,y-171,false);
 label(p.name,x,y-152,'#66ff94',18,5)
}
function drawParty(){
 if(petActive()){
  const dir=hero.x<petX?-1:1;
  shadow(petX,25);
  sprite(11,petX,FLOOR+2-Math.abs(Math.sin(now*12))*(hero.walk?7:0),56+Math.round(Math.sin(now*4)*1.5),dir)
 }
 if(companion()){
  shadow(friendX,37);sprite(10,friendX,FLOOR+2,121+Math.round(Math.sin(now*3)),hero.x>friendX?1:-1);
  label('Rin',friendX,FLOOR-143,'#acdbff',16)
 }
}
function drawMob(e){
 if(!e.hp&&e.dead<1.2)return;
 let x=e.x,y=FLOOR-(e.type==='tengu'?28+5*Math.sin(now*4):0);
 const action=!e.hp?'dead':e.hurt>0?'hurt':e.attack>0||e.wind>0?'attack':e.walk?'move':'idle';
 if(e.wind>0){
  const r=e.boss?148:76;
  rect(e.aim-r,FLOOR-10,2*r,14,'#960d2ece');rect(e.aim-r,FLOOR-10,r*2*(1-e.wind/(e.boss?.76:.50)),11,'#ff4944');
  label('!',x,y-e.h-63,'#ff574b',32)
 }
 shadow(x,e.h*.32);ctx.save();ctx.translate(x,y);ctx.scale(ratio,1);
 if(!e.hp)ctx.globalAlpha=clamp((e.dead-1.2)*2.5,0,1);
 drawEnemy(ctx,e.type,0,0,e.h,e.dir,now,action);ctx.restore();
 if(!e.hp)return;
 const hp=e.type!=='dummy'||e.hp<e.max;
 const near=within(x,92);
 const ty=y-e.h-(near?103:hp?34:21);
 label(enemyName(e),x,ty,e.boss?'#ffae77':'#fff7d9',e.boss?19:16);
 if(hp){
  const w=e.boss?148:78;
  rect(x-w/2-2,ty+13,w+4,10,'#141326');rect(x-w/2,ty+15,w,6,'#4c2c37');
  rect(x-w/2,ty+15,w*e.hp/e.max,6,'#f34643');rect(x-w/2,ty+15,w*e.hp/e.max,2,'#ffaaa1')
 }
 if(e.stun>0)label('✧ ✦ ✧',x,ty-24,'#ffdc64',16)
}
function drawFX(){
 for(const d of drops){
  const h=FLOOR-d.y-5*Math.sin(now*5+d.x);
  ctx.save();ctx.shadowColor='#ffdf52';ctx.shadowBlur=14;ctx.drawImage(iconImage('gem'),d.x-21,h-21,42,42);ctx.restore();
  label('◆',d.x,h-36,'#f7feff',12)
 }
 for(const s of shots){
  if(s.age<0)continue;
  const size=s.id===1?41:79;
  ctx.save();ctx.translate(s.x,FLOOR-s.y);ctx.scale(s.dir,1);ctx.shadowColor=sparkColor[s.id];ctx.shadowBlur=19;
  ctx.rotate(s.id===1?s.age*21:Math.PI/4);
  ctx.drawImage(iconImage(techniques[s.id][0]),-size/2,-size/2,size,size);ctx.restore()
 }
 for(const f of fx){
  const x=f.x,y=FLOOR-f.y,t=clamp(f.life/(f.time||.23),0,1);ctx.save();ctx.globalAlpha=t;
  if(f.type==='particle')rect(x,y,6,5,f.color);
  if(f.type==='text')label(f.text,x,y,f.color,f.size);
  if(f.type==='slash'){
   ctx.translate(x-33*f.dir,y);ctx.scale(f.dir,1);ctx.rotate(1.65-t*3.5);
   ctx.lineWidth=11*t;ctx.shadowColor='#67dfff';ctx.shadowBlur=12;ctx.strokeStyle=f.color;
   ctx.beginPath();ctx.arc(0,0,72,-1.6,1.3);ctx.stroke()
  }
  if(f.type==='bolt'){
   ctx.shadowColor='#15e3ff';ctx.shadowBlur=23;ctx.lineWidth=20*t;ctx.strokeStyle='#46bcff';
   ctx.beginPath();ctx.moveTo(x,y);
   for(let i=1;i<12;i++)ctx.lineTo(x+Math.sin(86*i+Math.floor(now*30))*43,y-i*60);
   ctx.stroke();ctx.lineWidth=9*t;ctx.strokeStyle='white';ctx.stroke()
  }
  if(f.type==='dash'){
   for(let i=-3;i<=3;i++)rect(x,y+i*9,f.dest-x,i%2?2:6,i%2?'#fff':f.color)
  }
  if(f.type==='log')ctx.drawImage(iconImage('wood'),x-44,y-88,88,88);
  ctx.restore()
 }
}
function paint(){
 camera();ctx.setTransform(sx*dpr,0,0,sy*dpr,-scrollX*sx*dpr,0);
 if(p.fx&&shake>0)ctx.translate(shake*(Math.random()-.5),shake*(Math.random()-.5));
 scenery();if(!p.zone)village();
 drawParty();for(const e of enemies)drawMob(e);drawHero();drawFX();
 $('#damage').style.opacity=p.fx?clamp(blink,0,1):0
}
window.addEventListener('resize',resize);resize();
