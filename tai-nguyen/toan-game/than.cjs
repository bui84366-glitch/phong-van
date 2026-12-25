const {start,save,poly:P,oval:E,line:L,at,gem,ink:I,gold:G,light:Y,red:R,skin:S,w:W,blue:B,dark:D,ctx}=require('./ve.cjs')
const hues=['#773c68','#244e83','#446142','#942d3b','#b36a2d','#42788a','#712f94','#366b78','#975141','#40436b','#83465c','#376359']
const tint=(f,k)=>'#'+f.slice(1).match(/../g).map(x=>Math.min(255,Math.max(0,parseInt(x,16)+k)).toString(16).padStart(2,'0')).join('')
function hash(id){let n=3;for(let ch of id)n=(31*n+ch.charCodeAt(0))%1000003;return n}
function limb(x,y,u,v,f,r){L(I,r+2,x,y,u,v);L(f,r,x,y,u,v);L(tint(f,36),r*.32,x-1,y-1,u-1,v-1)}
function blade(x,y,z,f,n){at(x,y,()=>{
 L(I,4,0,4,0,-22);L(G,1,0,4,0,-20)
 if(n===0){P('#bedced',[-2,-5,-2,-27,1,-34,2,-5]);L(W,1,1,-7,1,-26);L(I,4,-5,-5,5,-5);L(G,2,-5,-5,5,-5)}
 if(n===1){P(f,[-1,-19,-10,-25,-6,-12,0,-16,8,-12,10,-25]);gem(0,-19,4)}
 if(n===2){E(0,-23,6,7,f);gem(0,-23,4);L(G,1,-3,-18,3,-18)}
 if(n===3){P('#c6ddfd',[0,-34,-5,-22,0,-19,5,-22]);P(f,[0,-20,-7,-17,-10,-10,-4,-13,2,-16])}
},z)}
function person(id,pose,npc=false,boss=false){
 let n=hash(id),f=hues[n%12],a=tint(f,50),b=tint(f,-32),h=['#372442','#572e35','#273758','#ded8ba','#4c244b','#163748','#995536','#343249'][n%8],s=n%5?S:'#cb825b'
 f=tint(f,(n>>5)%31-15);a=tint(f,50);b=tint(f,-32)
 const hit=pose==='trung-don',strike=pose==='danh',dash=pose==='lao',jump=pose==='nhay',prep=pose==='bao-don',step=pose==='di-a'?1:pose==='di-b'?-1:0,lean=hit?-7:dash?8:step?3:prep?-2:0
 let y=jump?-7:prep?4:dash?6:step?2:0,x=lean
 const scarf=[R,G,'#50c5bc','#ca5280','#74a7ea'][n%5]
 const girl=(npc&&/^(Cô|Bà|Chị)/.test(require('../../game/luat/nguoi.js').NGUOI[id].ten))||/chi$|mai|tuyet|ngan|hoa|yen|lien|ngoc|co-giay|chan-set|huong|ha$/.test(id)
 if(boss){P(b,[x,-41+y,x-16,-39+y,-21,-21,-29,-8,-17,-12,-17,-5,6,-12,11,-31]);L(a,2,-23,-12,-16,-18,-12,-31)}
 for(let k of [-1,1]){
 let fx=k*(step?14:dash?16:9),fy=jump?(k>0?-15:-6):step*k<0?-7:-3,tx=k*8+step*4
 limb(k*4,-18+y,tx,-12+y/2,b,10);limb(tx,-12+y/2,fx,fy-1,D,7)
 E(fx+1,fy,5.5,2.5,I);L(G,1,fx-3,fy-1,fx+4,fy-1);L(a,2,fx-3,fy-5,fx+2,fy-5)
 }
 at(x,y,()=>{
 if(!npc||n%3===0){P(scarf,[-5,-41,-16,-41,-26,-37-step*3,-31,-39,-27,-33,-21,-32,-28,-28,-16,-31,-7,-36]);L(tint(scarf,45),1,-22,-36,-13,-38)}
 P(f,[-7,-41,7,-41,11,-27,14,npc?-7:-17,0,-21,-12,npc?-7:-14,-9,-29])
 P(b,[-7,-37,-1,-31,3,-24,-11,npc?-9:-16],null);L(a,2,-6,-36,1,-31,7,-38);L(G,1,7,-37,1,-30,3,-21)
 L(I,6,-8,-25,8,-25);L(scarf,3,-8,-25,8,-25);gem(1,-25,3)
 if(npc){L(G,1,-11,-10,0,-18,12,-10);gem(-6,-17,2)}
 for(let k of [1,-1]){
 let u=k===1?(strike?25:prep?6:hit?16:dash?19:step?10-step*7:13):(hit?-17:dash?-22:step?-10+step*7:-10),v=k===1?(strike?-35:prep?-47:hit?-31:dash?-29:npc?-23:-32):npc?-21:prep?-30:-26
 if(npc&&pose==='chao'&&k>0){u=19;v=-48}
 let ex=(k*7+u)/2,ey=(v-36)/2+(strike?0:4)
 limb(k*7,-36,ex,ey,f,8);limb(ex,ey,u,v,D,6)
 E(k*9,-35,5,4,boss?G:a);L(G,1,k*9-3,-34,k*9+3,-34)
 if(k>0&&(boss||!npc&&n%3!==0||/ren-|thach-son|ve-binh/.test(id)))blade(u,v,strike?1.35:dash?1.17:prep?-.9:.32,f,/kiem|chan-|samurai/.test(id)?0:n%4)
 E(u,v,3.6,3.4,s);L('#ffe5a9',1,u-2,v-1,u+1,v-1)
 }
 E(0,-39,11,4,scarf);L(tint(scarf,60),1,-6,-38,5,-37)
 at(1,-52,()=>{
 const mask=/mat-na|linh-an|xac-|hon|ma-|muon-mat/.test(id)
 if(girl||n%4===0){P(h,[-9,-8,-18,-19,-25,-17,-30,-9,-25,-11,-26,0,-20,6,-21,-4,-16,-8,-12,-1]);L(tint(h,49),2,-23,-13,-18,-15,-14,-11);E(-13,-10,3,4,G)}
 E(-2,-3,16,15,h);E(1,0,14,13,mask?'#e5dac5':s);E(-11,4,3,4,s)
 for(let i of [-3,9]){
 E(i,3,3,4,W);E(i+1,3,1.9,3.8,mask?R:I,null);E(i+1,2,.7,.8,Y,null)
 L(I,1.7,i-3,0+(i>0?1:-1),i+2,0+(i>0?-1:1))
 }
 L('#803c3e',1,3,8,6,8)
 if(hit)L(I,2,0,2,-5,5)
 if(n%3===0&&!girl&&(!npc||require('../../game/luat/nguoi.js').NGUOI[id].nhom!=='ban'))P(h,[-12,3,-9,10,3,16,2,13,10,14,12,7,6,10,-3,9])
 P(h,[-13,5,-19,-4,-16,-11,-20,-10,-10,-18,-2,-17,n%2?6:-5,-21,10,-16,16,-9,17,-2,9,-6,7,-2,2,-6,-7,1,-5,-5,-11,2])
 L(tint(h,45),3,-13,-10,-6,-14,2,-13);L(tint(h,68),1,-8,-15,-3,-15)
 if(!boss&&n%4===1||/may|y-si|cho-|linh-cat/.test(id)){P(f,[-20,-8,-5,-21,7,-20,20,-9,7,-7,-12,-6]);L(G,1,-16,-8,14,-9);gem(1,-11,3)}
 if(boss&&n%7===0){P(G,[-15,-9,-17,-21,-9,-15,-4,-22,2,-15,11,-20,9,-12]);gem(-4,-14,4,scarf)}
 if(mask)gem(3,-5,3,R)
 if(npc){
 const {NGUOI}=require('../../game/luat/nguoi.js')
 const a=NGUOI[id],job=id.split('-')[0]
 if(a.nhom==='truong-lang'){P(f,[-19,-10,-7,-24,7,-24,20,-10,13,-7,-16,-7]);L(G,2,-17,-9,17,-9);gem(0,-16,5)}
 if(a.nhom==='thay'||a.nhom==='thay-cao'){L(G,2,-13,-8,-4,-13);gem(-11,-9,3,scarf)}
 if(job==='y'){L(W,6,-14,-10,13,-11);L(R,2,-3,-10,3,-10);L(R,2,0,-13,0,-7)}
 if(job==='mi'){for(let k=-1;k<2;k++)E(k*7,-19,7,6,W);P(W,[-12,-20,12,-20,11,-12,-11,-12]);L(R,1,-10,-14,10,-14)}
 if(job==='ren'){L(I,3,-15,-8,15,-8);for(let k of [-5,8])E(k,-8,5,4,B)}
 if(a.nhom==='dich'){P(b,[-10,6,12,5,8,13,1,15,-8,10]);gem(-6,7,2,R)}
 }
 if(boss){
 let z=Object.keys(require('../../game/luat/quai.js').BOSS).indexOf(id)
 let kind=z%9
 if(kind===1){P(D,[-19,-9,0,-24,23,-9,0,-7]);L(G,2,-17,-9,19,-9);L(R,2,-17,-9,-19,4)}
 if(kind===2){P(f,[-16,8,-20,-13,-12,-21,1,-24,14,-19,18,-7,9,-10,1,-14,-12,-6]);gem(0,-15,4)}
 if(kind===3){L(a,6,-16,0,-15,-12,13,-13,15,-7);gem(-10,-12,4);L(G,2,-12,-12,-25,-17)}
 if(kind===4){P(h,[-14,-5,-23,-19,-11,-15,-13,-25,1,-17,12,-23,10,-13,21,-17,14,-7]);L(a,1,-13,-12,-3,-15,11,-12)}
 if(kind===5){P(b,[-15,-9,-20,-21,-5,-16,14,-20,18,-13,11,-6]);for(let k of [-10,0,10])gem(k,-13,3)}
 if(kind===6){for(let k of [-1,1])P(W,[k*9,-10,k*17,-11,k*20,-23,k*14,-17]);gem(0,-10,3,R)}
 if(kind===8){E(-14,-13,8,8,h);L(G,2,-16,-18,-7,-8);P(f,[-12,-9,-25,-6,-29,6,-23,1,-20,7])}
 if(z%3===1)P(b,[-8,6,4,4,14,6,8,14,0,14]);if(z%3===2)L(G,2,-11,-3,12,3)
 }
 },hit?-.27:dash?.24:0)
 })
}
module.exports={person,hues,tint,hash,limb}
