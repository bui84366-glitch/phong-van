// Tách hình ở tay, thân và mục tiêu. Không định nghĩa sát thương hay thời gian giữ nút.
module.exports = ({clip,oval,arc,line,glow,around,blade,spark,sweep,phase,ink,white,gold,teal,pale,sea,ice,navy,lilac,violet})=>{
  const {PI,sin,cos}=Math, tau=2*PI, kind='Dấu thuật', hand='Lòng bàn tay'
  function orb(code,label,r){
    clip(code,label,kind,code==='cau-xoay'?640:980,true,hand,'Hai vòng xoay chéo, lõi và dải ngoài ngược chiều. Dừng khi xả hoặc hủy.',(c,t,i)=>{
      const a=phase(i)
      glow(c,64,64,r+14,ice)
      oval(c,64,64,r,r,sea,navy,4)
      for(let j=0;j<5;j++){
        const u=a+j*tau/5
        sweep(c,64,64,r*.79,r*.79,u,u+2,r*.24,[navy,teal,pale])
      }
      oval(c,64,64,r*.51,r*.51,ice,teal,3)
      for(let j of [-1,1])around(c,64,64,j*.76,()=>{
        const b=j*a
        arc(c,0,0,r*1.24,r*.48,b,b+4.3,3,pale,navy)
        spark(c,r*1.24*cos(b),r*.48*sin(b),4,white)
      })
      for(let j=0;j<3;j++){
        const u=j*tau/3-a*2
        sweep(c,64,64,r*.32,r*.32,u,u+2.8,r*.23,[sea,pale,white],null)
      }
      oval(c,64,64,r*.14,r*.14,white,null)
      if(r>30)for(let j=0;j<4;j++){
        const u=j*PI/2-a
        sweep(c,64,64,r+12,r+12,u,u+.9,3,[sea,white],navy)
      }
    })
  }
  orb('cau-xoay','Cầu xoáy',24)
  orb('cau-xoay-lon','Cầu xoáy lớn',41)
  function bolt(c,pts){
    line(c,navy,7,pts)
    line(c,ice,4,pts)
    line(c,white,1.5,pts)
  }
  clip('ngan-chim','Tia điện tụ tay',kind,540,true,hand,'Tua điện xuất phát từ tay. Tia ngang dài nhất hướng về phía ra đòn.',(c,t,i)=>{
    const a=phase(i)
    glow(c,64,64,52,ice)
    for(let j=0;j<7;j++){
      const u=j*tau/7+sin(a+3*j)*.12
      around(c,64,64,u,()=>{
        const d=7*sin(a+2*j)
        const x=38+10*cos(a+j)
        bolt(c,[[0,0],[19,-7],[16,4],[30,d],[27,d+6],[x,d]])
        if(j%2)line(c,ice,2,[[29,d],[33,d-7],[40,d-14]])
      })
    }
    blade(c,118,64,0,67,9,[sea,pale])
    spark(c,64,64,19+2*sin(a),white)
    oval(c,64,64,9,9,white,ice,3)
  })
  clip('ao-set','Giáp điện',kind,970,true,'Thân người','Hai đường gấp ở vai và tia ngắn từ khuỷu. Chừa vùng đầu và bàn chân.',(c,t,i)=>{
    const a=phase(i)
    for(let s of [-1,1])around(c,64,64,0,()=>{
      c.scale(s,1)
      const q=4*sin(a*s),v=3*cos(2*a+s)
      bolt(c,[[8,-30],[25+q,-40],[21,-30],[37,-24+v],[28,-20],[44+q,7],[32,3],[38,21+v],[25,38]])
      bolt(c,[[35,3],[46,1+q],[44,12],[55,9+q]])
      spark(c,34,11+12*sin(a+s),4.8,white)
    })
  })
  clip('truyen-chakra','Truyền chakra',kind,870,true,'Tay người truyền','Đặt đầu trái ở tay người truyền. Xoay tới tay nhận, dừng ngay khi ngắt liên kết.',(c,t,i)=>{
    const p=phase(i)
    for(let s of [-1,1]){
      let pts=[]
      for(let j=0;j<=28;j++){
        const u=j/28
        pts.push([12+104*u,64+16*sin(PI*u)*sin(7*u+p)*s])
      }
      line(c,navy,5,pts)
      line(c,s<0?teal:pale,2.5,pts)
      for(let j=0;j<3;j++){
        const u=((i+j*4+(s===1?2:0))%12)/12
        spark(c,12+104*u,64+16*sin(PI*u)*sin(7*u+p)*s,3.8+2*sin(PI*u),white)
      }
    }
    for(let x of [12,116])oval(c,x,64,6,6,pale,sea,3)
  },[12,64])
  clip('kim-nuoc','Nghìn kim nước',kind,630,false,'Tâm mục tiêu','Dải kim nước thu về tâm. Tiếng chạm chỉ đến từ kết quả trúng đích.',(c,t,i)=>{
    const u=Math.min(1,t*1.18),r=42-33*u**3
    const size=8+14*sin(u*PI)
    for(let j=0;j<12;j++){
      const a=j*tau/12+.52*(1-u)
      const d=r+(j%2?3:0)
      const x=64+d*cos(a),y=64+d*sin(a)
      blade(c,x,y,a+PI,Math.min(size,57-d),2.4+2*(1-u),[sea,pale])
    }
    if(t>.72)spark(c,64,64,3+9*sin((t-.72)*10),ice)
  })
}
