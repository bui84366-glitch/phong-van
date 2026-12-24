const fs=require('fs'),{createCanvas,loadImage}=require('@napi-rs/canvas'),{spawn}=require('child_process'),{once}=require('events')
// Dựng lại bản giới thiệu từ hình, tiếng và nhạc đã có. Không sửa tệp nguồn.
const path=require('node:path'), root=path.resolve(__dirname,'..')+'/', lib=__dirname+'/'
const out=path.resolve(root,'../build/phong-nghe')+'/'
fs.mkdirSync(out,{recursive:true})
global.window=global;require(root+'hieu-ung/manifest.js');require(lib+'nghe.js')
const old=require('../../bo-tai-nguyen/hieu-ung/manifest.json')
const parts=[
 ['Sân nắng','san-nang','HỌC VIỆN',['phan-than','phi-tieu','the-than']],
 ['Vượt đèo','vuot-deo','LÊN ĐƯỜNG',['chay-nuoc','khien-cat','cau-xoay']],
 ['Trận bão','tran-bao','GIAO CHIẾN',['ngan-chim','cau-bo','xich-phong']],
 ['Sau mưa','sau-mua','HỒI PHỤC',['giai','truyen-chakra','ban-tay-lanh']]
]
const hues=['#ffcf83','#74e3ce','#a4c6ff','#a4e89d']
const fps=30,chunk=2.4,block=3*chunk,total=block*parts.length, w=1280,h=720, per=Math.round(fps*chunk)
const bg=createCanvas(w,h),b=bg.getContext('2d'),c=createCanvas(w,h),ctx=c.getContext('2d')
function rect(o,x,y,s,t,col,r=0){o.fillStyle=col;o.beginPath();o.roundRect(x,y,s,t,r);o.fill()}
function txt(str,x,y,sz,color='#f5f3e8',weight=600,align='left'){
 ctx.fillStyle=color;ctx.font=weight+' '+sz+'px "Noto Sans"';ctx.textAlign=align;ctx.fillText(str,x,y)
}
function line(o,x,y,u,v,col,d=1){o.strokeStyle=col;o.lineWidth=d;o.beginPath();o.moveTo(x,y);o.lineTo(u,v);o.stroke()}
let mix=[],inputs=[],chains=[]
function add(path,sec,gain,filter=''){
 const i=inputs.length; inputs.push(lib+path+'.wav')
 chains.push('['+i+':a]'+filter+'aformat=channel_layouts=stereo,volume='+gain+'dB,adelay='+Math.round(1000*sec)+':all=1[a'+i+']');mix.push('[a'+i+']')
}
async function render(){
const scenes=[]
for(const [j,[name,m,k,list]] of parts.entries()){
 const len=block+(j<3?.24:0)
 add('nhac/'+m,block*j,-4,'atrim=duration='+len+',afade=t=in:d=0.28,afade=t=out:st='+(len-(j<3?.65:1.1))+':d='+(j<3?.65:1.1)+',')
 for(const id of list){
  const data=THU_AM.data[id],phases=[],start=scenes.length*chunk
  const seq=data[3].filter(Boolean)
  if(id==='chay-nuoc')seq.push(...[seq[0],seq[0]])
  const infos=seq.map(([fx])=>fx.startsWith('cu/')?old.clips[fx.slice(3)]:PVFX.clips[fx])
  const duration=infos.reduce((z,y)=>z+Math.max(.38,y.durationMs/1000),0)
  let t=Math.min(.44,(chunk-duration)/2)
  for(let i=0;i<seq.length;i++){
    const [fx,s]=seq[i],info=infos[i],dir=fx.startsWith('cu/')?root+'../bo-tai-nguyen/hieu-ung/':root+'hieu-ung/'
    const img=await loadImage(dir+info.src)
    let dur=Math.max(.38,info.durationMs/1000)
    add('tieng/'+s,start+t,s==='nuoc-chan'?3:0)
    phases.push({t,dur,img,fx,s,label:THU_AM.label[s]})
    t+=dur
  }
  scenes.push({id,data,phases})
 }
}
chains.push(mix.join('')+'amix=inputs='+mix.length+':duration=longest:normalize=0,volume=6.5dB,atrim=end='+total+'[master]')
const a=spawn('ffmpeg',['-v','error','-y',...inputs.flatMap(p=>['-i',p]),'-filter_complex',chains.join(';'),'-map','[master]','-ar','48000','-c:a','pcm_s16le',out+'minh-hoa.wav'],{stdio:'inherit'})
if(await once(a,'close').then(x=>x[0])!==0) throw Error('mix')
const rgb=b.createRadialGradient(916,336,30,900,355,761)
rgb.addColorStop(0,'#26495b');rgb.addColorStop(.6,'#122536');rgb.addColorStop(1,'#0c1827')
b.fillStyle=rgb;b.fillRect(0,0,w,h)
for(let x=610;x<w;x+=36)line(b,x,116,x,594,'#7dacc412')
for(let y=116;y<595;y+=36)line(b,610,y,w,y,'#7dacc412')
line(b,64,102,1216,102,'#7592ae59');line(b,64,600,1216,600,'#7592ae59')
const enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-framerate','30','-i','pipe:0','-i',out+'minh-hoa.wav','-c:v','libx264','-threads','4','-preset','fast','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',out+'minh-hoa.mp4'],{stdio:['pipe','inherit','inherit']})
for(let frame=0;frame<scenes.length*per;frame++){
 const n=Math.floor(frame/per),j=Math.floor(n/3),sec=(frame%per)/fps
 const [name,m,k]=parts[j],{id,data,phases}=scenes[n],hue=hues[j]
 ctx.drawImage(bg,0,0)
 ctx.save();ctx.translate(87,58);ctx.rotate(Math.PI/4);rect(ctx,-16,-16,32,32,'#ffd486',5);rect(ctx,-10,-10,20,20,'#0a1926',2);rect(ctx,-5,-5,10,10,'#80eed8',1);ctx.restore()
 txt('P H O N G   V Â N',131,69,30,'#ffd486',800)
 txt('THỬ HÌNH VÀ TIẾNG',1215,69,23,'#c6d7dd',600,'right')
 txt('0'+(j+1)+'    /    '+k,66,195,25,hue,700)
 txt(data[0],62,285,55,'#fff5e2',800)
 txt(data[1]+'    ·    '+(data[2]==='HV'?'Học viện':data[2]),66,337,27,'#bacdd4',500)
 let playing=phases.findIndex(x=>sec>=x.t&&sec<x.t+x.dur)
 phases.forEach((p,i)=>{
  const y=410+i*55,active=playing===i,done=sec>=p.t+p.dur
  rect(ctx,68,y-22,33,33,active?hue:done?'#445968':'#273b4b',8)
  txt(''+(i+1),84,y+2,21,active?'#081624':'#e1ebef',700,'center');txt(p.label,120,y+4,27,active?'#fff6e5':done?'#cadae1':'#9fb6c7',active?700:500)
 })
 ctx.save();ctx.translate(922,350)
 for(let i=0;i<80;i++){
  ctx.rotate(Math.PI/40);line(ctx,0,210,0,i%5===0?224:216,i%5===0?hue+'75':'#a4d8e24a',i%5===0?2:1)
 }
 ctx.restore()
 let sel=playing<0?(id==='chay-nuoc'?1:phases.findIndex(a=>a.fx===THU_AM.data[id][3][1][0])):playing
 let p=phases[sel],u=Math.min(1,Math.max(0,(sec-p.t)/p.dur)),f=playing<0?6:Math.min(11,Math.floor(12*u))
 let dx=0
 if(id==='phi-tieu'||p.fx==='hoa-cau')dx=p.fx==='cu/star'?-120+u*226:100
 if(id==='chay-nuoc')dx=(sel-1)*101
 ctx.save();ctx.imageSmoothingEnabled=false
 ctx.globalAlpha=playing<0?.48:1
 ctx.drawImage(p.img,f%4*128,Math.floor(f/4)*128,128,128,922+dx-192,350-192,384,384)
 ctx.restore()
 txt('Nhạc nền',66,663,25,'#adc0cf',500)
 txt(name,205,663,26,hue,700)
 txt(String(n+1).padStart(2,'0')+' / 12',1216,663,24,'#d3dee5',600,'right')
 for(let i=0;i<12;i++){
  const x=481+51*i; rect(ctx,x,648,44,7,'#405466',3)
  if(i<=n)rect(ctx,x,648,44*(i<n?1:sec/chunk),7,hues[Math.floor(i/3)],3)
 }
 if(!enc.stdin.write(c.data()))await once(enc.stdin,'drain')
}
enc.stdin.end()
const [code]=await once(enc,'close')
if(code!==0)throw Error('FFmpeg · '+code)
console.log(out+'minh-hoa.mp4')
}
render().catch(e=>{console.error(e);process.exitCode=1})
