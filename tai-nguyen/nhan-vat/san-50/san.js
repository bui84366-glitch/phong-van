'use strict'
const $=s=>document.getElementById(s), canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
const main=[1,31,37,38,40], others=people.filter(a=>!main.includes(a.id)).map(a=>a.id)
const names=i=>people[i-1].ten.replace(/^(Nara|Hyūga|Akimichi|Yamanaka|Inuzuka|Aburame) /,'')
for(const p of people)$('who').add(new Option(String(p.id).padStart(2,'0')+' · '+p.ten,p.id))
const images=files.map(f=>{let im=new Image();im.src=f;return im})
const [base,plate,idle,motion,extra]=images
const support=id=>[4,5,9,10,12,13,16,18,20,21,23,27,29,47].includes(id)
const arts=['Đập đất · hồi máu','Dầu lửa · cháy chậm','Song đao · màn khói','Liên cước · lao tới','Uy áp · ngắt thuật','Xà trận · trói và độc','Tháo tạ · tăng tốc','Điểm huyệt · khóa thuật','Nhu quyền · phản đòn','Bóng · giữ chân']
const artRange=[330,530,285,300,490,470,320,275,260,690]
const watching=()=>mode===3||mode===4
const floor=655, clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
let player,enemy,mode=0,time=0,paused=false,hidden=false,ready=false,finished='',fx=[],count=0
const keys=new Map()
const held=k=>[...keys.values()].includes(k)
function actor(id,x,dir=1){
 return {id,x,dir,y:0,vy:0,life:1200,energy:100,food:3,combo:0,chain:0,queue:0,attack:null,move:false,
  buff:0,burn:0,seal:0,land:0,next:0,root:0,stun:0,inv:0,step:0,recharge:0}
}
function reset(){
 mode=$('mode').selectedIndex
 let vs=mode===1||mode===2
 if(vs)$('who').value=37
 for(const o of $('who').options)o.disabled=mode===5&&(+o.value<31||+o.value>40)
 if(mode===5&&$('who').selectedOptions[0].disabled)$('who').value=31
 $('who').disabled=vs||mode===4
 player=actor(+$('who').value,mode===2?105:mode===1||mode===5?550:1060)
 enemy=vs||mode===5?actor(40,mode===2?540:1030,-1):actor(0,1265,-1)
 enemy.next=1.25
 keys.clear();fx=[];count=0;time=0;finished='';paused=false
 $('pause').textContent='Tạm dừng'
 $('hit').textContent=support(player.id)?'Thực hiện':'Đánh'
 $('skill').disabled=support(player.id)
 $('keys').hidden=watching();$('keys').style.display=watching()?'none':'flex'
 $('help').textContent=mode===5?'L · '+arts[player.id-31]+' · 30 nội lực. Né hoặc nhảy qua bóng.':vs?'Nhảy qua bóng hoặc né lúc Ảnh Lộc kết ấn. Tiến gần để đá. Tuyệt kỹ tiêu 30 nội lực.':mode===4?'Ảnh chốt nguyên bản, không chồng hiệu ứng.':mode===3?'Chọn một người để xem nhóm năm theo số thứ tự. Ẩn tên và bỏ màu để kiểm tra dáng.':
 people[player.id-1].dongTac+' · '+(main.includes(player.id)?'Bốn hình chạy, hai hình chuẩn bị, ra đòn và trúng đòn.':'Dáng thử theo vai. Chưa phải bộ chiến đấu hoàn chỉnh.')
}
$('who').onchange=$('mode').onchange=$('reset').onclick=reset
$('name').onclick=()=>$('name').setAttribute('aria-pressed',hidden=!hidden)
$('grey').onclick=()=>{canvas.style.filter=canvas.style.filter?'':'grayscale(1)';$('grey').setAttribute('aria-pressed',!!canvas.style.filter)}
$('pause').onclick=()=>{paused=!paused;keys.clear();$('pause').textContent=paused?'Tiếp tục':'Tạm dừng'}
$('more').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if($('board').requestFullscreen)$('board').requestFullscreen().catch(()=>$('note').textContent='Hãy xoay ngang thiết bị.')}
function input(k){
 const a=player
 if(paused||finished||watching()||!ready)return
 if(k==='swap'&&!mode){$('who').value=a.id%50+1;reset();return}
 if(k==='food'&&a.food&&a.life<1200){a.food--;a.life=Math.min(1200,a.life+360);return}
 if(time<a.root||time<a.stun)return
 if(time<a.inv&&['hit','skill'].includes(k))return
 if(k==='jump'&&!a.y&&!a.vy)a.vy=760
 if(k==='dodge'&&time>=a.recharge){
  a.recharge=time+.88;a.inv=time+.26;a.attack=null;a.queue=0
  a.x=clamp(a.x+((held('right')-held('left'))||-a.dir)*134,85,1585)
 }
 if(k==='hit')a.queue=Math.min(3,a.queue+1)
 if(k==='skill'&&!support(a.id)&&!a.attack&&time>=a.seal&&a.energy>=30){a.energy-=30;attack(a,true)}
}
function press(key,k){if(keys.has(key))return;keys.set(key,k);input(k)}
const keymap={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',Space:'jump',KeyJ:'hit',KeyK:'dodge',KeyL:'skill',KeyH:'food',KeyA:'left',KeyD:'right'}
onkeydown=e=>{if(e.target.tagName==='SELECT'&&e.code.startsWith('Arrow'))return;let k=keymap[e.code];if(k){e.preventDefault();press(e.code,k)}}
onkeyup=e=>keys.delete(e.code)
onblur=()=>keys.clear()
document.addEventListener('visibilitychange',()=>{if(document.hidden)keys.clear()})
function bind(el,k){
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);press(e.pointerId,k)}
 el.onlostpointercapture=e=>keys.delete(e.pointerId)
 el.onclick=e=>{if(e.detail===0)input(k)}
}
for(let el of $('keys').children)bind(el,el.id)
const point=e=>{let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*1670/b.width,(e.clientY-b.top)*941/b.height]}
let stick=null
function steer(e){
 let [x,y]=point(e);keys.set(e.pointerId,x<119?'left':x>165?'right':'')
 if(y<760)input('jump')
}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);let [x,y]=point(e)
 if(x<300&&y>660){stick=e.pointerId;steer(e);return}
 if(y>650&&x>1420)press(e.pointerId,y<760?'swap':'hit')
 else if(y>745&&x>1270)input('food')
 else if(y>740&&x>570&&x<1100)input(['hit','dodge','skill','jump','food'][Math.floor((x-570)/106)])
 else if(y<150&&x>1450&&document.fullscreenElement)document.exitFullscreen()
}
canvas.onpointermove=e=>{if(e.pointerId===stick)steer(e)}
canvas.onlostpointercapture=e=>{if(stick===e.pointerId)stick=null;keys.delete(e.pointerId)}
function attack(a,special){
 const t=a===player?enemy:player
 a.dir=t.x>=a.x?1:-1
 a.combo=time<=a.chain?a.combo%3+1:1
 const speed=({1:.44,31:.72,37:.32,38:.49,40:.66})[a.id]||.55
 const len=special?speed*1.38:speed
 a.attack={start:time,len,special,done:false}
 a.chain=time+len+.5
}
function update(a,b,dt){
 a.move=false;a.energy=Math.min(100,a.energy+dt*8)
 const airborne=a.y>0
 a.y=Math.max(0,a.y+a.vy*dt);a.vy=a.y?a.vy-dt*1770:0
 if(airborne&&!a.y)a.land=time+.09
 if(time<a.stun||time<a.root)return
 if(a===player){
  const v=Number(held('right'))-Number(held('left'))
  if(v&&!a.attack){
   a.dir=v;a.move=true;a.step+=dt*(a.id===37?13:9)
   a.x=clamp(a.x+v*dt*(a.id===37?(time<a.buff?660:470):345),85,1585)
  }
  if(time>=a.inv&&!a.attack&&(a.queue||held('hit'))){if(a.queue)a.queue--;attack(a,false)}
 }else if(!a.attack){
  a.dir=Math.sign(b.x-a.x)||1
  if(time>=a.next&&time>=a.seal){attack(a,true);a.next=time+2.35}
  else if(Math.abs(b.x-a.x)<285){a.x=clamp(a.x-dt*125*a.dir,85,1585);a.move=true;a.step+=dt*7}
 }
 const q=a.attack
 if(!q)return
 const u=(time-q.start)/q.len
 if(!q.done&&u>=.52){
  q.done=true
  if(q.special){
   if(a.id===31)a.life=Math.min(1200,a.life+180)
   if(a.id===33)a.inv=time+.38
   if(a.id===34)a.x=clamp(a.x+a.dir*Math.min(185,Math.max(0,Math.abs(b.x-a.x)-95)),85,1585)
   if(a.id===37)a.buff=time+2
   if(a.id===39)a.buff=time+1.25
  }
  const range=q.special?(artRange[a.id-31]||385):a.id===40?490:230
  if(!support(a.id))fx.push({who:a.id,owner:a,target:b,x:a.x,y:a.y,d:a.dir,range,start:time,duration:a.id===40?.49:.27,hit:false,power:q.special?190:60+20*a.combo,combo:a.combo,special:q.special})
  if(a.id===40&&a.combo===3)a.x=clamp(a.x-55*a.dir,85,1585)
 }
 if(u>=1)a.attack=null
}
function tick(dt){
 if(paused||finished||watching())return
 time+=dt;update(player,enemy,dt)
 if(enemy.id){
  update(enemy,player,dt)
  if(time<enemy.burn){
   enemy.life=Math.max(0,enemy.life-55*dt)
   if(!enemy.life){finished='Hoàn thành · Bấm Làm lại để thử tiếp';return}
  }
 }
 for(let e of fx){
  const b=e.target,x=(b.x-e.x)*e.d,p=(time-e.start)/e.duration
  if(e.hit||x<0||x>e.range||x>e.range*p+55)continue
  e.hit=true
  if(time<b.inv||Math.abs(e.y-b.y)>(e.who===40?25:105))continue
  if(b.id===39&&time<b.buff){
   b.buff=0;e.owner.life=Math.max(0,e.owner.life-e.power)
   if(!e.owner.life){finished='Hoàn thành · Phản đòn';break}
   continue
  }
  if(e.special){
   if(e.who===32||e.who===36)b.burn=time+1.6
   if(e.who===36)b.root=time+.62
   if(e.who===35)b.next=Math.max(b.next,time+2.5)
   if(e.who===38)b.seal=time+3
  }
  b.life=Math.max(0,b.life-e.power)
  b.stun=time+.21;b.attack=null;b.queue=0
  if(e.who===40&&e.special)b.root=time+.84
  if(e.who===38&&b.id&&e.combo===3)b.x=clamp(b.x+105*e.d,85,1585)
  if(e.who===37&&b.id&&e.combo===3)b.vy=460
  if(e.owner===player)count++
  if((enemy.id&&!b.life)||(!enemy.id&&count>=10)){finished=b===player?'Thử lại · Nhảy trước khi bóng chạm chân':'Hoàn thành · Bấm Làm lại để thử tiếp';break}
 }
 fx=fx.filter(e=>time-e.start<e.duration)
}
function line(x,y,r,h,col){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);c.fill()
}
function label(s,x,y,size,color='#fff7b1',width=255){
 c.font='bold '+size+'px sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=6
 c.strokeStyle='#10222e';c.strokeText(s,x,y,width);c.fillStyle=color;c.fillText(s,x,y,width)
}
function frame(img,n,cols){
 c.drawImage(img,n%cols*256,Math.floor(n/cols)*192,256,192,-128,-180,256,192)
}
// Giữ đúng ô ảnh gốc. Nhịp chuẩn bị, ra đòn, thu tay của mỗi vai.
const timing={1:[.21,.78],31:[.34,.89],37:[.16,.72],38:[.22,.76],40:[.32,.83]}
function poseAt(a){
 if(time<a.stun)return 7
 if(time<a.inv)return 4
 if(a.attack){
  const u=(time-a.attack.start)/a.attack.len
  const [wind,recover]=timing[a.id]||[.25,.84]
  return u<wind?4:u<.52?5:u<recover?6:4
 }
 if(a.y)return a.vy>0?1:3
 if(time<a.land)return 4
 return a.move?Math.floor(a.step)%4:-1
}
function draw(a,pose=-1){
 const k=main.indexOf(a.id), q=a.attack,u=q?(time-q.start)/q.len:0
 const h=a.y+(q&&a.id===37&&a.combo===3?Math.sin(u*Math.PI)*32:0)
 const f=pose>=0?pose:poseAt(a)
 line(a.x,floor,52-h*.08,7,'#3d230e68')
 c.save();c.translate(a.x,floor-h);c.scale(a.dir*.83,.83)
 if(time<a.inv)c.globalAlpha=.54
 if(a.id>=46&&q&&f===6)frame(idle,a.id-1,5)
 else if(f>=0&&k>=0)frame(motion,k*8+f,8)
 else if(f>=0&&extra&&extra.naturalWidth)frame(extra,others.indexOf(a.id)*4+[0,1,0,1,2,2,3,2][f],12)
 else frame(idle,a.id>=46&&f===-1?a.id+4:a.id-1,5)
 c.restore()
 if(time<a.root)line(a.x,floor,64,12,'#272439bd')
 if(!hidden)label(names(a.id),clamp(a.x,127,1543),floor-h-155,29,a===player?'#64efff':'#ffea77')
 if(a===enemy||time<a.stun||time<a.root){
  c.fillStyle='#322337';c.fillRect(a.x-55,floor-h-146,110,10);c.fillStyle='#e45136';c.fillRect(a.x-53,floor-h-144,106*a.life/1200,6)
 }
}
function effect(e){
 const p=(time-e.start)/e.duration,X=Math.max(0,Math.min(e.range*p,(e.target.x-e.x)*e.d))
 c.save();c.translate(e.x,floor-e.y);c.scale(e.d,1);c.globalAlpha=Math.min(1,(1-p)*3)
 c.lineCap='round';c.strokeStyle=({40:'#281c39',37:'#ff8a22',38:'#34eeff',31:'#693e24'})[e.who]||'#fff3a4'
 c.shadowColor='#331605';c.shadowBlur=4;c.lineWidth=9
 c.beginPath()
 if(e.who===40&&e.special){c.moveTo(0,0);c.quadraticCurveTo(X*.35,-14,X,0);c.lineWidth=15}
 else if(e.who===31){c.moveTo(12,0);for(let i=0;i<X;i+=16)c.lineTo(i,i%32?-28:0)}
 else if(e.who===38){for(let i=0;i<3;i++){c.moveTo(X-21*i,-103);c.quadraticCurveTo(X+35-21*i,-68,X-21*i,-26)}}
 else if(e.who===37)c.arc(X-26,-69,48,-1.15,1.15)
 else {c.moveTo(X-60,-62);c.lineTo(X,-66)}
 c.stroke();c.restore()
}
// Khi thay mộc nhân bằng một người, giữ mây, bụi cây và hai cột rào gốc.
// Chỉ phủ dấu chọn, thanh máu, bia và bóng dưới chân ở tọa độ ảnh B18.
let dummyCover
function hideDummy(){
 if(!dummyCover){
  // Lưu lớp hiển thị một lần. Mép mờ tránh tạo viền chữ nhật trên mây.
  dummyCover=document.createElement('canvas')
  dummyCover.width=130;dummyCover.height=189
  const layer=dummyCover.getContext('2d')
  layer.translate(-1202,-489)
  const area=new Path2D('M1250 493H1282V516H1310V537H1291V570H1316V604H1292V646H1315V664H1218V646H1240V604H1217V570H1240V537H1220V516H1250Z')
  layer.lineJoin='round'
  layer.lineWidth=6
  layer.shadowBlur=10
  layer.shadowColor='black'
  layer.fill(area);layer.stroke(area)
  layer.globalCompositeOperation='source-in'
  // Lấy khoảng trống giữa hai cột, giữ nguyên độ cao của hàng rào.
  layer.drawImage(plate,504,14,112,189,1202,489,130,189)
 }
 c.drawImage(dummyCover,1202,489)
}
function render(){
 c.drawImage(base,0,0)
 if(mode!==4){
  c.drawImage(plate,326,475)
  if(enemy.id||mode===3)hideDummy()
  if(mode===3){
   let first=Math.floor((player.id-1)/5)*5+1
   for(let j=0;j<5;j++){let a=actor(first+j,375+j*227);draw(a)}
  }else{
   c.fillStyle='#2d2631';c.fillRect(1227,524,76,8)
   if(!enemy.id){c.fillStyle='#eb4430';c.fillRect(1227,524,76*(10-count)/10,8)}
   else {c.drawImage(plate,380,0,150,70,1190,475,150,70);draw(enemy)}
   draw(player);fx.forEach(effect)
   if(enemy.attack&&!enemy.attack.done)label('Sắp kéo bóng',clamp(enemy.x,160,1510),445,31,'#ffd4a0')
   if(mode===5){
    const status=time<enemy.seal?'Khóa thuật':time<enemy.root?'Giữ chân':time<enemy.burn?'Mất máu':time<player.buff?(player.id===39?'Phản đòn':'Tăng tốc'):''
    if(status)label(status,830,370,30)
    if(player.attack?.special)label(arts[player.id-31],830,410,27,'#ffe476',370)
   }
   if(time<player.root)label('Bị giữ chân',player.x,471,30)
  }
  c.fillStyle='#27594a';c.beginPath();c.roundRect(44,31,168,61,12);c.fill()
  c.fillStyle='#10273f';c.beginPath();c.roundRect(105,127,220,57,9);c.fill()
  label(mode===3?'Nhóm nhân vật':'Sân học viện',215,149,21,'#ffe476',204)
  if(!hidden)label(mode===3?'So dáng':names(player.id),126,57,22,'#fffbc6',146)
  label(String(player.life),126,82,22,'#f4f4ef')
  label(mode===3?'Đối chiếu':mode?'Đấu thử':support(player.id)?'Thử động tác':'Trúng '+count+'/10',215,173,25,'white',201)
  for(let [y,w,val,col] of [[36,192,player.life/1200,'#f14d33'],[76,168,player.energy/100,'#46baf6']]){
   c.fillStyle='#402738';c.fillRect(229,y,w,15);c.fillStyle=col;c.fillRect(229,y,w*val,15)
  }
  line(1414,854,18,18,'#2b2321');label(player.food,1414,863,24)
  ;['Đánh','Né','Kỹ năng','Nhảy','Ăn'].forEach((s,i)=>label(s,623+i*103,893,21,'white',94))
  line(830,826,26,23,'#452322');label(Math.floor(player.energy),830,834,24)
  if(finished||paused)label(paused?'Tạm dừng':finished,835,340,47,'white',1150)
 }
 const text=paused?'Tạm dừng':finished||[support(player.id)?people[player.id-1].dongTac+' · Vai hỗ trợ, không tính sát thương':'Số đòn trúng '+count+'/10','Đấu giữa sân','Đấu sát mép','Năm mẫu cùng đường chân','Ảnh B18 nguyên bản','Trúng '+count+' · '+arts[player.id-31]][mode]
 if($('note').textContent!==text)$('note').textContent=text
}
let last=0
function loop(ms){tick(Math.min(.04,(ms-last)/1000));last=ms;render();requestAnimationFrame(loop)}
reset()
Promise.all(images.map(im=>im.decode())).then(()=>{ready=true;requestAnimationFrame(loop)}).catch(()=>{$('note').textContent='Thiếu ảnh. Hãy mở bản HTML độc lập hoặc giải nén đủ thư mục.'})
