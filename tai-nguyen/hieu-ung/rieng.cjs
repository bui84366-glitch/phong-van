// Mỗi mã dùng một nét riêng. Bảng cũ được giữ nguyên cho cảnh đang tham chiếu.
module.exports=({clip,oval,poly,line,spark,around})=>{
 const map=require('./thuat.json')
 const {sin:S,cos:C,PI,abs,max,min}=Math,T=PI*2
 const K='#201c38',W='#fffce4',Y='#ffcd48',O='#fa7239',R='#dc3843',B='#2177b0',I='#71dbff',A='#39e7d2',V='#a959ef',L='#ecadff',G='#76da57',D='#723932',H='#d79751',N='#384377',P='#b9fff1'
 const many=(n,f)=>{for(let j=0;j<n;j++)f(j,j/n,j*T/n)}
 const both=f=>{f(-1);f(1)}
 function add(id,at,ms,draw,variants=null,anchor=[64,64]){
   const m=map[id]
   if(!m)throw Error(id)
   for(const [key,label] of Object.entries(variants||{'':''})){
     const code='r-'+id+(key?'-'+key:'')
     clip(code,m.ten+(label?' · '+label:''),'Thuật riêng',abs(ms),ms<0,at,m.rieng,(c,t,i)=>{
       if(ms<0)t=i/12
       const a=T*t,b=S(PI*t),q=1-t
       const dot=(x,y,r,col,h=r)=>oval(c,x,y,r,h,col,K,2)
       const mark=(x,y,r,col=Y)=>spark(c,x,y,r,col)
       const path=(col,w,...pts)=>{line(c,K,w+2,pts);line(c,col,w,pts)}
       const fill=(col,...pts)=>poly(c,col,pts,K,2)
       const turn=(x,y,z,f)=>around(c,x,y,z,f)
       const curve=(col,w,f,n=24)=>path(col,w,...Array.from({length:n+1},(_,k)=>f(k/n,k)))
       const ring=(x,y,r,h,col,w=2,z=0,len=T)=>curve(col,w,u=>[x+r*C(z+len*u),y+h*S(z+len*u)])
       const gem=(x,y,r,col,n=6,z=0)=>fill(col,...Array.from({length:n},(_,k)=>[x+r*C(z+k*T/n),y+r*S(z+k*T/n)]))
       const leaf=(x,y,z,r,col)=>turn(x,y,z,()=>{fill(col,[-r,0],[0,-r*.38],[r,0],[r*.25,r*.3]);line(c,W,1,[[-r*.6,0],[r*.45,0]])})
       const burst=(x,y,r,n,col,z=0)=>many(n,(j,u,v)=>dot(x+r*C(v+z),y+r*S(v+z),1+j%3,col))
       const cres=(x,y,r,z,len,w,col)=>turn(x,y,z,()=>{
         const edge=s=>Array.from({length:21},(_,j)=>{const v=j/20,h=r+s*w*S(PI*v);return [h*C(len*v),h*S(len*v)]})
         fill(col,...edge(0),...edge(-1).reverse())
         curve(W,1,u=>[(r-2)*C(len*u),(r-2)*S(len*u)])
       })
       const paw=(x,y,r,col,n=4)=>{dot(x,y,r,col,r*.8);many(n,j=>dot(x+(j-(n-1)/2)*r*.72,y-r*(1.2+.28*S(PI*j/(n-1))),r*.32,col,r*.5))}
       const head=(x,y,z,col)=>turn(x,y,z,()=>{
         fill(col,[-13,-14],[-2,-8],[8,-6],[16,0],[3,0],[12,7],[-5,6],[-13,12],[-9,0])
         dot(2,-4,2,W)
       })
       const body=(f)=>{f(64,30,10,10);f(64,57,13,18);both(h=>{f(64+18*h,56,5,15);f(64+8*h,88,6,18)})}
       draw({t,a,b,q,i,key,dot,mark,path,fill,turn,curve,ring,gem,leaf,burst,cres,paw,head,body})
     },anchor)
   }
 }
 const hand='Tâm bàn tay',mid='Tâm người dùng',target='Tâm mục tiêu',orb='Tâm vật bay',floor='Mặt đất',front='Phía trước, lật theo hướng ra đòn'
 add('don-chakra',hand,450,({path,mark,t,q,b})=>{
   both(h=>path(A,3,[64-48*q,64+h*13*q],[64-25*q,64+h*8*b],[64,64]))
   mark(64,64,5+10*b,W)
 })
 add('giai','Trán',480,({ring,curve,t,q,a})=>{
   ring(64,64,8+45*t,8+45*t,A,4-2*t)
   many(7,j=>curve(W,2,u=>{const v=(j+u*(.94-.54*t))*1.45,r=4+v*3+14*t;return [64+r*C(v+a),64+r*S(v+a)]}))
 })
 add('trieu-hoi','Dưới chân thú',790,({key,t,b,a,turn,ring,paw,dot,path,curve,gem})=>{
   many(9,(j,u,v)=>dot(64+(34+13*b)*C(v+a),66+23*S(v+a),6+3*S(v+a),j%2?W:I))
   turn(64,64,.28-.55*t,()=>{
     if(key==='cho'||key==='meo')paw(0,5,key==='cho'?10:7,key==='cho'?H:L)
     if(key==='ran')curve(G,5,u=>[10*S(T*u),32*u-16])
     if(key==='sen'){ring(0,0,8,16,P,4);path(A,2,[-6,-10],[-11,-18]);path(A,2,[6,-10],[11,-18])}
     if(key==='rua'){gem(0,0,13,G);both(h=>both(k=>dot(h*14,k*10,3,Y)))}
     if(['dieu','coc','khi'].includes(key)){
       const n={dieu:3,coc:4,khi:5}[key]
       dot(0,6,7,Y)
       many(n,j=>{const x=(j-(n-1)/2)*7;path(H,3,[0,6],[x,-13+abs(x)*.4]);if(n===4)dot(x,-13+abs(x)*.4,3,G)})
     }
   })
 },{cho:'Chó',meo:'Mèo',ran:'Rắn',sen:'Sên',rua:'Rùa',dieu:'Diều',coc:'Cóc',khi:'Khỉ'})
 add('chay-cay','Đế giày',420,({t,path,gem,a})=>{
   path(A,5,[34+22*t,64],[89,64])
   many(6,(j,u)=>gem(43+37*u+8*C(j)*t,69+40*t*t+6*S(j),4-u*2,H,4,a+j))
 })
 add('thuan-than',front,260,({t,path})=>many(6,(j,u)=>{const x=12+72*u+19*t;path(j%2?I:N,6-4*u,[x-6,88-34*u],[x+12,73-29*u])}))
 add('buoc-coi','Hai đầu dịch chuyển',460,({t,dot})=>{dot(32,64,1+13*(1-t),V,42-38*t);dot(96,64,1+13*t,L,4+38*t)})
 add('loc-la','Mắt cá',430,({cres,leaf,t,a})=>{
   cres(61,56,47,2.95-2.8*t,-1.48,10,G)
   many(5,(j,u)=>leaf(60+44*C(3-3*t+u),53+44*S(3-3*t+u),a+j,7,Y))
 })
 add('nhap-tran',front,330,({fill,t,path})=>{
   const x=60+44*t,y=54+52*t
   fill(Y,[x-40,y-40],[x-15,y-32],[x,y],[x-27,y-14])
   path(W,3,[x-43,y-44],[x-7,y-7])
 })
 add('su-tu',front,560,({path,mark,t})=>many(5,j=>{
   const x=25+12*j,y=105-j*18
   path(j%2?Y:O,5,[x,y],[x+(j%2?32:16),y-12])
   mark(x+16,y-12,3+7*max(0,1-abs(j-4*t)),W)
 }))
 add('sen-dau',target,660,({cres,t,ring})=>{
   many(6,(j,u,v)=>cres(64,64,18+32*t,v+t,1.8,6+7*t,W))
   ring(64,70,23+22*t,9,I,3,t*4,4)
 })
 add('loc-manh','Chân',440,({ring,a,t,dot})=>{
   ring(64,64,47,14,Y,6,a*.9,5.2)
   both(h=>many(6,(j,u)=>dot(64+h*(24+24*u),75-t*(9+j*6),6-3*u,H)))
 })
 add('sen-nguoc',target,620,({curve,t,path})=>{
   curve(W,6,u=>[64+40*(1-u)*S(16*u+7*t),15+u*84],50)
   both(h=>path(Y,4,[64,100],[64+24*h,93-max(0,t-.55)*135]))
 })
 add('cong-sang',front,540,({leaf,mark,t})=>many(11,(j,u)=>{
   const v=-1.4+2.8*u,r=37+9*S(j+t*5)
   leaf(40+r*C(v),64+r*S(v),v,14,O)
   mark(40+(r+10)*C(v),64+(r+10)*S(v),3+2*C(j+t*7),Y)
 }))
 add('ho-trua',front,490,({fill,t})=>both(h=>fill(W,[9,64+17*h],[52,64+40*h],[108,64+20*h],[114,64+h*(1+19*(1-t))],[90,64+14*h],[80,64+6*h],[68,64+21*h])))
 add('rong-dem',front,540,({curve,head,a,t,path})=>{
   both(h=>curve(h>0?R:D,7,u=>[10+80*u,64+h*15*S(9*u+5*t)]))
   head(94,64,0,R);both(h=>path(Y,3,[93,64],[109,64+h*19]))
 })
}
