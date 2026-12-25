const {poly:P,oval:E,line:L,at,gem,ink:I,gold:G,light:Y,red:R,skin:S,w:W,blue:B,dark:D}=require('./ve.cjs')
const {hues,tint,hash,limb}=require('./than.cjs')
function beast(id,pose,tail=0){
 let n=hash(id),f=hues[n%12],test=r=>r.test(id)
 for(let [r,v] of [[/lua|do$|ho-rung|nham/,'#e35727'],[/tuyet|da$|gau-truc/,'#97b6d0'],[/den|dem/,'#493a77'],[/sen|nuoc|suong/,'#429bb9'],[/ran|tac-ke|cay/,'#4d9a60'],[/cat$|soc|bo-huc|khi/,'#b96a32'],[/coc|rua/,'#759638'],[/meo/,'#423773'],[/cho$/,'#dc8838'],[/dieu/,'#99604a']])if(test(r))f=v
 f=({"ran-tien":"#e8b545","ran-trang":"#adc9d5","ran-da":"#757a97","ran-tuong":"#b98651","ran-thuoc":"#993ec9","ran-tram-mat":"#9a294d","ret-gai":"#a32339","moc-nhan-he":"#c78949","da-song":"#747782","manh-ghep":"#865bea","moc-khong-lo":"#c68045"})[id]||f
 let a=tint(f,48),b=tint(f,-43),step=pose==='di-a'?1:pose==='di-b'?-1:0,hit=pose==='trung-don',arm=pose==='danh'||pose==='lao',guard=pose==='che-cho'||pose==='bao-don',dy=guard?4:hit?-4:pose==='nhay'?-10:arm?-2:step*2,dx=pose==="lao"?10:arm?6:hit?-5:0
 function eye(x,y){E(x,y,4,4,Y);E(x+1,y,2,3,I,null);E(x+1,y-2,1,1,W,null);L(I,2,x-4,y-4,x+4,y-2)}
 function spine(x,y,l){P(a,[x-4,y,x-l*.5,y-l,x+4,y]);L(Y,1,x-2,y-2,x-l*.5,y-l+3)}
 function ball(x,y,r){E(x,y,r,r,f);E(x-2,y-3,r*.7,r*.55,a,null);L(Y,1,x-r*.6,y-r*.5,x-2,y-r*.8)}
 function plumes(k){for(let i=0;i<k;i++)at(-10,-19,()=>{P(i%2?b:a,[0,0,-6,-13,-4,-28,0,-38,5,-24,6,-10]);P(W,[-4,-26,0,-38,4,-25,0,-29],null)},-1.76+i*1.98/Math.max(1,k-1)+step*.07)}
 at(dx,dy,()=>{
 if(tail)plumes(tail)
 if(id==="ret-gai")for(let k=-2;k<=2;k++)spine(k*7,-27,15-Math.abs(k)*3)
 if(id==="moc-nhan-he")for(let k=-2;k<=2;k++)gem(k*10,-59+Math.abs(k)*5,4,[G,B,R,Y,W][k+2])
 if(test(/ran|dia-|rong-/)){
 E(-2,-10,23,9,b);E(1,-15,17,7,a)
 for(let k of id==='ran-ba-dau'?[-1,0,1]:[0])at(k*16,k?8:0,()=>{
 let x=arm?19:6,y=guard?-26:arm?-23:-39
 limb(0,-13,-5,-24,f,10);limb(-5,-24,x,y,f,10);L(Y,2,3,-15,0,-23,x+2,y)
 E(x,y,12,8,f);E(x+4,y+4,9,3,W,null);eye(x+3,y-2);L(R,1.4,x+8,y+3,x+15,y+6,x+17,y+4)
 if(id==="ran-tien")for(let i=-1;i<2;i++)spine(x+i*5,y-6,9-Math.abs(i)*3)
 if(id==="ran-tram-mat")for(let i=-1;i<2;i++)gem(i*8,-12,2,R)
 if(n%2)spine(x-5,y-5,7)
 })
 }else if(test(/nhen|ret-|bo-cap|cua-|bo-canh|muc-|re-hut/)){
 for(let k of [-1,1])for(let j=0;j<4;j++){let t=step*(j%2?1:-1);L(I,5,k*4,-18,k*(11+4*j),-27+j*3,k*(13+j*5)+t*3,-3-dy);L(a,2,k*4,-18,k*(11+4*j),-27+j*3,k*(13+j*5)+t*3,-3-dy)}
 if(test(/bo-cap/)){for(let j=0;j<7;j++)ball(-19-7*Math.sin(j*.85),-19-4*j,4);spine(-14,-42,7)}
 E(0,-19,15,14,b);ball(0,-22,11);eye(-4,-18);eye(6,-18)
 for(let k of [-1,1])P(W,[k*3,-12,k*7,-6,k*9,-14])
 if(test(/cua|bo-cap/))for(let k of [-1,1])at(k*21,arm?-32:-22,()=>P(f,[-6,4,-7,-8,0,-3,6,-10,6,4,0,8]))
 }else if(test(/chim|dieu|giay-dem/)){
 P(b,[-2,-18,-31,-8,-27,-14,-34,-17,-7,-26])
 for(let k of [-7,5])L(G,3,k,-15,k,-4-dy,k+4,-3-dy)
 E(1,-21,13,16,f);E(7,-19,7,10,W,null)
 for(let j=0;j<4;j++)at(0,-25,()=>P(j%2?b:a,[0,0,-22,-3,-29,-12,-5,-9]),(arm?.7:step*.55)+j*.19)
 E(11,-34,12,10,f);P(G,[17,-36,27,-32,26,-26,21,-30,16,-30]);eye(13,-35)
 }else if(test(/sen|ngao/)){
 E(0,-7,24,6,a);limb(11,-10,arm?24:16,-23,f,12);ball(-6,-20,16);E(-5,-20,9,9,G);E(-4,-20,5,5,b);for(let k of [0,9]){L(I,3,13+k,-20,12+k,-34);eye(12+k,-34)}
 }else if(test(/mat-na|bong|suong|ma-|thac-|me-cung|tro-tan|cau-|que-|set-den|lua-coi|y-chi|axit|tay-|tuyet-dem|manh-|ky-uc|ken-|duoi-|trang-do/)){
 for(let j=0;j<5;j++){let x=-18+j*9;P(j%2?b:a,[x,-21,x-5,-33,x+step*4,-44-(n+j)%12,x+7,-22,x+5,-7,x-2,-12])}
 if(test(/cau|bong/))ball(0,-25,17)
 else P(test(/mat-na/)?W:f,[-17,-35,0,-41,17,-35,13,-17,1,-7,-13,-17])
 eye(-6,-26);eye(7,-26);gem(0,-36,4,R)
 for(let k of [-1,1])ball(k*(arm?28:21),guard?-27:-16+step*k*3,5)
 }else if(test(/moc-|tuong|gai-go|da-song|hoa-than|quy-|roi-|khong-lo|vuon|khi$/)){
 for(let k of [-1,1]){limb(k*6,-19,k*11+step*3,-6-dy,b,11);E(k*10+step*3,-4-dy,8,3,D)}
 E(0,-26,17,17,f);gem(0,-24,7)
 for(let k of [-1,1]){let x=k*(arm?25:19);limb(k*12,-34,x,arm?-31:-18+k*step*5,b,10);ball(x,arm?-31:-18+k*step*5,7);spine(k*14,-35,10)}
 if(test(/khi|vuon/)){for(let k of [-1,1])E(k*12,-44,6,6,S)}
 if(id==="ran-tien")for(let i=-1;i<2;i++)spine(x+i*5,y-6,9-Math.abs(i)*3)
 if(id==="ran-tram-mat")for(let i=-1;i<2;i++)gem(i*8,-12,2,R)
 E(0,-44,14,11,test(/khi|vuon/)?S:a);eye(-5,-44);eye(6,-44);if(n%2)spine(0,-53,8)
 }else{
 if(!tail&&!test(/rua|coc|te-giac/)){L(I,8,-13,-20,-28,-25,-31,-37-step*3);L(a,5,-13,-20,-28,-25,-31,-37-step*3)}
 for(let k of [-1,1])for(let j of [-1,1]){let x=k*11+j*(4+step*3)+(arm?k*5:0),y=-4-dy-(j*step*k>0?4:0);limb(k*10,-17,x,y,j===1?f:b,6);E(x+1,y,5,3,j===1?W:b)}
 E(-2,-20,20,13,f);E(-5,-24,14,7,a,null)
 if(test(/rua/)){E(-6,-25,17,13,'#276951');for(let j=-1;j<=1;j++)gem(j*8-6,-26,5,'#92c843')}
 if(test(/ho-rung|soi|tac-ke/))for(let j=0;j<4;j++)P(I,[-16+j*6,-29,-13+j*6,-21,-11+j*6,-31],null)
 at(14,guard?-21:arm?-25:-31,()=>{
 if(!test(/rua|coc|tac-ke|ca-sau/))for(let k of [-1,1]){
 if(test(/gau/))ball(k*9,-10,5)
 else P(f,[k*12,-3,k*11,test(/tho-/)?-27:-18,k*2,-10])
 }
 E(0,0,14,12,f);E(6,5,test(/ca-sau/)?15:9,5,W);E(12,2,3,2,I)
 if(arm)P(R,[4,5,15,6,8,10])
 eye(3,-3)
 if(test(/te-giac|bo-|ngựa/))spine(10,0,13)
 if(test(/coc/)){eye(-7,-8);E(-7,1,3,2,G,null)}
 })
 }
 if(guard)for(let i=0;i<3;i++)L(G,2,25+i*3,-15,29+i*3,-25,26+i*3,-35)
 if(hit){L(Y,2,-19,-42,-10,-33);L(W,2,-13,-44,-18,-33)}
 if(arm)L(Y,1,16,-14,30,-19,36,-28)
 if(tail)gem(-6,-18,4)
 })
}
module.exports=beast
