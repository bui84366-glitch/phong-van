materials[3]="../san-50/ao.webp"
const el=id=>document.getElementById(id)
const select=el('clan'), hair=el('hair'), version=el('version')
const tools={left:'Quay trái',mono:'Đơn sắc',blind:'Ẩn tên',anchors:'Điểm gắn',mark:'Dấu tộc'}
for(const [id,name] of Object.entries(tools)){
 const l=document.createElement('label')
 l.innerHTML='<input type="checkbox" id="'+id+'"><span>'+name+'</span>'
 el('tools').append(l)
}
clans.forEach(([v,g],i)=>select.add(new Option(String(i+1).padStart(2,'0')+' · '+v+' · '+g,i+1)))
select.value=2
let active=0
const cards=['Áo ngắn','Áo choàng','Giáp'].map((name,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<canvas width="320" height="340"></canvas>'+name
 b.onclick=()=>{active=i;render()}
 document.querySelector('section').append(b)
 return b
})
const images={}
const files=[...sheets.map(s=>s.file),...new Set(Object.values(variants).map(s=>s.file)),...materials,'../../../game/anh-mau/san-nam-nguoi-b18.png','../san-50/khoang-san.webp']
function info(id,j,mode){
 const r=(id-1)%6
 let s=sheets[Math.floor((id-1)/6)]
 let [top,foot]=s.y.slice(r*2,r*2+2)
 if(mode===0&&variants[id]){
  s=variants[id];[top,foot]=s.y
 }else if(mode===2){
  const v=Math.max(0,Math.floor((id-1)/3)-1)
  s={file:materials[3],x:[59,330,703,984],neck:[193,536,853]}
  top=[63,349,640,929,1225][v];foot=[317,606,896,1190,1494][v]
 }
 const k=166/(foot-top),cx=s.neck[j]
 const point=(x,y)=>[160+(x-cx)*k,302+(y-foot)*k]
 const start=s.start??top-6
 const crop=[s.x[j],start,s.x[j+1]-s.x[j],foot-start+6]
 return {id,outfit:j+1,file:s.file,crop,k,origin:point(crop[0],crop[1]),neck:[160,136],foot:[160,302],prop:s.prop?point(...s.prop[j]):null,role:s.role}
}
function paint(c,id,j,t,mode,markers=false){
 c.clearRect(0,0,320,340)
 const a=info(id,j,mode)
 const [sx,sy,w,h]=a.crop
 c.save()
 if(el('left').checked){c.translate(320,0);c.scale(-1,1)}

 const body=(x,y,width,height)=>c.drawImage(images[a.file],x,y,width,height,a.origin[0]+(x-sx)*a.k,a.origin[1]+(y-sy)*a.k,width*a.k,height*a.k)
 if(a.file==='ba-toc.png'&&id===16&&j<2){
  body(sx,sy,w,1120-sy)
  const x=j===0?sx:427
  body(x,1120,(j===0?427:sx+w)-x,sy+h-1120)
 }else body(sx,sy,w,h)
 if(t===-1){c.restore();return a}
 const [x,y,size]=heads[t]
 c.drawImage(images[materials[0]],t*256,0,256,256,x+32,y,size,size)
 if(el('mark').checked){
  const pos={'Tóc':[[111,58],[131,67],[126,66]][t],'Vai':[119,170],'Đai':[169,211],'Má':[162,132],'Trán':[174,96],'Lưng':[96,173],'Cổ':[160,159],'Mắt':[148,111]}[clans[id-1][2]]
  const d=['Má','Mắt'].includes(clans[id-1][2])?14:26
  c.drawImage(images[materials[2]],(id-1)%6*64,Math.floor((id-1)/6)*64,64,64,pos[0]-d/2,pos[1]-d/2,d,d)
 }
 if(markers){
  for(const [pt,color] of [[a.neck,'#37ffd8'],[a.foot,'#ffd15b'],[a.prop,'#ff6048']]){
   if(pt){c.fillStyle=color;c.beginPath();c.arc(...pt,5,0,2*Math.PI);c.fill()}
  }
 }
 c.restore()
 return a
}
function render(){
 const id=+select.value,t=hair.selectedIndex,m=version.selectedIndex
 document.body.classList.toggle('mono',el('mono').checked)
 document.body.classList.toggle('blind',el('blind').checked)
 cards.forEach((b,j)=>{
  b.setAttribute('aria-pressed',j===active)
  paint(b.querySelector('canvas').getContext('2d'),id,j,t,m,el('anchors').checked)
 })
 const c=el('scene').getContext('2d')
 c.drawImage(images[files.at(-2)],326,378,860,300,0,0,860,300)
 c.drawImage(images[files.at(-1)],0,97)
 const tmp=document.createElement('canvas')
 tmp.width=320;tmp.height=340
 const group=[2,8,16].includes(id)?[2,8,16]:[0,1,2].map(i=>1+3*Math.floor((id-1)/3)+i)
 el('legend').textContent=group.map(n=>clans[n-1][1]).join(' · ')
 group.forEach((n,i)=>{
  paint(tmp.getContext('2d'),n,active,t,m)
  c.drawImage(tmp,68+i*278,132,152,161.5)
 })
 el('state').textContent=el('blind').checked?'So dáng':clans[id-1][1]+' · '+(m===0&&!variants[id]?'Chưa có bản theo vai, đang xem phác':version.value)+' · '+hair.value
}
function download(data,ext){
 const a=document.createElement('a')
 a.download='NV05-'+select.value+'-'+(active+1)+'-'+(hair.selectedIndex+1)+'-v'+version.selectedIndex+(el('left').checked?'-L':'-R')+(el('mark').checked?'-dau':'')+'.'+ext
 a.href=data;a.click()
}
Promise.all(files.map(async f=>{
 const i=images[f]=new Image();i.src=window.embedded?.[f]||f;await i.decode()
})).then(()=>{
 document.onchange=render
 el('save').onclick=()=>{
  const b=document.createElement('canvas');b.width=320;b.height=340
  paint(b.getContext('2d'),+select.value,active,hair.selectedIndex,version.selectedIndex)
  download(b.toDataURL(),'png')
 }
 el('data').onclick=()=>{
  const a=info(+select.value,active,version.selectedIndex)
  if(el('left').checked&&a.prop)a.prop[0]=320-a.prop[0]
  Object.assign(a,{size:[320,340],hair:hair.selectedIndex+1,flip:el('left').checked,mark:el('mark').checked})
  download('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(a,null,2)),'json')
 }
 render()
}).catch(err=>{console.error(err);el('state').textContent='Thiếu ảnh. Giải nén đủ thư mục trước khi mở.'})
