'use strict'
const fs=require('node:fs'),sharp=require('sharp'),{PNG}=require('pngjs'),{pack,read,trim,save}=require('./pack.cjs')
const assert=require('node:assert/strict')
process.chdir(require('node:path').resolve(__dirname,'..'))
const names='coin gem bag scroll stats shop map pin sword star fire bolt dash potion vest boots headband wind water earth clone wood sound mute fullscreen exitfull settings close up right auto chat'.split(' ')
const labels='Đồng vàng|Ngọc|Túi đồ|Nhiệm vụ|Kỹ năng|Cửa hàng|Bản đồ|Vị trí|Liên hoàn trảm|Song phi tiêu|Hỏa cầu|Lôi trận|Ảnh bộ|Hồi phục|Áo giáp|Giày|Băng trán|Phong đao|Thủy triều|Thổ giáp|Phân thân|Thế thân|Âm thanh|Tắt âm|Toàn màn hình|Thu nhỏ|Cài đặt|Đóng|Nhảy|Sang phải|Tự động|Trò chuyện|Chân dung|Kunai|Cơm nắm|Bí thuật|Cổng|Thưởng'.split('|')
const all=[...names,'portrait','kunai','onigiri','secret','gate','reward']
const items='gem stats shop pin bolt boots headband wood wind water earth reward'.split(' ')
const actions='ready inhale hurt guard drive stride pass reach crouch ascend descend land windup punch kick evade'.split(' ')
// Tâm hông và mốc bàn chân trong từng tư thế, theo hệ tọa độ bảng nguồn.
const cx=[182,503,821,1110,177,490,796,1114,161,483,796,1102,168,466,771,1097]
const animations={
  idle:['ready','inhale','ready'],run:['drive','stride','pass','reach'],
  jump:['crouch','ascend','descend','land','ready'],defend:['ready','guard','hurt','guard','ready'],
  combo:['ready','windup','punch','windup','kick','ready'],dodge:['ready','crouch','evade','land','ready']
}
const timing={
  idle:[920,170,980],run:[90,95,95,100],jump:[120,260,260,140,320],
  defend:[390,450,135,190,370],combo:[260,150,110,90,165,450],dodge:[260,85,240,160,300]
}
function crop(sheet,ix){
  let x1=Math.round(ix%4*sheet.width/4),x2=Math.round((ix%4+1)*sheet.width/4)
  const row=ix>>2,y=sheet.width===1254?[0,314,619,943,1254]:[0,355,717,1086]
  let top=y[row],bottom=y[row+1]
  let x0=x2,y0=bottom,r=x1,b=top,foot=0
  for(let v=top;v<bottom;v++)for(let u=x1;u<x2;u++){
    const a=sheet.data[(v*sheet.width+u)*4+3]
    if(a>=5){x0=Math.min(x0,u);r=Math.max(r,u);y0=Math.min(y0,v);b=Math.max(b,v)}
    if(a>=128)foot=v+1
  }
  const w=r-x0+1,h=b-y0+1
  assert(w>100&&h>100&&x0>x1&&y0>top&&r<x2-1&&b<bottom-1,'Kiểm tra mép ô '+ix)
  return {x:x0,y:y0,w,h,foot}
}
function exportTile(base,key,tile){
  fs.mkdirSync(base,{recursive:true})
  fs.writeFileSync(base+'/'+key+'.png',PNG.sync.write(tile))
}
async function main(){
  const trainee=read('src/art/trainee.png'),inventory=read('src/art/items.png'),sources={}
  const art=actions.map((key,i)=>{
    let r=crop(trainee,i),x=192+r.x-cx[i],y=304+r.y-r.foot
    assert(x>1&&y>1&&x+r.w<383&&y+r.h<319,key)
    let tile=new PNG({width:384,height:320,fill:true})
    PNG.bitblt(trainee,tile,r.x,r.y,r.w,r.h,x,y)
    sources[key]={...r,hipX:cx[i]}
    exportTile('loose/trainee',key,tile)
    return {key,tile,anchor:[192,304]}
  })
  pack('core/trainee',art,{animations,timingMs:timing})
  const icons256=[],icons32=[]
  for(let key of all){
    let id=items.indexOf(key),raw
    if(id>=0){
      const r=crop(inventory,id)
      const tile=new PNG({width:352,height:352,fill:true})
      PNG.bitblt(inventory,tile,r.x,r.y,r.w,r.h,Math.round((352-r.w)/2),Math.round((352-r.h)/2))
      raw=PNG.sync.write(tile);sources[key]=r
    }else if(fs.existsSync('src/controls/'+key+'.svg')){
      raw=fs.readFileSync('src/controls/'+key+'.svg')
    }else raw=fs.readFileSync('../hinh/icons/'+key+'.png')
    for(let n of [256,32]){
      const r0=trim(PNG.sync.read(await sharp(raw).ensureAlpha().png().toBuffer()))
      const side=n===32?28:232
      const data=await sharp(raw).ensureAlpha().extract({left:r0.x,top:r0.y,width:r0.w,height:r0.h}).resize(side,side,{fit:'contain',background:'#00000000'}).extend({top:(n-side)/2,bottom:(n-side)/2,right:(n-side)/2,left:(n-side)/2,background:'#00000000'}).png().toBuffer()
      const tile=PNG.sync.read(data)
      const r=trim(tile)
      assert(r.x>0&&r.y>0&&r.x+r.w<n&&r.y+r.h<n,key+' chạm mép ở '+n)
      exportTile('loose/icons'+n,key,tile)
      ;(n===256?icons256:icons32).push({key,tile})
    }
  }
  const dictionary=Object.fromEntries(all.map((k,i)=>[k,labels[i]]))
  pack('core/icons',icons256,{labels:dictionary})
  pack('core/icons32',icons32,{labels:dictionary})
  save('src/regions.json',sources)
  const skills='sword star fire bolt dash potion wind water earth clone wood'.split(' ')
  const fx='slash star fire bolt dash heal wind water earth shadow substitute'.split(' ')
  const abilities=skills.map((icon,id)=>({id,icon,label:dictionary[icon],fx:fx[id],sound:id<6?fx[id]+'.wav':null}))
  save('core/catalog.json',{names,extra:all.slice(names.length),labels:dictionary,abilities,academy:{illusion:'clone',attackCopy:'shadow',weapon:'kunai'},floorY:570,screen:[1366,768]})
}
main().catch(e=>{console.error(e);process.exitCode=1})
