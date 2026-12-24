'use strict';
const fmt=n=>Math.floor(n).toLocaleString('vi-VN');
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const tell=t=>escapeText(t.replaceAll('Kaito',p.name));
const icon=(name,alt='')=>`<img alt="${alt}" src="${pixelIcon(name)}">`;
const panel=$('#panel'),overlay=$('#overlay');
const skillKeys=['J','K','L','U','I','H'];
let page='',choice=2,currentSkill=0,currentExtra=0,shopTab='shop',message='',menuStack=[];
let controls=[];
function buildControls(){
 $('#hotbar').innerHTML=p.slots.map((id,i)=>{
  const [ic,,name]=techniques[id];
  return `<button class="tile" data-cast="${i}" style="--aura:${auras[id]}" aria-label="${name} (${skillKeys[i]})">
  ${icon(ic)}<span class="shortcut">${skillKeys[i]}</span><i class="cool"></i><span class="seconds"></span>${i===5?'<b class="count"></b>':''}</button>`
 }).join('');
 controls=[...document.querySelectorAll('[data-cast]')].map(btn=>({btn,shade:btn.querySelector('.cool'),timer:btn.querySelector('.seconds')}));
 $('#hint').hidden=true;
}
function notice(msg){
 const el=document.createElement('span');el.textContent=msg;
 const where=$('#notice');if(where.children.length>2)where.firstChild.remove();
 where.appendChild(el);setTimeout(()=>el.remove(),2400)
}
function writeText(selector,value){
 const el=$(selector);if(el.textContent!==String(value))el.textContent=value
}
function updateHUD(){
 const q=mission();
 writeText('#pname',p.name);writeText('#level','Lv. '+p.lv);
 for(const [id,n,m] of [['hp',p.hp,hpMax()],['mana',p.mp,mpMax()],['xp',p.xp,threshold()]]){
  $('.'+id+' i').style.transform='scaleX('+clamp(n/m,0,1)+')';
  if(id!=='xp')writeText('.'+id+' strong',Math.ceil(n)+' / '+m)
 }
 writeText('#gold',fmt(p.gold));writeText('#gems',fmt(p.gems));
 writeText('#qtitle',side?'Ngoại truyện':q?'Nhiệm vụ chính':'Sổ nhiệm vụ');
 writeText('#objective',ready()?'Nhận thưởng':q?.goal||'Khám phá ngoại truyện');
 writeText('#progress',ready()?'✓':q?.total>1?progress()+'/'+q.total:'');
 writeText('#zone',places[p.zone]);
 $('#auto').hidden=!p.zone||ready()||!!drops.length;
 $('#auto').classList.toggle('on',auto);writeText('#auto b',auto?'Dừng đánh':'Tự đánh');
 $('#auto').setAttribute('aria-pressed',String(auto));
 const near=!p.zone&&(within(TEACHER,123)||within(SIGN,109))&&!hero.job;
 $('#interact').hidden=!near;
 if(near)writeText('#interact',within(SIGN,109)?'E  •  Đến Rừng Trúc':'E  •  Trò chuyện');
 $('#skillDot').hidden=!p.point;
 if(controls.length){
  writeText('.count',p.potions);
  controls.forEach(({btn,shade,timer},i)=>{
   const id=p.slots[i],t=cd[id];
   btn.classList.toggle('chosen',selected===id);
   shade.style.height=t>0?Math.min(84,t/cdTime(id)*84)+'%':'0';
   timer.textContent=t>.45?Math.ceil(t):''
  })
 }
 $('#clock').hidden=!limit||ready();if(limit)writeText('#clock',Math.ceil(limit)+' giây')
}
const action=(cmd,label,secondary=false,disabled=false)=>`<button class="action${secondary?' sec':''}" data-action="${cmd}" ${disabled?'disabled':''}>${label}</button>`;
const tabs=(arr,activePage=page)=>`<div class="tabs">${arr.map(([cmd,label])=>`<button class="tab ${cmd===activePage?'current':''}" data-action="${cmd}">${label}</button>`).join('')}</div>`;
const tasks=()=>tabs([['quest','Cốt truyện'],['specials','Ngoại truyện'],['history','Nhật ký']]);
const badge=(ic,val)=>`<span class="pill">${icon(ic)} ${val}</span>`;
const money=()=>`<div class="chips">${badge('coin',fmt(p.gold))}${badge('gem',fmt(p.gems))}</div>`;
function rewardLine(q){
 if(!q.xp)return '';
 const newPoint=q.id!==undefined&&!p.bonus.includes(q.id);
 return `<div class="rewards">${badge('coin','+'+q.gold)}${badge('gem','+'+q.gems)}<span class="pill">+${q.xp} KN</span>${newPoint?'<span class="pill">+1 điểm kỹ năng</span>':''}</div>`
}
function dialogue(id,text){
 return `<div class="block"><canvas width="144" height="144" data-face="${id}"></canvas><div class="body"><h2>${names[id]}</h2><p>${tell(text)}</p></div></div>`
}
function attributes(){
 return `<div class="choices">${elements.map(([id,title,color])=>`<button style="--tone:${color}" class="${choice===id?'picked':''}" data-action="select-${id}">${icon(techniques[id][0])}${title}</button>`).join('')}</div>
 <p><b>${techniques[choice][2]}</b> · ${techniques[choice][5]}</p>
 <p class="note">Thuật sở trường mạnh hơn 20% và hồi chiêu nhanh hơn 20%. Bạn vẫn có thể học đủ năm thuộc tính.</p>`
}
function menuData(key){
 const q=mission();
 const point=`<span class="pill">${p.point} điểm kỹ năng</span>`;
 const title=`<div class="row"><h2>${q?.title||'Hoàn thành cốt truyện'}</h2>${q?badge('pin',places[q.zone]):''}</div>`;
 const routeName=q?.kind==='talk'?'Tìm thầy Ren':q?.kind==='seal'?'Tìm mảnh ấn':q?.kind==='dummy'?'Đến sân tập':'Tự chiến đấu';
 const overview=()=>`${title}${dialogue(q.speaker,q.intro)}<div class="row">${q.goal} <span style="color:#ffd362">${progress()} / ${q.total}</span></div>${rewardLine(q)}`;
 switch(key){
 case 'choose':
  return ['headband','Chọn thuộc tính chakra',dialogue(8,story[0].intro)+attributes()+action('accept','Nhận băng trán • Hệ '+elements.find(e=>e[0]===choice)[1])];
 case 'master':
  return ['scroll','Sân tập Phong Vân',dialogue(8,'Nhẫn thuật không có một con đường duy nhất. Con muốn thử thuộc tính khác hay tiếp tục hành trình?')+action('affinity','Đổi thuộc tính sở trường')+action('quest','Xem nhiệm vụ',true)];
 case 'affinity':
  return ['headband','Thuộc tính sở trường',attributes()+action('attune','Chọn '+elements.find(e=>e[0]===choice)[1])];
 case 'quest':
  if(side)return ['scroll',q.title,overview()+action(ready()?'claim':'route',ready()?'Nhận thưởng':routeName)+action('abandon','Rời ngoại truyện',true)];
  return ['scroll','Sổ nhiệm vụ',tasks()+(q?overview()+action(ready()?'claim':'route',ready()?'Nhận thưởng':routeName):dialogue(8,'Lớp học trò đầu tiên của con đã tốt nghiệp. Còn nhiều người ngoài làng cần đến sự giúp đỡ của con đấy.')+action('specials','Chọn ngoại truyện'))];
 case 'history':
  return ['scroll','Sổ nhiệm vụ',tasks()+`<div class="list">${story.map((s,i)=>`<button class="listrow ${i===p.stage?'current':''}" ${i>p.stage?'disabled':''} data-action="chapter-${i}"><span class="number">${i+1}</span><span class="body">${s.title}<small>${places[s.zone]}</small></span>${i<p.stage?'✓':i===p.stage?'Đang làm':'Chưa mở'}</button>`).join('')}</div>`];
 case 'recap':{
  const s=story[currentExtra];
  return ['scroll',s.title,dialogue(s.speaker,s.intro)+dialogue(s.speaker,s.end)+action('history','Nhật ký',true)]
 }
 case 'specials':
  return ['scroll','Sổ nhiệm vụ',tasks()+`<p class="note">Đã hoàn thành ${p.bonus.length}/11. Mỗi ngoại truyện thưởng 1 điểm kỹ năng khi vượt qua lần đầu.</p><div class="list">${specials.map((s,i)=>`<button class="listrow" data-action="extra-${i}"><span class="number">${i+1}</span><span class="body">${s.title}<small>${places[s.zone]} • Đề xuất cấp ${1+Math.floor(i*.8)}</small></span>${p.bonus.includes(i)?'<b class="success">✓</b>':icon('right')}</button>`).join('')}</div>`];
 case 'extra':{
  const s=specials[currentExtra];
  return ['scroll',s.title,dialogue(s.speaker,s.intro)+`<div class="row">${badge('pin',places[s.zone])}${s.goal} × ${s.total}</div>`+rewardLine(s)+`<div class="pair">${action('specials','Quay lại',true)}${action('start','Xuất phát')}</div>`]
 }
 case 'reward':
  if(!q)return menuData('ending');
  return ['scroll',q.title,dialogue(q.speaker,q.end)+rewardLine(q)+action('claim',q.id!==undefined?'Nhận thưởng':!p.stage?'Đến sân tập':'Nhận thưởng và tiếp tục')];
 case 'brief':
  return ['scroll','Nhiệm vụ mới',overview()+`<div class="pair">${action('close','Tự điều khiển',true)}${action('route',routeName)}</div>`];
 case 'ending':
  return ['headband','Người truyền lửa',dialogue(8,'Con đã đưa cả đội về nhà, Kaito. Giờ đến lượt các học trò viết tiếp câu chuyện của mình.')+'<p class="success">Đã hoàn thành 12 nhiệm vụ chính.</p>'+action('specials','Chơi ngoại truyện')+action('close','Về làng',true)];
 case 'map':
  if(side)return ['map','Đang làm ngoại truyện',`<p>Bạn đang tham gia <b>${q.title}</b>. Rời bản đồ sẽ kết thúc lượt thử này.</p>`+action('close','Tiếp tục')+action('abandon','Về làng',true)];
  return ['map','Bản đồ thế giới',`<div class="list">${places.map((z,i)=>`<button class="listrow mapcard ${i===p.zone?'current':''}" data-action="zone-${i}" ${i>accessible()?'disabled':''}>
  <canvas width="540" height="86" data-map="${i}"></canvas>${icon(i===p.zone?'pin':'map')}<span class="body">${z}<small>${regions[i]}</small></span>${i===p.zone?'Đang ở đây':i>accessible()?'Chưa mở':q?.zone===i?'Nhiệm vụ':'Đến đây'}</button>`).join('')}</div>
  <p class="note">Hoàn thành nhiệm vụ chính để mở thêm vùng đất. Về làng để hồi đầy máu và chakra.</p>`+action('quest','Sổ nhiệm vụ',true)];
 case 'skills':{
  const ids=[0,1,2,6,3,8,7,4,9,10];
  return ['stats','Kỹ năng',`<div class="row">${point}<span class="note">+2 điểm khi lên cấp</span></div><div class="list">${ids.map(id=>{
   const [ic,,name,cost]=techniques[id],key=skillKeys[p.slots.indexOf(id)];
   return `<button class="listrow" data-action="skill-${id}">${icon(ic)}<span class="body">${name}${p.element===id?' ★':''}<small>${p.levels[id]?'Cấp '+p.levels[id]:'Chưa học'} • ${cost} chakra</small></span>${key?'Phím '+key:p.levels[id]?'Gắn chiêu':'Học thuật'}</button>`
  }).join('')}</div>`]
 }
 case 'skill':{
  const i=currentSkill,[ic,,name,cost,,desc]=techniques[i],lv=p.levels[i],max=i===10||i===8?1:5;
  const slots=i&&lv?`<h2>Gắn vào phím</h2><div class="choices slots">${p.slots.slice(1,5).map((id,j)=>`<button style="--tone:${sparkColor[id]}" class="${i===id?'picked':''}" data-action="equip-${j+1}">${icon(techniques[id][0])}${skillKeys[j+1]}</button>`).join('')}</div>`:'';
  return [ic,name,`<div class="row">${point}<span>${lv?'Cấp '+lv+' / '+max:'Chưa học'}</span></div><p>${desc}</p>
  <p class="note">${cost} chakra • Hồi chiêu ${+cdTime(i).toFixed(2)} giây${p.element===i?' • Sở trường':''}</p>
  ${max>1?'<p class="note">Mỗi cấp sau cấp 1 cộng 23% sát thương gốc của chiêu.</p>':''}
  ${lv<max?action('levelup',lv?'Nâng cấp • 1 điểm':'Học thuật • 1 điểm',false,p.point<1):''}${slots}${action('skills','Danh sách kỹ năng',true)}`]
 }
 case 'player':{
  const el=elements.find(e=>e[0]===p.element);
  return ['headband','Hồ sơ nhẫn giả',`<div class="card"><canvas width="128" height="128" data-face="0"></canvas><div><h2>${escapeText(p.name)} · Lv. ${p.lv}</h2><p>${rank()}${el?' • Hệ '+el[1]:''}</p><p class="note">Kinh nghiệm ${p.xp} / ${threshold()}</p></div>${action('rename','Đổi tên',true)}</div>
  <div class="statbox">${[['Máu',Math.ceil(p.hp)+' / '+hpMax()],['Chakra',Math.ceil(p.mp)+' / '+mpMax()],['Sức đánh',power()],['Tốc độ',has(2)?'125%':'100%']].map(([name,val])=>`<div>${name}<b>${val}</b></div>`).join('')}</div>
  <h2>Đồng hành</h2>
  ${[11,10].map(id=>{
   const pet=id===11,on=pet?p.pet:p.friend;
   return `<div class="card"><canvas width="96" height="96" data-face="${id}"></canvas><div>${names[id]}<p class="note">${pet?(p.stage<8?'Hồi máu sau giao ước linh thú':'Hồi 9% máu mỗi 7 giây'):(p.stage<4?'Mở sau nhiệm vụ 4':'Yểm trợ bằng phi tiêu')}</p></div>${action(pet?'pet':'friend',on?'Cho nghỉ':'Gọi',true,!pet&&p.stage<4)}</div>`
  }).join('')}<div class="pair">${action('bag','Hành trang',true)}${action('skills','Kỹ năng')}</div>`]
 }
 case 'rename':return ['headband','Đổi tên',`<label for="nickname">Tên nhẫn giả • Tối đa 12 ký tự</label><input id="nickname" maxlength="12" value="${escapeText(p.name)}">${action('name','Lưu tên')}`];
 case 'bag':
  return ['bag','Hành trang',money()+`<div class="row"><h2>Trang bị</h2><span>${p.worn.length} / 4 đang dùng</span></div><div class="list">${[4,...p.owned].map(i=>{
   const it=items[i];return `<div class="listrow">${icon(it.icon)}<span class="body">${it.title}${i===4?' × '+p.potions:''}<small>${it.info}</small></span>${action(i===4?'drink':'wear-'+i,i===4?'Dùng':has(i)?'Tháo':'Trang bị',has(i))}</div>`
  }).join('')}</div>`+action('shop','Tới cửa hàng')+action('player','Hồ sơ nhẫn giả',true)];
 case 'shop':case 'gems':{
  shopTab=key;
  const stock=key==='shop'?[4,0,1,2]:[3,5];
  return ['shop','Cửa hàng của Mây',money()+tabs([['shop','Dùng vàng'],['gems','Dùng ngọc']])+`<div class="list">${stock.map(i=>{
   const it=items[i],got=p.owned.includes(i);
   return `<div class="listrow">${icon(it.icon)}<span class="body">${it.title}<small>${it.info}</small></span>${action('buy-'+i,got?'Đã mua':icon(it.gem?'gem':'coin')+fmt(it.price),false,got)}</div>`
  }).join('')}</div>`+dialogue(9,message||'Trang bị mua ở đây sẽ được mặc ngay. Cứ ghé lại khi em cần thêm bình hồi phục nhé!')+action('bag','Xem hành trang',true)]
 }
 case 'lost':
  return ['potion',p.hp?'Hết thời gian':'Bạn đã gục ngã',dialogue(8,'Nghỉ một lát đã. Đọc dấu hiệu dưới chân và nhảy lên trước khi kẻ địch ra đòn. Lần sau con sẽ làm được!')+action('revive','Thử lại')+action('home','Hồi sinh tại làng',true)];
 case 'settings':
  return ['settings','Cài đặt',`<h2>Nhẫn Giả Phong Vân</h2>
  <div class="row">Nhạc và âm thanh ${action('sound',p.audio?'Đang bật':'Đã tắt',!p.audio)}</div>
  <div class="row">Hiệu ứng và rung màn hình ${action('fx',p.fx?'Đang bật':'Đã tắt',!p.fx)}</div>
  <div class="row">Chế độ toàn màn hình ${action('full',document.fullscreenElement?'Thoát':'Mở',true)}</div>
  ${action('help','Hướng dẫn chơi')}${action('quest','Sổ nhiệm vụ',true)}
  <p class="note">Tự lưu tiến trình trên trình duyệt này. Lượt thử ngoại truyện đang chơi sẽ kết thúc khi tải lại trang.</p>
  ${action('reset','Chơi lại từ đầu',true)}`];
 case 'reset':return ['settings','Chơi lại từ đầu','<p>Tiến trình nhân vật trên trình duyệt này sẽ bị xóa. Bạn muốn bắt đầu lại từ nhiệm vụ đầu tiên?</p>'+action('settings','Giữ tiến trình')+action('erase','Xóa và chơi lại',true)];
 case 'help':
  return ['scroll','Hướng dẫn chơi',`<p>Chạm vào đường để di chuyển, vào thầy Ren để trò chuyện hoặc vào địch để áp sát và đánh. Mở sổ nhiệm vụ ở bên trái để tìm đường, tự đánh hoặc chơi ngoại truyện.</p>
  ${[['A · D','Di chuyển trái và phải'],['W · Space','Nhảy, nhấn lần hai để nhảy kép'],['E','Gặp thầy hoặc qua cổng'],['J','Đánh gần, giữ để liên kích'],['K · L · U · I','Bốn kỹ năng tùy chọn'],['H','Dùng bình hồi phục'],['M · N','Bản đồ và nhiệm vụ'],['B · C · P','Túi đồ, kỹ năng, cửa hàng'],['T','Bật hoặc tắt tự đánh']].map(([k,v])=>`<div class="row"><span class="key">${k}</span><span>${v}</span></div>`).join('')}
  <p class="note">Khi vệt đỏ xuất hiện, hãy nhảy hoặc lướt ra khỏi vùng bị đánh. Mở hồ sơ bằng cách chạm vào chân dung.</p>${action('close','Đã hiểu')}`];
 }
}

