'use strict';
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sfx=name=>audioGame.sfx(name);
const saveKey='phongvan-save-v1';
const newSave=()=>({
 name:'Kaito',lv:1,xp:0,gold:1250,gems:20,point:0,element:null,hp:120,mp:100,
 stage:0,done:0,zone:0,potions:5,owned:[],worn:[],levels:[1,1,1,1,1,1,0,0,0,0,0],
 slots:[0,1,2,3,4,5],bonus:[],audio:false,fx:true,friend:true,pet:true
});
function readSave(){
 try{const s=JSON.parse(localStorage.getItem(saveKey));if(s&&s.slots&&Array.isArray(s.levels))return {...newSave(),...s}}catch{}
 return newSave()
}
let p=readSave();
function save(){try{localStorage.setItem(saveKey,JSON.stringify(p))}catch{}}
const WIDTH=1366,FLOOR=570,TEACHER=310,DUMMY=941;
let hero={x:666,y:0,vy:0,dir:1,jumps:0,walk:false,target:null,job:'',attack:0,pose:0,inv:0,
 combo:0,comboTime:0,hit:0,run:0,clone:0,shield:0,leap:0,shieldCd:0};
let enemies=[],shots=[],fx=[],drops=[],side=null,score=0,limit=0;
let now=0,real=0,elapsed=0,freeze=false,active=false,auto=false,shake=0,blink=0,lastAttack=0,selected=0;
let petX=hero.x-88,friendX=hero.x-185,friendCd=1,petCd=7;
const held=new Set(), cd=Array(techniques.length).fill(0);
const completed=()=>p.stage>=story.length;
const mission=()=>side||story[p.stage];
const progress=()=>side?score:p.done;
const ready=()=>!!mission()&&progress()>=mission().total;
const has=n=>p.worn.includes(n);
const hpMax=()=>120+(p.lv-1)*18+(has(1)?45:0);
const mpMax=()=>100+(p.lv-1)*5+(has(3)?35:0);
const power=()=>14+(p.lv-1)*3+(has(0)?6:0);
const threshold=()=>95+p.lv*25;
const rank=()=>['Học viên','Hạ nhẫn','Trung nhẫn','Thượng nhẫn','Đội trưởng','Tông sư'][p.stage===0?0:p.stage<=4?1:p.stage<8?2:p.stage<10?3:p.stage<12?4:5];
const accessible=()=>p.stage>=8?4:p.stage>=6?3:p.stage>=4?2:p.stage>=1?1:0;
const enemyName=e=>p.zone===2&&e.type==='bandit'?'Đấu thủ':roster[e.type][0];
const companion=()=>p.zone!==0&&(side?.rule==='team'||side?.rule==='moon'||(p.stage>=4&&p.friend&&p.stage!==6&&side?.rule!=='mirror'&&side?.rule!=='prison'&&p.stage!==4));
const petActive=()=>p.pet&&side?.rule!=='mirror';
const cdTime=id=>techniques[id][4]*(p.element===id?.8:1);
const strength=id=>power()*(1+(p.levels[id]-1)*.23)*(p.element===id?1.2:1);
const sparkColor=['#e7f4ff','#8edfff','#ff9133','#5eeaff','#d5a1ff','#66ffb1','#61ffbe','#54bfff','#f6bd64','#ffdd6e','#ade478'];
function addXP(points){
 p.xp+=points;
 while(p.xp>=threshold()){
  p.xp-=threshold();p.lv++;p.point+=2;p.hp=hpMax();p.mp=mpMax();
  sfx('level');notice('Lên cấp '+p.lv+'  •  +2 điểm kỹ năng');burst(hero.x,85,'#ffdc40',32)
 }
}
function resetTarget(){hero.target=null;hero.job='';hero.walk=false}
function setAuto(on){auto=on;if(on){active=true;resetTarget()}updateHUD()}
function goTo(x,job){auto=false;hero.target=x;hero.job=job;active=true;updateHUD()}
function nearest(x=hero.x){
 return enemies.filter(e=>e.hp>0).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]
}
function within(x,dist){return Math.abs(hero.x-x)<dist}
function buildEnemy(type,x,ix=0){
 const [,h,hp,atk,speed,xp,gold]=roster[type];
 const factor=p.zone===2&&type==='bandit'?1.4:p.zone===4&&type==='tengu'?1.35:1;
 return {type,x,h,hp:hp*factor,max:hp*factor,atk:Math.round(atk*factor),speed,xp,gold,
 dir:type==='dummy'?1:-1,dead:0,attack:0,delay:1.25+ix*.75,wind:0,hurt:0,aim:0,walk:false,stun:0,boss:!!elite[type],home:x,ix}
}
function spawn(){
 enemies=[];drops=[];
 const q=mission(),doing=q&&p.zone===q.zone&&!ready();
 if(!p.zone){enemies=[buildEnemy('dummy',DUMMY)];return}
 let kind=doing?q.kind:['','boar','bandit','wolf','oni'][p.zone];
 if(kind==='seal'){
  drops=Array.from({length:q.total},(_,i)=>({x:310+i*860/(q.total-1),y:[50,167,74,214,114][i]})).slice(progress());return
 }
 if(kind==='trial')kind=trial[progress()];
 const n=elite[kind]||q?.kind==='trial'||(p.stage===4&&!side)?1:Math.min(3,doing?q.total-progress():3);
 enemies=Array.from({length:n},(_,i)=>buildEnemy(kind,n===1?910:540+i*284,i))
}
function moveZone(zone,x,keep=false){
 if(zone>accessible()&&!side){notice('Hoàn thành nhiệm vụ để mở khu vực này');return}
 p.zone=zone;
 Object.assign(hero,{x:x??(zone?177:666),y:0,vy:0,walk:false,dir:1,inv:1,jumps:0,combo:0,attack:0,hit:0,clone:0,shield:0,leap:0});
 petX=hero.x-86;friendX=hero.x-164;friendCd=1;petCd=7;
 lastAttack=0;hero.focus=null;shots=[];fx=[];shake=0;blink=0;resetTarget();held.clear();auto=false;active=!!side||keep;
 if(!zone){p.hp=hpMax();p.mp=mpMax()}
 spawn();audioGame.setBattle(!!zone);updateHUD();save();
 $('#fade').animate([{opacity:.92},{opacity:0}],{duration:370})
}
function nextMission(){
 const q=mission();if(!q||!ready())return;
 const oldZone=p.zone;
 if(side){
  if(!p.bonus.includes(q.id)){p.bonus.push(q.id);p.point++}
  side=null;score=limit=0
 }else{p.stage++;p.done=0}
 p.gold+=q.gold;p.gems+=q.gems;addXP(q.xp);p.hp=hpMax();p.mp=mpMax();sfx('win');
 closePanel();save();
 if(q.id!==undefined){moveZone(0);showPanel('specials');return}
 if(completed()){moveZone(0);showPanel('ending');return}
 moveZone(mission().zone,oldZone===mission().zone&&!oldZone?hero.x:undefined);
 if(q.kind==='talk'&&!q.gold){notice('Đã nhận nhiệm vụ • '+mission().title);goTo(DUMMY-88,'strike')}
 else{showPanel('brief')}
}
function advance(){
 if(!mission()||ready())return;
 if(side)score++;else p.done++;
 updateHUD();save();
 if(ready()){
  auto=false;resetTarget();held.clear();sfx('accept');
  if(mission().kind!=='talk'){notice('Nhiệm vụ hoàn thành!');lastAttack=.8}
 }
}
function startSide(id){
 side=specials[id];score=0;limit=({rush:35,moon:50,echo:30,stones:40})[side.rule]||0;
 cd.fill(0);p.mp=mpMax();p.hp=side.rule==='fate'?hpMax()/2:hpMax();closePanel();moveZone(side.zone,side.rule==='mirror'?650:undefined);
 notice(side.title)
}
function questRoute(){
 const q=mission();closePanel();
 if(!q)return;
 if(ready()){showPanel('reward');return}
 if(p.zone!==q.zone)moveZone(q.zone);
 switch(q.kind){
 case 'talk':goTo(TEACHER+84,'talk');break;
 case 'dummy':goTo(DUMMY-80,'strike');break;
 case 'seal':if(drops[0])goTo(drops[0].x,'collect');break;
 default:setAuto(true)
 }
}
function speak(){
 if(p.zone)return;
 if(!within(TEACHER,130)){goTo(TEACHER+(hero.x>TEACHER?80:-80),'talk');return}
 hero.dir=TEACHER>hero.x?1:-1;resetTarget();sfx('talk');
 if(mission()?.kind==='talk'){if(!p.stage){showPanel('choose');return}advance();showPanel('reward')}
 else showPanel('master')
}
function notifyFail(msg){if(real>notifyFail.after||!notifyFail.after){notice(msg);sfx("fail");notifyFail.after=real+1.1}}
function burst(x,y,color,n=12){
 if(!p.fx)return;
 for(let i=0;i<n;i++){
  const a=Math.random()*6.28,r=50+Math.random()*235;
  fx.push({type:'particle',x,y,color,vx:r*Math.cos(a),vy:r*Math.sin(a)+72,life:.18+Math.random()*.3})
 }
}
function popup(x,y,text,color='#ffda59',size=23){fx.push({type:'text',x,y,vy:76,life:.85,text,color,size})}
function effect(type,x,y,time,opts={}){fx.push({type,x,y,life:time,time,...opts})}
function impact(e,amount,id,extra=false){
 if(!e||e.hp<=0||ready()&&!p.zone&&mission()?.kind==='dummy')return;
 const critical=!extra&&Math.random()<.1,hit=Math.round(amount*(critical?1.5:1));
 e.hp=Math.max(0,e.hp-hit);e.hurt=.18;
 const c=sparkColor[id];burst(e.x,e.h*.65,c);
 sfx('hit');popup(e.x+Math.random()*42-21,e.h+42,hit+(critical?'!':''),critical?'#fff087':c,critical?32:23);
 shake=critical?6:3;
 if(e.type==='dummy'){
  if(mission()?.kind==='dummy')advance();
  if(!e.hp)e.hp=e.max;
  return
 }
 if(id===3||id===8){e.stun=e.boss?.35:1.1;e.wind=0}
 if(!e.boss)e.x=clamp(e.x+Math.sign(e.x-hero.x)*(id===6?145:id===0?16:8),70,1296);
 if(e.hp<=0){
  e.dead=1.6;e.wind=0;sfx('coin');burst(e.x,55,'#ffd967',22);
  p.gold+=e.gold;addXP(e.xp);
  popup(e.x,e.h+8,'+'+e.xp+' KN   +'+e.gold+' vàng','#fff084',16);
  const q=mission();
  if(p.zone===q?.zone&&(e.type===q.kind||q.kind==='trial'))advance();
  if(hero.job==='strike'&&hero.focus===e)resetTarget();
  save();updateHUD()
 }
}
function hurt(e){
 if(hero.inv>0||hero.y>98||p.hp<=0)return;
 const dmg=Math.round(e.atk*(hero.shield>0?.25:1));
 p.hp=Math.max(0,p.hp-dmg);hero.hit=.23;hero.inv=.45;blink=.54;shake=7;
 sfx(hero.shield>0?'guard':'hurt');popup(hero.x,hero.y+156,'−'+dmg,'#ff635e');updateHUD();
 if(!p.hp)lose()
}
function lose(){
 if(!side&&mission()?.kind==='trial')p.done=0;
 auto=false;resetTarget();sfx('lose');showPanel('lost')
}
function revive(){
 const id=side?.id;
 side=null;limit=score=0;closePanel();p.hp=hpMax();p.mp=mpMax();cd.fill(0);
 if(id!==undefined){startSide(id);return}
 moveZone(p.zone)
}
function throwShot(id,x,dir,dmg,delay=0){
 shots.push({x,y:Math.min(145,hero.y+65),id,dir,dmg,age:-delay,seen:new Set()})
}
function useTech(id){
 if(freeze||cd[id]>0||p.hp<=0||hero.attack>.16&&id!==5||lastAttack>0)return;
 if((side?.rule==='prison'&&id!==0&&id!==5)||(side?.rule==='peace'&&id>1)||(side?.rule==='next'&&id===5)){notifyFail('Không thể dùng chiêu này trong thử thách');return}
 const [name,,title,cost]=techniques[id];
 if(id===5){
  if(!p.potions){showPanel('shop');return}
  if(p.hp===hpMax()&&p.mp>=mpMax()-1){notifyFail('Máu và chakra đã đầy');return}
  p.potions--;p.hp=Math.min(hpMax(),p.hp+Math.ceil(hpMax()*.55));p.mp=Math.min(mpMax(),p.mp+mpMax()*.4);
  burst(hero.x,hero.y+64,'#83ffa3',25);popup(hero.x,hero.y+169,'Hồi phục','#74ff93');sfx('heal');cd[5]=4;save();updateHUD();return
 }
 const e=hero.focus?.hp>0&&hero.job==='strike'?hero.focus:nearest();
 const h=hero,dist=e?Math.abs(e.x-h.x):Infinity;
 if(p.mp<cost){if(!auto)notifyFail('Không đủ chakra');return}
 if(!id&&dist>123&&e&&!held.has('left')&&!held.has('right')){
  if(!auto){h.focus=e;goTo(e.x-Math.sign(e.x-h.x)*82,'strike')}
  return
 }
 if(e&&id!==4)h.dir=e.x>h.x?1:-1;
 if(!auto && (id!==0||h.job!=='strike'))resetTarget();
 selected=id;h.pose=id===0?(h.combo%2?6:5):id===1||id===4?6:7;
 h.attack=id===0?.24:.33;active=true;cd[id]=cdTime(id);p.mp-=cost;
 const c=sparkColor[id],dmg=strength(id);sfx(id===0?'slash':name);
 if(id===0){
  h.combo=(h.comboTime>0?h.combo:0)+1;h.comboTime=1;
  effect('slash',h.x+60*h.dir,h.y+63,.2,{dir:h.dir,color:h.combo%3?'#d9f8ff':'#ffe060'});
  if(dist<=130&&h.y<147){
   impact(e,dmg*(h.combo%3===0?2:1),0);p.mp=Math.min(mpMax(),p.mp+4)
  }
 }else{
  burst(h.x,h.y+62,c,12);
  if(id===1){throwShot(id,h.x,h.dir,dmg*.9);throwShot(id,h.x,h.dir,dmg*.9,.13)}
  if(id===2||id===6||id===7)throwShot(id,h.x,h.dir,dmg*(id===2?2.7:id===6?2.1:1.9));
  if(id===7)p.hp=Math.min(hpMax(),p.hp+Math.ceil(hpMax()*.2));
  if(id===3||id===8){
   if(id===8)h.shield=4;
   if(!e||dist>=760)effect('bolt',h.x+h.dir*125,30,.38);
   enemies.filter(a=>a.hp&&within(a.x,id===3?760:245)).forEach(a=>{
    if(id===3)effect('bolt',a.x,28,.41);
    impact(a,dmg*(id===3?3.4:1.15),id)
   })
  }
  if(id===4||id===10){
   const dest=clamp(id===10&&e?e.x+80*h.dir:h.x+263*h.dir,45,WIDTH-45);
   effect('dash',h.x,h.y+65,.32,{color:c,dest});
   if(id===10)effect('log',h.x,h.y,.55);
   if(id===4)enemies.filter(a=>Math.abs(a.x-(dest+h.x)/2)<=Math.abs(dest-h.x)/2+70).forEach(a=>impact(a,dmg*1.8,id));
   h.x=dest;h.inv=id===4?.5:1.5;
   if(id===10)h.dir*=-1
  }
  if(id===9)h.clone=6
 }
 updateHUD()
}
