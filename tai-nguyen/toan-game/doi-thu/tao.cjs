const {start,save,at,line,gem,poly,ctx}=require('../ve.cjs'),{person,hash}=require('../than.cjs'),beast=require('../thu.cjs'),{QUAI,BOSS}=require('../../../game/luat/quai.js'),fs=require('fs')
let data={}
for(let [type,set,poses] of [['quai',QUAI,['dung','di-a','danh','trung-don']],['trum',BOSS,['dung','di-a','di-b','bao-don','danh','lao','nhay','trung-don']]]){
 for(let chapter of new Set(Object.values(set).map(v=>v.chang))){
 if(chapter==='HV')continue
 let ids=Object.keys(set).filter(id=>set[id].chang===chapter),file=type+'-'+chapter
 start(poses.length*112,ids.length*112)
 ids.forEach((id,j)=>poses.forEach((pose,i)=>at(i*112+56,j*112+100,()=>{
 let n=hash(id),k=set[id].loai
 if(type==='trum'&&id!=='quai-khong-lo'||['nguoi','ban-sao','hoi-sinh'].includes(k)){
 person(id,pose,false,type==='trum')
 }else {
 beast(id,pose)
 // Dấu hệ trên thân các quái có cùng hình dáng.
 if(id.startsWith('mat-na')||k==='bong')gem(0,-19,3,'hsl('+n%360+',90%,60%)')
 }
 },0,.83)))
 save('doi-thu/'+file)
 data[file]={ids,poses}
 }}
fs.writeFileSync('doi-thu/muc.json',JSON.stringify(data,null,1))