function showPanel(key,keep=false){
 const previous=page,offset=keep?$('.content')?.scrollTop||0:0;
 if(key==='choose'||key==='affinity'){if(previous!==key)choice=p.element??2}
 if(!keep)message='';
 if(!freeze)sfx('open');
 held.clear();freeze=true;page=key;
 $('#hint').hidden=true;
 const [ic,title,body]=menuData(key);
 panel.innerHTML=`<header>${icon(ic)}<h1 id="heading">${title}</h1>${key==='lost'?'':`<button class="tile xbtn" data-action="close" aria-label="Đóng">${icon('close')}</button>`}</header><div class="content">${body}</div>`;
 overlay.hidden=false;$('#hud').inert=true;
 for(const face of panel.querySelectorAll('[data-face]'))avatar(face,Number(face.dataset.face));
 for(const el of panel.querySelectorAll('[data-map]')){
  const id=Number(el.dataset.map),img=landscape[Math.ceil(id/2)];
  const render=()=>el.getContext('2d').drawImage(img,0,(id&&id%2===0?665:0)+(id?197:274),img.width,id?195:278,0,0,540,86);
  if(img.naturalWidth)render();else img.addEventListener('load',render,{once:true})
 }
 $('.content').scrollTop=offset;
 if(key==='rename')$('#nickname').focus();
 else{panel.tabIndex=-1;panel.focus({preventScroll:true})}
}
function closePanel(){
 if(!freeze)return;
 sfx('close');freeze=false;page='';overlay.hidden=true;$('#hud').inert=false;
 held.clear();updateHUD();canvas.focus({preventScroll:true})
}
function refresh(){
 save();buildControls();updateHUD();
 if(freeze)showPanel(page,true)
}
function toggleAudio(){
 p.audio=audioGame.toggle();save();
 $('#sound').title=p.audio?'Tắt âm thanh':'Bật âm thanh';$('#sound img').src=pixelIcon(p.audio?'sound':'mute');
 if(freeze)showPanel(page,true);
 if(p.audio)sfx('open')
}
async function toggleFull(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()
 }catch{if(freeze)closePanel();notice('Trình duyệt này không hỗ trợ toàn màn hình')}
}
document.addEventListener('fullscreenchange',()=>{
 const on=!!document.fullscreenElement;
 $('#full img').src=pixelIcon(on?'exitfull':'fullscreen');$('#full').title=on?'Thoát toàn màn hình':'Toàn màn hình';
 if(page==='settings')showPanel(page,true)
});
function jump(){
 if(freeze||hero.jumps>=2)return;
 hero.jumps++;hero.vy=790;active=true;
 sfx('jump');burst(hero.x,hero.y+6,hero.jumps===1?'#ffe2a4':'#8adfff',8)
}
function gate(){
 if(!p.stage){notice('Gặp thầy Ren trước khi ra khỏi làng');speak();return}
 if(!p.zone&&p.stage===1&&!ready()){notice('Hãy hoàn thành buổi tập trước khi ra làng');showPanel('quest');return}
 if(!p.zone)moveZone(1);else showPanel('map')
}
function buy(i){
 const it=items[i],currency=it.gem?'gems':'gold';
 if(p.owned.includes(i))return;
 if(p[currency]<it.price){message='Em chưa đủ '+(it.gem?'ngọc':'vàng')+'. Làm thêm nhiệm vụ để nhận thưởng nhé.';showPanel(shopTab,true);return}
 p[currency]-=it.price;
 if(i===5)p.gold+=500;
 else if(i===4)p.potions++;
 else{
  const hp=hpMax(),mp=mpMax();
  p.owned.push(i);p.worn.push(i);p.hp+=hpMax()-hp;p.mp+=mpMax()-mp;
 }
 sfx('coin');message=i===5?'Đã đổi 5 ngọc lấy 500 vàng.':i===4?'Em đã có '+p.potions+' bình hồi phục trong túi.':'Đã trang bị '+it.title+'.';
 refresh()
}
function handle(cmd){
 audioGame.unlock();
 const [key,n]=cmd.split('-'),id=Number(n);
 switch(key){
 case 'close':if(page!=='lost')closePanel();return;
 case 'talk':if(within(SIGN,109)||p.zone)gate();else speak();return;
 case 'route':return questRoute();
 case 'accept':case 'attune':{
  const first=key==='accept';
  p.element=choice;p.levels[choice]=Math.max(1,p.levels[choice]);
  if(!p.slots.includes(choice))p.slots[2]=choice;
  if(first)p.point++;
  selected=choice;closePanel();buildControls();sfx('accept');updateHUD();
  if(first){advance();nextMission()}else notice('Đã đổi thuộc tính sở trường');
  save();return
 }
 case 'claim':lastAttack=0;nextMission();return;
 case 'start':return startSide(currentExtra);
 case 'select':choice=id;sfx('accept');return showPanel(page,true);
 case 'zone':
  closePanel();if(id!==p.zone)moveZone(id);return;
 case 'sound':toggleAudio();return;
 case 'fx':p.fx=!p.fx;return refresh();
 case 'full':return toggleFull();
 case 'chapter':
  if(id===p.stage)return showPanel('quest');
  currentExtra=id;return showPanel('recap');
 case 'extra':currentExtra=id;return showPanel('extra');
 case 'auto':if(!p.zone||ready()||drops.length)return;
  setAuto(!auto);notice(auto?'Đã bật tự đánh':'Đã tắt tự đánh');return;
 case 'skill':currentSkill=id;return showPanel('skill');
 case 'levelup':
  if(p.point>0){p.point--;p.levels[currentSkill]++;sfx('level');refresh()}return;
 case 'equip':{
  const old=p.slots.indexOf(currentSkill);
  if(old!==-1)p.slots[old]=p.slots[id];
  p.slots[id]=currentSkill;selected=currentSkill;sfx('accept');refresh();return
 }
 case 'friend':p.friend=!p.friend;return refresh();
 case 'pet':p.pet=!p.pet;return refresh();
 case 'name':
  p.name=$('#nickname').value.trim().replace(/\s+/g,' ').slice(0,12)||p.name;save();updateHUD();return showPanel('player');
 case 'buy':return buy(id);
 case 'wear':
  p.worn=has(id)?p.worn.filter(i=>i!==id):[...p.worn,id];
  p.hp=Math.min(p.hp,hpMax());p.mp=Math.min(p.mp,mpMax());sfx('accept');return refresh();
 case 'drink':closePanel();return useTech(5);
 case 'home':case 'abandon':
  side=null;limit=score=0;closePanel();moveZone(0);return;
 case 'revive':revive();return;
 case 'erase':
  p=newSave();audioGame.setEnabled(false);$('#sound img').src=pixelIcon('mute');$('#sound').title='Bật âm thanh';
  side=null;limit=score=0;selected=0;cd.fill(0);closePanel();buildControls();moveZone(0);return;
 default:return showPanel(key)
 }
}
const pointers=new Map();
function press(input){
 if(input==='jump')jump();
 else if(!freeze){
  if(input==='left'||input==='right'){resetTarget();auto=false;active=true}
  held.add(input);if(input==='strike')useTech(0)
 }
}
function cast(i){
 if(i===0)return press('strike');
 useTech(p.slots[i])
}
function release(e){
 const entry=pointers.get(e.pointerId);if(!entry)return;
 const [btn,key]=entry;
 pointers.delete(e.pointerId);held.delete(key);btn.classList.remove('pressed')
}
document.addEventListener('pointerdown',e=>{
 audioGame.unlock();
 const b=e.target.closest('button');
 if(freeze||!b||e.button!==0)return;
 if('hold' in b.dataset||'cast' in b.dataset){
  e.preventDefault();b.setPointerCapture(e.pointerId);
  const key=b.dataset.hold||(b.dataset.cast==='0'?'strike':'');
  pointers.set(e.pointerId,[b,key]);b.classList.add('pressed');
  if(key)press(key);else cast(+b.dataset.cast)
 }
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,release);
document.addEventListener('click',e=>{
 if(e.target===overlay&&page!=='lost'){closePanel();return}
 const b=e.target.closest('button');
 if(!b||b.disabled||freeze&&!panel.contains(b))return;
 if(b.dataset.action)handle(b.dataset.action);
 if(e.detail===0&&b.dataset.cast!=null){cast(+b.dataset.cast);held.delete('strike')}
});
$('#hotbar').addEventListener('pointerover',e=>{
 const b=e.target.closest('button');if(!b||e.pointerType==='touch')return;
 const id=p.slots[+b.dataset.cast],[,,title,cost]=techniques[id];
 writeText('#hint',title+'  •  '+(cost?cost+' chakra  •  ':'')+(+cdTime(id).toFixed(2))+' giây');
 $('#hint').hidden=false
});
$('#hotbar').addEventListener('pointerleave',()=>$('#hint').hidden=true);
canvas.addEventListener('pointerdown',e=>{
 if(freeze||e.button!==0)return;
 const {x,y}=coordinates(e);
 if(!p.zone&&Math.abs(x-TEACHER)<67&&y<242&&y>-20){speak();return}
 if(!p.zone&&Math.abs(x-SIGN)<91&&y<134&&y>-20){goTo(SIGN-26,'gate');return}
 const d=drops.find(d=>Math.abs(d.x-x)<70&&Math.abs(d.y-y)<76);
 if(d){goTo(d.x,'collect');return}
 const m=nearest(x);
 if(m&&Math.abs(x-m.x)<Math.max(62,m.h*.58)&&y<m.h+78&&y>-17){
  hero.focus=m;goTo(m.x,'strike');return
 }
 if(Math.abs(x-hero.x)<45&&y>0&&y<130){showPanel('player');return}
 if(y>-68){goTo(clamp(x,45,WIDTH-45),'walk');burst(x,0,'#fff4bc',4)}
});
canvas.addEventListener('pointermove',e=>{
 const {x,y}=coordinates(e),m=nearest(x);
 canvas.style.cursor=(!p.zone&&(Math.abs(x-TEACHER)<67&&y<240||Math.abs(x-SIGN)<90&&y<134))||
 m&&Math.abs(x-m.x)<65&&y<m.h+78||Math.abs(x-hero.x)<45&&y<130?'pointer':'default'
});
const keys={a:'left',arrowleft:'left',d:'right',arrowright:'right',w:'jump',arrowup:'jump',' ':'jump',j:'strike','1':'strike'};
const shortcuts={e:'talk',b:'bag',p:'shop',m:'map',n:'quest',c:'skills',t:'auto',escape:'settings'};
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key.toLowerCase();audioGame.unlock();
 if(freeze){
  if(key==='escape'&&page!=='lost'){e.preventDefault();closePanel()}
  if(key==='enter'&&page==='rename')handle('name');
  return
 }
 if(e.target.tagName==='BUTTON'&&(key==='enter'||key===' '&&e.target.matches(':focus-visible')))return;
 const i=skillKeys.indexOf(key.toUpperCase());
 if(keys[key]||shortcuts[key]||i>0||/^[2-6]$/.test(key))e.preventDefault();else return;
 if(e.repeat)return;
 if(keys[key])press(keys[key]);
 else if(shortcuts[key])handle(shortcuts[key]);
 else cast(i>0?i:Number(key)-1)
});
document.addEventListener('keyup',e=>held.delete(keys[e.key.toLowerCase()]));
function suspend(){
 held.clear();pointers.clear();document.querySelectorAll('.pressed').forEach(el=>el.classList.remove('pressed'));save()
}
window.addEventListener('blur',suspend);
window.addEventListener('pagehide',suspend);
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
function startup(){
 const clock=document.createElement('div');clock.id='clock';clock.hidden=true;$('#hud').appendChild(clock);
 for(const el of document.querySelectorAll('[data-icon]'))el.src=pixelIcon(el.dataset.icon);
 if(sheet.naturalWidth)avatar($('#portrait'));
 else sheet.addEventListener('load',()=>avatar($('#portrait')));
 if(p.audio){$('#sound img').src=pixelIcon('sound');$('#sound').title='Tắt âm thanh';audioGame.setEnabled(true)}
 const zone=p.zone>accessible()||p.hp<=0?0:p.zone;
 buildControls();moveZone(zone);if(ready())showPanel('reward');
 let last=performance.now(),nextHUD=0,nextSave=0;
 function step(t){
  const dt=Math.min(.04,(t-last)*.001);last=t;real=t*.001;
  if(!freeze){
   now+=dt;tick(dt);
   if(t>nextHUD){updateHUD();nextHUD=t+65}
   if(t>nextSave){save();nextSave=t+4000}
   paint()
  }
  requestAnimationFrame(step)
 }
 requestAnimationFrame(step)
}
startup()

