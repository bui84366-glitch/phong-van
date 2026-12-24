// Node.js 22+ và pngjs 7.0.0. Chỉ cắt phần alpha bằng 0, không xoay hay đổi tỉ lệ.
const {PNG}=require('pngjs'),fs=require('node:fs'),path=require('node:path')
const {strict:assert}=require('node:assert')
const read=f=>PNG.sync.read(fs.readFileSync(f))
const save=(f,body)=>fs.writeFileSync(f,JSON.stringify(body,null,2)+'\n')
function trim(tile) {
  let {data,width:w,height:h}=tile, x=w,y=h,r=-1,b=-1
  for(let j=0;j<h;j++)for(let i=0;i<w;i++) if(data[4*(j*w+i)+3]){
    x=Math.min(x,i);y=Math.min(y,j);r=Math.max(r,i);b=Math.max(b,j)
  }
  assert(r>=x&&b>=y)
  return {x,y,w:r-x+1,h:b-y+1}
}
// Ước lượng nhiều chiều rộng, giữ nguyên tên và vị trí vẽ khi tổ chức lại bộ ảnh.
function layout(input,margin){
  let best
  const order=input.toSorted((a,b)=>b.rect.h-a.rect.h||b.rect.w-a.rect.w)
  for(let width=256;width<=2048;width+=32){
    let x=0,y=0,row=0,max=0,places=new Map()
    for(let {key,rect} of order) {
      let w=rect.w+margin*2,h=rect.h+margin*2
      if(w>width){y=4096;break}
      if(x+w>width){y+=row;x=0;row=0}
      places.set(key,{x:x+margin,y:y+margin,w:rect.w,h:rect.h})
      row=Math.max(row,h);x+=w;max=Math.max(max,x)
    }
    let h=Math.ceil((y+row)/4)*4,w=Math.ceil(max/4)*4
    let score=w*h*(1+.016*Math.abs(Math.log(w/h)))
    if(h<=2048&&(!best||best.score>score))best={w,h,score,places}
  }
  assert(best,'Vượt giới hạn 2048 px')
  return best
}
function pack(dest,input,option={}){
  const margin=4
  assert(new Set(input.map(a=>a.key)).size===input.length)
  for(let t of input){t.rect=trim(t.tile)}
  const {w,h,places}=layout(input,margin)
  const atlas=new PNG({width:w,height:h,fill:true}),frames={}
  for(let {key,tile,anchor,rect} of input) {
    const box=places.get(key),size={w:tile.width,h:tile.height}
    // Sao chép cả hai pixel biên cho bộ lọc tuyến tính. Hai pixel ngoài cùng để trống.
    for(let i=-2;i<rect.w+2;i++) for(let j=-2;j<rect.h+2;j++){
      let x=rect.x+Math.max(0,Math.min(rect.w-1,i)),y=rect.y+Math.max(0,Math.min(rect.h-1,j))
      const src=(x+y*size.w)*4,to=4*(box.x+i+(box.y+j)*w)
      atlas.data.writeUInt32LE(tile.data.readUInt32LE(src),to)
    }
    let [x,y]=anchor||[size.w/2,size.h/2]
    frames[key]={frame:box,rotated:false,trimmed:rect.w!==size.w||rect.h!==size.h,
      spriteSourceSize:rect,sourceSize:size,pivot:{x:x/size.w,y:y/size.h},anchorPx:[x,y]}
  }
  const meta={image:path.basename(dest)+'.png',format:'RGBA8888',size:{w,h},scale:'1',padding:4,extrude:2}
  fs.mkdirSync(path.dirname(dest),{recursive:true})
  fs.writeFileSync(dest+'.png',PNG.sync.write(atlas))
  save(dest+'.json',{frames,...option,meta})
  console.log(meta.image,w,h,input.length)
}
module.exports={pack,read,trim,save}
if(require.main===module){
  process.chdir(path.join(__dirname,'..'))
  const actors=require('../../hinh/manifest.json').sprites,clips=require('../../hieu-ung/manifest.json').clips
  pack('core/actors',Object.entries(actors).map(([key,a])=>({key,tile:read('../hinh/'+a.file),anchor:a.anchor})))
  const fx=[],animations={},timing={}
  for(let [id,s] of Object.entries(clips)) {
    animations[id]=[]
    for(let n=0;n<12;n++){
      let key=id+'/'+String(n).padStart(2,'0')
      animations[id].push(key)
      fx.push({key,tile:read('../hieu-ung/frames/'+key+'.png'),anchor:s.anchor})
    }
    timing[id]={label:s.label,durationMs:s.durationMs,loop:s.loop}
  }
  pack('core/effects',fx,{animations,timing})
}
