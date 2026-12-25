// Đạo cụ, địa hình và dấu báo. Chỉ dùng để diễn tả một sự kiện đã được xác nhận.
module.exports=({clip,oval,poly,arc,line,glow,around,spark,sweep,phase,ink,gold,white,sea,teal,pale,ice,navy,mud,sand,orange,red})=>{
 const {PI,sin,cos}=Math, group='Hành trình'
 function lantern(c,a,j,light){
     if(light)glow(c,0,38,31*light,gold)
     line(c,ink,5,[[0,0],[0,19]])
     for(let k=-1;k<=1;k++)line(c,k?red:gold,3,[[0,64],[k*5+4*sin(a+1),82+4*cos(k*2)]])
     oval(c,0,70,4,4,gold)
     oval(c,0,41,21,25,light?red:mud,ink,5)
     oval(c,0,41,16,24,light?orange:"#934454",null)
     if(light)oval(c,0,41,(11+sin(a+j))*light,22*light,gold,null)
     for(let n=-2;n<=2;n++)line(c,'#b74739',1.5,[[-19+1.5*n*n,40+8*n],[0,42+8*n],[19-1.5*n*n,40+8*n]])
     for(let y of [16,64])poly(c,navy,[[-12,y-4],[12,y-4],[12,y+3],[-12,y+3]])
     poly(c,red,[[0,27],[10,40],[0,55],[-10,40]],mud,2)
     if(light)spark(c,0,41,(5+sin(a+j))*light,white)
     else line(c,ink,3,[[-4,41],[4,41]])
 }
 clip('den-gio','Hai ngọn đèn',group,1440,true,'Trên giá đèn','Hai đèn đỏ cho ba học viên. Chỉ hiện trạng thái cả hai còn sáng.',(c,t,i)=>{
   const a=phase(i)
   line(c,ink,8,[[13,19],[115,19]])
   line(c,sand,4,[[13,18],[115,18]])
   for(let j=0;j<2;j++)around(c,34+56*j,19,.1*sin(a+j*.7),()=>{
     lantern(c,a,j,1)
   })
   for(let n=0;n<2;n++){
     const u=(i+6*n)%12/12
     arc(c,18+95*u,96+9*sin(u*PI*2),9,4,3,5.6,2,pale,sea)
   }
 })
 clip('cuon-viec','Nhận cuộn giấy',group,770,false,'Trên vật nhặt','Dây đỏ còn buộc. Dùng một lần khi đã nhận cuộn.',(c,t)=>{
   const s=sin(PI*t)
   glow(c,64,64,40+14*s,gold)
   around(c,64,76-19*t-8*s,-.42-.16*s,()=>{
     poly(c,sand,[[-35,-16],[34,-16],[34,17],[-35,17]],ink,5)
     poly(c,white,[[-34,-13],[32,-13],[32,7],[-34,7]],null)
     for(let x of [-28,27])line(c,mud,4,[[x,-14],[x,14]])
     oval(c,-35,0,10,17,gold,ink,4)
     oval(c,-35,0,6,11,white,mud,3)
     oval(c,-34,0,3,6,mud,null)
     line(c,ink,12,[[2,-16],[2,17]])
     line(c,red,7,[[2,-15],[2,17]])
     for(let k of [-1,1])poly(c,red,[[1,3],[k*15,-9],[k*18,-1],[k*10,4],[k*17,18],[k*10,15]],ink,3)
     oval(c,0,3,6,6,gold,mud,3)
   })
   for(let j=0;j<4;j++){let a=j*PI/2+.55+.3*t;spark(c,64+50*cos(a),64+46*sin(a),2+6*s,white)}
 })
 clip('lot-xac','Lột xác',group,860,false,'Chân đối thủ','Hai mảnh vảy rỗng mở ra. Không dùng dấu gục hoặc khúc gỗ.',(c,t)=>{
   const d=Math.min(1,t*1.28), a=sin(PI*t)
   oval(c,64,103,29+14*d,6,navy,null)
   glow(c,64,60,40,teal)
   for(const k of [-1,1])around(c,64+k*13*d,18*d*d,.015*k,()=>{
     c.scale(k,1)
     const cut=[[0,18],[8,33],[1,42],[10,53],[2,64],[7,71],[0,88]]
     poly(c,'#5a65a3',[...cut,[22,89],[33,73],[32,47],[22,22],[10,15]],ink,5)
     poly(c,'#91dbc7',[[10,23],[19,26],[28,46],[29,70],[21,84],[9,83],[14,67],[8,62],[15,52],[8,43],[15,33]],null)
     for(let j=0;j<4;j++)line(c,navy,2,[[13,35+j*12],[19,39+j*12],[j?28:23,33+j*12]])
     line(c,white,3,cut)
   })
   if(a>.1)for(let j=0;j<6;j++)spark(c,64+(7+40*d)*cos(2.4*j),70-45*d+17*sin(2*j),2+3*a,pale)
 },[64,103])
 clip('vong-che','Vòng che cả tổ',group,1320,true,'Tâm vùng an toàn','Đường bao kín và bốn dấu hướng vào trong. Khi ghép, khớp với vùng che thực tế.',(c,t,i)=>{
   const u=phase(i)
   oval(c,64,78,51,19,'#3aaac930',navy,5)
   arc(c,64,78,51,19,0,2*PI,3,pale,null)
   for(let j=0;j<4;j++){
     const a=j*PI*.5
     sweep(c,64,78,48,16,a+u,a+u+.88,4,[sea,teal,white],navy)
     around(c,64+55*cos(a),78+29*sin(a),a,()=>{
       const x=2*cos(u)
       poly(c,gold,[[-6+x,0],[2+x,-6],[x,-1],[3+x,6]],navy,3)
     })
   }
   arc(c,64,77,51,55,PI,2*PI,3,teal,navy)
   for(let j=0;j<4;j++){const a=PI+(j+i/12)*PI/4;spark(c,64+51*cos(a),77+55*sin(a),4,pale)}
 },[64,78])
 clip('manh-bang','Băng nứt vỡ',group,570,false,'Chỗ băng vỡ','Mảnh góc cạnh bay ra rồi rơi. Khác dấu gương băng quanh nhân vật.',(c,t)=>{
   const s=sin(t*PI)
   for(let j=0;j<10;j++){
     const a=j*PI/5+.14*sin(j*3.7), r=10+(26+9*cos(j*4.2))*t
     const x=64+r*cos(a),y=57+22*t-(17+8*cos(j*4))*s+r*.68*sin(a)
     around(c,x,y,a+2*t*(j%2?-1:1),()=>{
       const z=(1.18-.64*t)*(j%2?.64:1)
       c.scale(z,z)
       poly(c,ice,[[15,0],[-5,-8],[-11,1],[-3,7]],navy,3)
       poly(c,white,[[14,0],[-5,-7],[-7,0]],null)
       line(c,sea,1.5,[[-10,1],[-3,5],[8,1]])
     })
   }
   if(t<.72)spark(c,64,56,16*(1-t/.72),white)
 })
 clip('mai-da','Đòn bật khỏi mai',group,490,false,'Điểm va trên mai','Vảy lục giác liền mạch. Dùng khi đòn bật ra, không có sát thương.',(c,t)=>{
   const d=sin(t*PI),a=t*.27
   for(let j=0;j<7;j++){
     const u=j*PI/3, x=64+(j?30:0)*cos(u),y=65+(j?28:0)*sin(u)+4*d
     const pts=Array.from({length:6},(_,n)=>[x+17*cos(n*PI/3+.524),y+16*sin(n*PI/3+.524)])
     poly(c,j?'#39796e':'#71bf84',pts,ink,4)
     line(c,'#b8ed9b',3,pts.slice(2,6))
     line(c,'#245065',3,[pts[0],pts[1],pts[2]])
   }
   arc(c,62,64,42,43,3.6+a*5,5.0+a*3,4,gold,mud)
   spark(c,54+32*t,47-21*d,6+10*d,white)
 })

 // P01B và P38. Mỗi đèn gắn vào một tay, không vẽ thêm giá.
 function held(c,a,light,tilt){
   around(c,64,19,tilt,()=>lantern(c,a,0,light))
 }
 clip('den-cam','Đèn cầm tay',group,1440,true,'Tay cầm','Một đèn còn sáng.',(c,t,i)=>{
   const a=phase(i)
   held(c,a,1,.1*sin(a))
 },[64,19])
 clip('den-tat','Đèn đã tắt',group,1440,true,'Tay cầm','Mất sao sáng, còn vạch ngang trên giấy.',(c,t,i)=>{
   const a=phase(i)
   held(c,a,0,.1*sin(a))
 },[64,19])
 clip('den-gio-tat','Gió thổi tắt đèn',group,720,false,'Tay cầm','Chỉ phát khi xác nhận tắt, sau đó chuyển sang den-tat.',(c,t,i)=>{
   const gust=sin(PI*t)
   held(c,2*PI*t,Math.max(0,1-i/6),-.39*gust*gust)
   if(i>0 && i<11){
     const x=22+82*t
     arc(c,x,43-9*gust,17,5,.25,3,2,pale,sea)
     arc(c,x-5,75+5*gust,12,4,3.4,5.9,2,white,sea)
     if(i>=5)for(let k=0;k<3;k++){
       const u=(i-5)/6
       oval(c,80+30*u+4*k,54-u*(23+k*8)+4*k,4-3*u,5-4*u,'#c1c4da',navy,1)
     }
   }
 },[64,19])
}
