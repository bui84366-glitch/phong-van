// Hiệu ứng cho từng chất liệu, dùng chung bộ xuất khung 128 px của dung.cjs.
module.exports = ({clip, oval, poly, arc, line, glow, around, spark, sweep, phase, ink, gold, white, sea, teal, pale, ice, navy, mud, sand, lilac, violet}) => {
  const {sin, cos, PI} = Math, tau=2*PI
  const at='Tâm mục tiêu', kind='Vật liệu', honey='#ffe299', slate='#555271', steel='#94b7ce'
  function grain(c,x,y,r){
    poly(c,honey,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]],mud,1.5)
  }
  clip('khien-cat','Khiên cát',kind,1080,true,'Trước người','Mặt cong và hạt rơi. Lật về phía cần đỡ.',(c,t,i)=>{
    const p=phase(i)
    for(let j=0;j<3;j++){
      const pts=[]
      for(let k=0;k<=20;k++){
        const u=k/20
        pts.push([33+j*6+49*sin(PI*u)**.63+3*sin(p+8*u+j),115-102*u])
      }
      for(let k=20;k>=0;k--){
        const u=k/20
        pts.push([30+j*6+27*sin(PI*u)+2*sin(p+8*u+j),115-102*u])
      }
      poly(c,[mud,sand,honey][j],pts,j?mud:ink,j?2:4)
    }
    for(let j=0;j<20;j++){
      const u=((i+j*5)%12)/12
      grain(c,43+56*sin(PI*u)+sin(j*6.7)*9,14+99*u,1.5+j%3*.5)
    }
    for(let n=0;n<5;n++){
      const y=36+n*13+sin(p+n)*3
      const x=37+39*sin(PI*(y-13)/102)
      line(c,sand,2,[[x-4,y-6],[x+6,y],[x,y+4]])
      oval(c,x+9,y+2,1.6,1.6,mud,null)
    }
    line(c,mud,3,[[25,115],[77,115]])
  })
  clip('vo-da','Vỏ đá',kind,1200,true,'Thân người','Hai lớp vảy đá ôm vai và tay. Khoảng giữa dành cho nhân vật.',(c,t,i)=>{
    for(const s of [-1,1]) around(c,64,63,0,()=>{
      c.scale(s,1)
      for(let j=0;j<4;j++){
        const x=21+j*4,y=-28+j*18+2*sin(phase(i)+j)
        around(c,x,y,-.29,()=>{
          poly(c,slate,[[-10,-12],[2,-16],[14,-7],[13,10],[3,16],[-11,7]],ink,4)
          poly(c,'#b6a4a0',[[-10,-12],[2,-16],[14,-7],[1,-1],[-11,7]],null)
          poly(c,'#f3d39f',[[-9,-11],[2,-16],[11,-8],[0,-10]],null)
          line(c,ink,2,[[0,-1],[4,4],[-1,6],[3,14]])
          if((i+3*j)%12<4)line(c,gold,2,[[-9,-9],[1,-13],[8,-9]])
        })
      }
    })
    for(let j=0;j<8;j++)grain(c,64+(j%2?1:-1)*(23+20*sin(1+j)),90+19*sin(phase(i)+j),2)
  })
  clip('guong-bang','Gương băng',kind,1440,true,at,'Bốn tinh thể cạnh vát, tâm trống. Phản quang lần lượt, không chớp toàn màn.',(c,t,i)=>{
    for(const s of [-1,1]) for(const j of [0,1]){
      const a=phase(i)+j*PI+(s===1?0:PI*.5)
      around(c,64+s*(j?37:25),j?80+3*sin(a):39+3*sin(a),s*(j?.18:-.24),()=>{
        poly(c,ice,[[-13,-19],[0,-27],[13,-19],[13,17],[0,27],[-13,18]],navy,4)
        poly(c,sea,[[-9,-15],[1,-21],[9,-15],[9,14],[0,20],[-9,13]],white,2)
        poly(c,'#7be5fd',[[-8,-14],[1,-20],[7,-15],[-8,6]],null)
        line(c,pale,2,[[-6,7+7*sin(a)],[6,-4+7*sin(a)]])
        if(cos(a)>.1)spark(c,7,-10+7*sin(a),2+5*cos(a),white)
      })
    }
  })
  clip('nguc-nuoc','Ngục nước',kind,1100,true,at,'Khối tròn bao ngoài, bọt nổi trong màng. Dừng ngay khi thoát.',(c,t,i)=>{
    const p=phase(i)
    oval(c,64,64,48+1.5*sin(p),49-1.5*sin(p),'#2688cd4c',navy,7)
    arc(c,64,64,48+1.5*sin(p),49-1.5*sin(p),0,tau,4,ice,null)
    for(let j=0;j<3;j++)sweep(c,64,64,43,43,j*tau/3+.2*sin(p),j*tau/3+1.75+.2*sin(p),7,[sea,teal,pale])
    for(let j=0;j<9;j++){
      const u=((i+j*7)%12)/12
      const x=64+(j%2?1:-1)*(16+12*sin(PI*u)+4*sin(p+j))
      oval(c,x,94-u*60,2+2*sin(u*PI),2+2*sin(u*PI),ice,navy,1.5)
      oval(c,x-1,93-u*60,1,1,white,null)
    }
    arc(c,64,64,39,38,3.8,4.62,4,white,null)
  })
  clip('cau-bo','Cầu bọ',kind,1320,true,at,'Bọ có cánh bay ngược chiều trên hai vòng, chừa khoảng giữa để nhận ra đích.',(c,t,i)=>{
    const p=phase(i)
    for(let j=0;j<34;j++){
      const a=j*2.4+p*(j%2?1:-1)
      const r=33+11*cos(j*2.1)+2*sin(a*3)
      around(c,64+cos(a)*r,64+sin(a)*r,a,()=>{
        const h=2+3*(1+cos(3*p+j))/2
        for(const s of [-1,1])oval(c,4*s,0,h,3,'#b4fcb9',ink,1.6)
        oval(c,0,0,3.5,5,ink,navy,1)
        line(c,'#c8e953',1.5,[[-2,-1],[1,-2]])
      })
    }
  })
  clip('xich-phong','Xích phong ấn',kind,570,false,at,'Mắt xích thu dần từ hai phía, móc vàng chốt lại ở tâm.',(c,t)=>{
    const u=Math.min(1,t*1.26),a=1-(1-u)**3
    for(let s of [-1,1]){
      for(let j=0;j<=6;j++){
        const x=64+s*(45-(j*7)*a),y=64+s*(30-5*j)+8*sin(t*PI+j*.75)*(1-a)
        around(c,x,y,.58,()=>{
          oval(c,0,0,8,j%2?3:6,'#2d3549',ink,3)
          oval(c,0,0,7,j%2?2:5,'#2d3549',steel,2)
          line(c,white,1.5,[[-5,-2],[1,-3]])
        })
      }
      arc(c,64+s*(39-34*a),64,10,14,s>0?-1.7:1.48,s>0?1.7:4.7,5,gold)
    }
    if(t>.58)spark(c,64,64,3+10*sin((t-.58)*7),white)
  })
}
