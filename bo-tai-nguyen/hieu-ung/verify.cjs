const fs=require('fs'),{PNG}=require('pngjs'),assert=require('assert'),manifest=require('./manifest.json')
let total=0
for(let [key,c] of Object.entries(manifest.clips)){
 let im=PNG.sync.read(fs.readFileSync(c.src)),seen=new Set()
 assert(im.width===512&&im.height===384&&c.durationMs>0)
 for(let i=0;i<12;i++){
  let tile=PNG.sync.read(fs.readFileSync('frames/'+key+'/'+String(i).padStart(2,'0')+'.png'))
  assert(tile.width===128&&tile.height===128)
  let solid=0,max=0
  for(let y=0;y<128;y++){
    let offset=((Math.floor(i/4)*128+y)*512+i%4*128)*4
    assert(im.data.subarray(offset,offset+512).equals(tile.data.subarray(y*512,y*512+512)),key)
    for(let x=0;x<128;x++){let a=tile.data[(y*128+x)*4+3];if(a>64)solid++;if((!x||!y||x===127||y===127)&&a)max=Math.max(max,a)}
  }
  assert(max===0,key+' edge '+i)
  assert(solid>5&&solid<15000,key);seen.add(require('crypto').createHash('sha256').update(tile.data).digest('hex'));total++
 }
 assert(seen.size===12,key)
}
console.log(total+' frames')
