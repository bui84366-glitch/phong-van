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
 // Nhẫn cụ
 function star(turn,fill,dot,x,y,z,r,col){
   turn(x,y,z,()=>{
     many(4,(j,u,v)=>turn(0,0,v,()=>fill(col,[-r*.36,0],[r,-r*.25],[r*.35,r*.25],[0,r*.34])))
     dot(0,0,r*.22,N)
   })
 }
 add('phi-tieu',orb,-400,({turn,fill,dot,a,cres})=>{
   many(4,(j,u,v)=>cres(64,64,35,a+v,.98,5,I))
   star(turn,fill,dot,64,64,a,26,W)
 })
 add('kunai',orb,-390,({path,fill,ring,a})=>{
   many(3,j=>path(j===1?W:I,2,[12+6*S(a+j),60+4*j],[47,64]))
   ring(48,64,7,7,W,3);path(N,6,[55,64],[76,64])
   fill(W,[68,64],[80,54],[115,64],[80,74]);path(N,2,[73,64],[104,64])
 })
 add('bua-no',target,560,({turn,fill,gem,burst,t,q,a})=>{
   burst(64,64,14+37*t,15,t<.6?O:K,t)
   turn(64,64,.65*q,()=>{
     fill(W,[-13*q-2,-24*q-2],[13*q+2,-24*q-2],[13*q+2,24*q+2],[-13*q-2,24*q+2])
     gem(0,0,12*q+2,R,4,.78)
     gem(0,0,6*q+1,Y,4,a)
   })
 })
 add('coi-xay',orb,-640,({path,cres,a,ring,mark})=>{
   path(W,2,[7,91],[64,64]);mark(30+15*C(a),80-7*S(a),4)
   many(3,(j,u,v)=>cres(64+21*C(v+a),64+21*S(v+a),21,v+a+PI,2.98,13,I))
   ring(64,64,9,9,W,5)
 })
 add('day-thep',target,480,({path,mark,t})=>{
   both(h=>many(3,j=>path(I,1.6,[18,64+h*(12+j*12)],[64,64],[110,64-h*(12+j*12)*(1-.65*t)])))
   mark(64,64,5+13*t,W)
 })
 add('song-long',front,750,({leaf,curve,t})=>both(h=>{
   curve(H,2,u=>[13+96*u,64+h*25*S(8*u+4*t)])
   many(6,(j,u)=>leaf(17+98*u,64+h*25*S(8*u+4*t),h*(u-.4)*2,10,W))
 }))
 add('phi-tieu-bong',front,560,({turn,fill,dot,t})=>{
   both(h=>many(3,j=>star(turn,fill,dot,66-j*20*t,64+h*(j+1)*15*t,t*6+j,12-j*2,[I,W,'#cadbfeaa'][j])))
   star(turn,fill,dot,64+33*t,64,8*t,18,W)
 })
 add('trang-khuyet-vu',target,530,({cres,t})=>many(3,(j,u,v)=>cres(64,64,49-29*t+6*j,v+t*1.7+u*t,2,8,W)))
 // Hỏa, phong, lôi, thổ và thủy
 add('cau-lua',orb,-570,({dot,leaf,a})=>{
   many(5,j=>leaf(42+4*j,50+j*7,.8+.3*S(a+j),23,O))
   dot(73,65,30,R);dot(76,64,25+2*S(a),O);dot(80,64,18,Y);dot(83,63,11,W)
 })
 add('hoa-lua',orb,520,({leaf,dot,t})=>{
   many(7,(j,u,v)=>{const r=10+32*t;leaf(64+r*C(v+t),64+r*S(v+t),v+t,11-6*t*u,j%2?Y:O)})
   dot(64,64,13-7*t,Y)
 })
 add('rong-lua',orb,-730,({curve,a,head,leaf})=>{
   const y=u=>64+19*S(7*u+a)
   curve(R,16,u=>[18+76*u,y(u)]);curve(Y,6,u=>[18+76*u,y(u)])
   many(5,(j,u)=>leaf(16+64*u,y(u)-13,.6,7,O))
   head(95,y(1),0,O)
 })
 add('tro-no',target,690,({dot,burst,path,t,b})=>{
   many(11,(j,u,v)=>dot(64+33*C(v+t)*(1-b*.5),64+24*S(v+t),13-8*t,N))
   path(O,2+6*b,[32,60],[57,67],[70,52],[93,63])
   burst(64,64,3+48*t*t,17,R,t)
 })
 add('bien-lua',floor,-790,({fill,dot,a})=>{
   many(9,j=>{const x=16+12*j,y=53+18*S(j*4+a);fill(R,[x-9,87],[x+6,y],[x+10,87]);dot(x,82,8,Y,14+5*C(a+j))})
 },null,[64,92])
 add('gio-lon',front,470,({ring,path,leaf,t})=>both(h=>{
   path(P,6,[14,64+h*10],[89,64+h*22]);ring(90,64+h*10,16,13,W,4,h*1.57,-h*(2+t*3))
   leaf(18+78*t,64+h*33,h*5*t,9,G)
 }))
 add('chuong-gio',front,410,({ring,t,dot})=>{
   many(4,j=>ring(32+13*j+22*t,64,6+j*2,18+7*j,P,3))
   many(4,j=>dot(26+4*C(j),40+13*j,4,W,6))
 })
 add('dan-gio',orb,-480,({ring,fill,a,dot})=>{
   many(3,j=>ring(21+j*14+5*S(a+j),64,5,21-j*3,I,2))
   fill(P,[35,64],[80,48],[103,64],[80,80]);dot(83,64,12,W)
 })
 add('luoi-gio',target,530,({path,t})=>both(h=>many(5,j=>{
   const x=34+j*15
   path(h>0?W:A,3,[x-h*19,23+16*t],[x+h*19,104-16*t])
 })))
 add('luoi-bay',orb,-490,({fill,path,a})=>{
   both(h=>path(P,3,[10,64+h*(16+5*S(a+h))],[46,64+h*7],[110,64]))
   fill(W,[35,64],[77,55],[111,64],[77,73])
 })
 add('nanh-set',front,380,({path,t})=>both(h=>path(I,5,[18,64+h*29],[50,64+h*(41-21*t)],[60,64+h*20],[88,64+h*24],[107,64])))
 add('kim-set',orb,-350,({path,a})=>many(5,j=>{
   const x=21+9*S(a+j),y=36+14*j
   path(j%2?L:I,2,[x-6,y+4],[x+4,y-4],[x+7,y],[110-3*j,y])
 }))
 add('dong-set',floor,480,({path,b,t})=>many(8,(j,u,v)=>{
   const r=9+42*b
   path(I,3,[64,64],[64+r*.4*C(v+t),64+r*.3*S(v+t)],[64+r*.7*C(v-.3),64+r*.35*S(v-.3)],[64+r*C(v),64+r*.55*S(v)])
 }))
 add('bon-cot-set',target,-620,({path,a})=>{
   both(h=>both(k=>{const x=64+h*(35+k*9),y=32+k*13;path(I,5,[x,y+66],[x+6*S(a+k),y+31],[x,y]);path(W,2,[x,y],[64,y+8*S(a+h)],[128-x,y])}))
 })
 add('keo-dat',floor,510,({fill,gem,t,path})=>both(h=>{
   many(3,j=>{const x=64+h*(13+j*12);fill(H,[x-7,83],[x-4,71-37*t+j*9],[x+7,80]);gem(x,93-16*t,4,D,5,t)})
   path(D,3,[64,86],[64+h*24,80],[64+h*49,91])
 }),null,[64,82])
 add('tuong-dat',floor,590,({fill,gem,t})=>many(6,j=>{
   const x=19+j*18,y=83-56*min(1,max(0,t*1.9-j*.2))+5*S(j)
   fill(H,[x-9,99],[x-9,y],[x+4,y-6],[x+9,y],[x+9,99])
   gem(x,y-9+6*t,4,D,5,j+t)
 }),null,[64,99])
 add('rong-dat-dan',front,600,({head,dot,gem,t})=>{
   head(27,63,0,H);dot(45+56*t,55+19*t*t,13,D)
   many(6,(j,u)=>gem(41+56*t-29*u,60+17*t*t+24*u*u,5-3*u,H,5,j+t))
 })
 add('dam-lay',floor,-870,({dot,curve,a})=>{
   dot(64,64,51,D,22)
   curve(H,3,u=>[64+45*u*C(a+16*u),64+18*u*S(a+16*u)],50)
   many(5,(j,u)=>dot(26+78*u,57+7*S(j+a),5+3*S(a+j),H))
 })
 add('song-du',front,620,({cres,dot,t})=>{
   cres(50+26*t,65,42,2.1,4.5,24,B)
   many(9,(j,u)=>dot(56+24*t+30*S(u*2),24+36*u*u+21*t*u,7-4*u,W))
 })
 add('tuong-nuoc',floor,-830,({path,dot,a,t})=>{
   many(8,j=>path(j%2?I:B,10,[29+j*10,101],[29+j*10+4*S(a+j),24+10*C(a+j)]))
   both(h=>many(4,(j,u)=>dot(64+47*h,23+79*((t+u)%1),4,W,7)))
 },null,[64,101])
 add('rong-nuoc',orb,-880,({head,ring,path,a})=>{
   many(9,(j,u)=>ring(19+77*u,64+19*S(a+7*u),9,12,I,4))
   const y=64+19*S(a+7)
   head(94,y,0,B);both(h=>path(W,3,[90,y],[83,y+17*h]))
 })
 add('thac-lon',floor,750,({path,dot,t})=>{
   many(7,j=>path(j%2?I:B,10,[34+10*j,16],[34+10*j,42+48*t]))
   both(h=>many(8,(j,u)=>dot(64+h*(5+48*t*u),42+48*t+14*(j%2)-9*S(u*PI),7-4*u,W)))
 },null,[64,98])
 // Ảo thuật và y thuật
 add('ao-canh',target,670,({curve,t})=>{
   curve(N,5,(u,j)=>[64+(43-18*t+7*(j%2))*C(T*u),64+(48-9*t+6*(j%2))*S(T*u)],36)
   curve(L,2,u=>[64+11*u*C(12*u+4*t),41+11*u*S(12*u+4*t)])
 })
 add('canh-gia',target,-830,({path,a})=>many(12,j=>{
   const x=40+13*S(a+j*.8),y=26+7*j
   path(j%2?L:V,4,[x,y],[x+43,y+4*S(a+j)])
 }))
 add('cay-troi',target,800,({curve,leaf,t})=>both(h=>{
   curve(D,8,u=>[64+h*(39-28*t*u*u+6*S(u*10)),104-83*u*(.25+.75*t)])
   many(5,(j,u)=>leaf(64+h*(37-22*t*u*u),96-81*u*t,h*1.1,9,G))
 }))
 add('long-vu','Phía trên đầu',980,({turn,leaf,path,t})=>many(5,(j,u,v)=>{
   turn(29+17*j+7*S(v+5*t),29+61*t+9*S(j),1+S(v+t*5),()=>{
     leaf(0,0,0,13,W);path(I,1,[-15,0],[8,0])
   })
 }))
 add('man-dem',target,680,({fill,path,t})=>both(h=>{
   const x=64+h*(48-29*t)
   fill(K,[64+h*52,15],[x,28],[x-h*4,56],[x+h*6,93],[64+h*51,110])
   path(L,2,[x,28],[x-h*4,56],[x+h*6,93])
 }))
 add('suong-mu',target,-1360,({curve,a})=>many(4,j=>curve('#c5e2f8bb',5+j*2,u=>[14+100*u,47+j*14+7*S(7*u+a+j)])))
 add('ban-tay-lanh',hand,-820,({ring,a,dot,t})=>{
   both(h=>ring(64+h*19,69,17,12,G,5,a+h,4.6))
   many(9,(j,u)=>dot(34+62*u,76-47*((t+u)%1),2+j%3,P))
 })
 add('dao-chakra',hand,330,({fill,t,path})=>{
   const x=83+29*t
   fill(A,[20,71],[60,49],[x,55],[64,71]);path(W,3,[20,71],[64,71],[x,55])
 })
 add('rut-doc',hand,610,({dot,t,burst})=>{
   burst(64,36,12+13*t,9,G,t)
   dot(64+8*S(6*t),94-58*t,12-9*t,V,16-13*t)
 })
 add('tram-ngay','Trán',620,({gem,t,path})=>{
   gem(64,38,9+4*t,V,4)
   both(h=>path(L,3,[64,38],[64+24*h*t,47],[64+17*h*t,47+21*t],[64+31*h*t,47+46*t]))
 },null,[64,38])
 add('cuon-phong',target,790,({fill,b,path,t,ring})=>{
   const r=14+31*b
   fill(W,[64-r,40],[64+r,40],[64+r,88],[64-r,88])
   both(h=>{path(H,8,[64+r*h,33],[64+r*h,95]);path(K,2,[64+h*r*.8,64],[64,64])})
   ring(64,64,5+8*t,5+8*t,R,4)
 })
 add('khoa-ngu-hanh',hand,590,({dot,t,ring})=>{
   many(5,(j,u,v)=>dot(64+(42-31*t)*C(v),64+(42-31*t)*S(v),t>=u?6:3,[R,A,L,H,I][j]))
   ring(64,64,6,6,W,2,0,.5+5.7*t)
 })
 add('bon-lua-tim',target,-860,({fill,a,path})=>{
   fill('#ac56de66',[25,36],[103,36],[103,102],[25,102])
   both(h=>both(k=>{const x=64+h*39,y=69+k*33;path(V,5,[x,y],[x,69]);fill(L,[x-9,y],[x+5*S(a+k),y-22],[x+9,y])}))
 })
 add('vong-tay','Cổ tay',430,({ring,gem,t})=>{
   both(h=>ring(64+22*h*(1-t),64,22,26,H,10,h>0?-1.57:1.57,PI))
   gem(64,38,3+6*t,Y,4,.785)
 })
 add('phan-than-bong',mid,580,({body,dot,t})=>{
   body((x,y,r,h)=>dot(x,y,r,N,h))
   both(h=>{dot(64+11*h,106,10,K,4);many(6,j=>dot(64+h*(6+38*t+5*S(j)),34+12*j,11-6*t,W))})
 })
 add('cau-xoay-he',orb,-780,({key,ring,a,leaf,gem,path,dot})=>{
   dot(64,64,26,B)
   both(h=>ring(64,64,22,14+h*6,I,4,h*a,4.8))
   many(6,(j,u,v)=>{
     const x=64+40*C(v+a),y=64+40*S(v+a)
     if(key==='hoa')leaf(x,y,v+a+1,13,O)
     if(key==='phong')ring(x,y,10,10,P,3,a+v,2.7)
     if(key==='loi')path(L,3,[x-8,y+9],[x+3,y],[x-3,y],[x+8,y-9])
     if(key==='tho')gem(x,y,9,H,5,a+v)
     if(key==='thuy'){dot(x,y,7,I);dot(x+4,y-6,3,W)}
   })
 },{hoa:'Hỏa',phong:'Phong',loi:'Lôi',tho:'Thổ',thuy:'Thủy'})
 add('ky-lan',target,510,({path,t})=>{
   const y=45+42*t
   path(I,10,[73,12],[52,32],[71,30],[64,y])
   both(h=>path(W,4,[64,y],[64+h*27,y-9],[64+h*21,y+9],[64+h*35,y+23]))
 })
 add('don-doi',front,470,({curve,t})=>both(h=>curve(h>0?Y:A,6,u=>[11+105*u,64+h*(30-26*u)*C(u*9+5*t)])))
 // Thuật gia tộc
 add('nhu-quyen',hand,290,({path,t,dot})=>{
   many(5,j=>path(P,2,[33,44+10*j],[80+18*t,64+(j-2)*7*(1-t)]));dot(98,64,10-7*t,W)
 })
 add('hoi-thien',mid,-550,({ring,a,dot})=>{
   many(6,j=>ring(64,32+12*j,16+j*6,10,I,5,a+j,5.5))
   many(8,(j,u,v)=>dot(64+47*C(a+v),99+9*S(a+v),3,H))
 })
 add('sau-tu-chuong',floor,780,({ring,a,mark,t})=>{
   many(8,(j,u,v)=>{ring(64,64,49,34,A,4,v,.64);mark(64+32*C(v+.5*t),64+21*S(v+.5*t),4+3*S(a+v),Y)})
   ring(64,64,18,11,W)
 })
 add('bong-troi',floor,600,({path,dot,t})=>{
   const x=27+71*t
   path(N,7,[13,64],[x,64]);both(h=>dot(x,64+h*9,5+10*t,K,5))
 })
 add('bong-bop',target,640,({path,t})=>both(h=>{
   many(5,j=>path(N,5,[64+32*h,104],[64+h*(29+4*j),74],[64+h*(25+j*5-16*t),55-21*t+j*5]))
 }))
 add('bong-khau',target,570,({path,leaf,t})=>many(7,j=>{
   const x=19+j*15,y=88-t*(51+j%3*10)
   path(N,2,[x,105],[128-x,y]);leaf(128-x,y,-1.55,12,K)
 }))
 add('phinh-to',mid,670,({ring,t,dot})=>{
   many(3,j=>ring(64,73-12*j,18+max(0,t*32-j*6),21+12*t,H,3))
   both(h=>dot(64+h*(22+24*t),83-11*t,6,W))
 })
 add('xe-lan',mid,-470,({curve,a,dot})=>{
   curve(H,7,u=>[64+44*u*C(17*u+a),60+44*u*S(17*u+a)],54)
   many(6,j=>dot(20+8*j,103+7*S(a+j),3,D))
 })
 add('canh-buom',mid,610,({leaf,burst,b,t})=>{
   both(h=>both(k=>leaf(64+h*(12+16*b),64+k*19,h*k*.62,25,I)))
   burst(86,64,6+23*(1-b),13,P,t)
 })
 add('nanh-xoay',orb,-470,({fill,curve,a,dot})=>{
   fill(W,[36,30],[111,64],[36,98])
   curve(B,4,u=>[36+70*u,64+(1-u)*31*S(a+18*u)],40)
   many(8,j=>dot(17+8*S(j+a),33+9*j,3,H))
 })
 add('nguoi-cho',mid,600,({paw,dot,t})=>both(h=>{
   many(5,j=>dot(64+h*(10+30*t+5*S(j)),34+13*j,12-5*t,W))
   paw(64+h*(8+22*t),56+13*h,9,H)
 }))
 add('soi-hai-dau',front,-630,({head,curve,a})=>both(h=>{
   curve(W,7,u=>[13+76*u,64+h*19*S(9*u+a)])
   head(95,64+h*17,0,N)
 }))
 add('chuyen-tam',front,520,({ring,t})=>ring(32+65*t,83-42*t,24-21*t,20-17*t,L,4))
 add('loan-tam','Đầu mục tiêu',670,({ring,gem,t})=>many(3,j=>{
   ring(53+11*j,64,33,19+j*5,L,3,j+5*t*(j%2?1:-1),5.3)
   gem(24+36*j,48-27*t,6,V,3,t+j)
 }))
 add('truyen-tam','Hai bên thái dương',-870,({dot,t,ring})=>{
   many(10,j=>dot(19+10*j,64,j===0||j===9?6:2,L))
   ring(19+90*t,64,7,16,V,3)
 })
 add('dan-bo',front,800,({dot,t})=>many(30,(j,u,v)=>{
   const x=24+69*t+u*15*C(4*v+t),y=64+(12+21*(1-t))*S(4*v+5*t)
   dot(x,y-3,4,I,2);dot(x,y,3,K)
 }))
 add('tuong-bo',mid,750,({body,dot,t})=>body((x,y,r,h)=>many(16,(j,u,v)=>{
   dot(x+(r+t*12)*C(v+t),y+(h+t*8)*S(v+t),3,j%3?K:N)
 })))
 add('quan-tai-cat',target,760,({path,t})=>many(7,j=>{
   const x=17+24*t+4*S(j),y=32+11*j
   path(j%2?Y:H,10,[x,y-4],[64,y+7],[128-x,y-4])
 }))
 add('mo-cat',floor,660,({path,t,dot})=>many(9,j=>{
   const x=24+j*10,y=40+56*t+8*S(j+4*t)
   path(H,10,[x,18],[x,y]);dot(x,y,8,Y)
 }),null,[64,98])
 // Rối, quạt, huyết kế và nhẫn thuật đặc biệt
 add('roi-qua',front,430,({head,path,leaf,t})=>{
   both(h=>path(A,1,[9,64+34*h],[31-10*t,64+6*h]))
   head(40-8*t,64,0,H)
   many(3,j=>leaf(63+37*t,64+(j-1)*(6+15*t),.3*(j-1),12,W))
 })
 add('roi-kien',target,550,({fill,dot,t,path})=>both(h=>{
   const x=64+h*(36-21*t)
   fill(H,[x,33],[x+h*16,40],[x+h*17,85],[x,96],[x,82],[x+h*6,64],[x,49])
   dot(x,44,6,D);dot(x,85,6,D);path(Y,5,[x,85],[x-h*15,85])
 }))
 add('tram-roi',target,-1120,({dot,path,a})=>many(12,j=>{
   const x=24+j%4*26,y=38+Math.floor(j/4)*30+5*S(a+j)
   path(A,1,[64,11],[x,y]);dot(x,y,6,H)
   both(h=>{path(D,3,[x,y+5],[x+h*9,y+9]);dot(x+h*9,y+9,3,Y)})
 }))
 add('quat-bao',front,530,({cres,path,t})=>many(5,j=>{
   const v=-.9+j*.44
   path(H,4,[30,64],[30+32*C(v),64+32*S(v)])
   cres(30,64,36+21*t+j,v,.41,10,P)
 }))
 add('chon-gio',front,550,({dot,leaf,ring,cres,t})=>{
   const x=42+50*t,y=57-11*S(t*PI)
   cres(63,91,43,3.38,2.53,8,P)
   ring(x-17,y-9,13,12,H,6,.9,4.4)
   dot(x,y,14,H,7);leaf(x+13,y-6,-.5,8,Y);dot(x+11,y-5,2,K)
 })
 add('quat-lon',front,770,({cres,curve,t})=>{
   many(4,j=>cres(64,64,24+10*j,j+5*t,2.9,8,P))
   curve(H,3,u=>[64+35*u*S(17*u+5*t),103-81*u],42)
 })
 add('hoa-nuoc',mid,640,({body,dot,ring,t,b})=>{
   body((x,y,r,h)=>dot(x-18+36*t,y+12*b,r*(1-.6*b),I,h))
   many(8,(j,u)=>dot(39+52*u,55+44*((u+t)%1),3,W,6))
   ring(46+36*t,109,24,6,B,3)
 })
 add('tay-nuoc',hand,410,({dot,t,fill})=>{
   fill(B,[17,53],[78,40],[78,88],[17,75])
   dot(70,64,20+11*t,I)
   many(4,j=>{dot(82+10*t,43+j*14,9,I);dot(93+18*t,42+j*14+6*S(j+t*5),4,W)})
 })
 add('sung-nuoc',front,320,({path,ring,mark,t})=>{
   path(B,8,[19,64],[110,64]);path(W,3,[19,64],[110,64]);mark(19,64,8+4*t,I)
   many(4,j=>ring(33+18*j+16*t,64,5,8+3*j,I,2))
 })
 add('rong-bang',orb,-610,({fill,path,gem,t,a})=>{
   fill(I,[29,64],[54,42],[115,64],[54,86]);fill(P,[54,42],[115,64],[49,64])
   path(B,2,[46,64],[62,58],[68,66],[91,64])
   many(6,(j,u)=>gem(15+j*5,67+32*((t+u)%1),4,W,3,a+j))
 })
 add('dieu-lieu',hand,510,({curve,t})=>many(7,j=>curve(W,3,u=>[64+(j-3)*15*u+8*S(5*t+3*u),31+62*u*u+6*S(j+4*t)])))
 add('dieu-tra-mi',hand,560,({cres,t,dot})=>{
   many(7,(j,u,v)=>cres(64+17*C(v+t),64+17*S(v+t),27,v+t-1.4,3.8,10,W))
   dot(64,64,8,H)
 })
 add('rung-xuong',floor,620,({fill,dot,t})=>many(7,j=>{
   const x=19+j*15
   fill(W,[x-7,99],[x-3,78-20*t],[x+9,80-t*(31+23*S(j*4))],[x+6,99]);dot(x,90,3,N,5)
 }),null,[64,99])
 add('don-kim',target,440,({cres,leaf,t})=>{
   both(h=>cres(64+18*h*(1-t),64,29,h>0?-1.5:1.64,3,10,Y))
   leaf(64,64,0,7+16*t,W)
 })
 add('vat-sam',target,570,({cres,path,t})=>{
   cres(64,61,42,3,1+3.95*t,13,Y)
   both(h=>path(L,3,[64,101],[64+24*h,87],[64+14*h,103],[64+43*t*h,93]))
 })
 add('mat-me','Tầm mắt',-940,({ring,dot,a})=>{
   const r=17+12*S(a)
   ring(64,64,48,r,R,5);dot(64,64,15,R,r*.66)
   ring(64,64,10,r*.46,K,2,a,4);dot(64,64,5,K,r*.27)
 })
 add('nuoc-do',front,500,({curve,t,dot})=>{
   curve(R,7,u=>[11+84*u,64+24*S(7*u-4*t)])
   many(5,j=>dot(96+4*j,64+24*S(7-4*t)+j*6*t,5-j*.6,D))
 })
 add('rong-do',target,930,({curve,head,t,b})=>{
   const f=u=>[64+39*u*b*C(10*u-5*t),64+35*u*b*S(10*u-5*t)]
   curve(R,11,f,48);head(...f(1),-t,D)
 })
 add('trang-khuyet',hand,370,({cres,t})=>cres(62,64,47,2.9-t,-1.5-1.7*t,12,W))
 add('chem-doi',hand,480,({cres,t})=>both(h=>cres(64+16*h,64,33,h*PI*.5+3*t,3.5,9,h>0?W:I)))
 add('kiem-set',front,470,({dot,path,leaf,t})=>{
   many(8,j=>dot(20+12*j,81-j*5-13*t,8+3*S(j+t*5),N))
   path(W,6,[14,91],[113,36])
   many(6,j=>leaf(29+14*j,77-8*j,-1.2+.25*S(j+6*t),13,O))
 })
 add('mat-dinh',target,660,({gem,path,t})=>both(h=>{
   path(Y,4,[64+h*42,64],[64+h*31*max(0,2*t-1),64+15*S(PI*t)])
   gem(64+h*42,64,13,H,6,h*t)
 }))
 add('phan-than-sap',mid,770,({body,gem,dot,t})=>{
   body((x,y,r,h)=>{gem(x,y,r+2,Y,6,t);dot(x,y+h+9*t,r*.46,H,4+4*t)})
 })
 add('nghin-ngoi',target,580,({gem,leaf,t})=>many(6,(j,u,v)=>{
   const x=64+(14+30*t)*C(v),y=64+(14+30*t)*S(v)
   gem(x,y,9,Y,6);leaf(x,y,v,12,K);leaf(x-6,y-6,v+1,6,I)
 }))
 add('chim-dat',orb,480,({fill,dot,t,gem})=>{
   both(h=>fill(W,[40,64],[27,64+h*(47-32*t)],[77,64+h*12],[90,64]))
   dot(83,64,21,W,10);dot(95,61,3,K)
   many(5,j=>gem(11+6*j,70+17*S(j+5*t),3,W,4,t))
 })
 add('nhen-no',floor,580,({path,dot,t})=>many(3,j=>{
   const x=29+j*35,y=48+j%2*34
   both(h=>many(4,k=>path(N,2,[x,y],[x+h*12,y-15+9*k],[x+h*(14+5*t),y-8+10*k])))
   dot(x,y,10,K,13);path(O,1+5*t,[x-3,y-7],[x+3,y],[x-3,y+7])
 }))
 add('rong-dat',target,780,({gem,head,t,leaf})=>{
   many(10,(j,u)=>{
     const v=2.94+3.4*u+.61*t
     gem(64+41*C(v),71+41*S(v),11,H,6,v)
     leaf(64+50*C(v),71+50*S(v),v,8,O)
   })
   head(64+41*C(.61*t),71+41*S(.61*t),1,H)
 })
 add('da-nhe','Mắt cá',670,({curve,leaf,t})=>{
   curve(H,3,u=>[64-41*S(u*3),99-58*u*t])
   many(7,j=>leaf(30+j*11,83+11*C(j)-52*t,t*4+j,8,H))
 },null,[64,99])
 add('da-nang',floor,520,({fill,path,t})=>{
   const y=17+34*t
   fill(H,[39,y],[89,y],[89,y+43],[39,y+43])
   many(3,j=>path(D,3,[14+8*j,91+6*j],[44,95+6*j],[51,100+6*j],[82,100+6*j],[108-5*j,91+6*j]))
 },null,[64,99])
 add('khoi-tran',target,580,({path,gem,t,dot})=>{
   for(const r of [-9,9])path(I,2,[36+r,36-r],[92+r,36-r],[92+r,92-r],[36+r,92-r],[36+r,36-r])
   for(const x of [36,92])for(const y of [36,92])path(W,2,[x-9,y+9],[x+9,y-9])
   dot(64,64,10-8*t,W)
   many(13,(j,u,v)=>gem(64+47*t*C(v),64+47*t*S(v),3,I,4,.785))
 })
}
