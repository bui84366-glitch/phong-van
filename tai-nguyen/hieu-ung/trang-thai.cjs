// Biểu tượng trạng thái của Phong Vân. Lưới 32 × 32, mỗi ô là 4 × 4 điểm ảnh.
// Tốc độ bên dưới chỉ điều khiển hình. Dừng hiển thị khi trạng thái kết thúc.
module.exports = function (clip) {
  const ink = '#211935', white = '#fffde7', gold = '#ffcf42', aqua = '#62f9ff'
  const tau = Math.PI * 2, { cos, sin, round, abs, floor } = Math

  function status(code, label, period, note, paint, loop = true) {
    clip('tt-' + code, label, 'Trạng thái', period, loop, 'Trên đầu', note, (ctx, t, i) => {
      const px = Array(1024).fill(null)
      function dot(x,y,c) {
        x = round(x); y = round(y)
        if (x < 2 || y < 2 || x > 29 || y > 29) throw Error(code+' ngoài biên '+x+','+y)
        px[32*y+x] = c
      }
      function box(x,y,w,h,c) {
        for (let a=0; a<h; a++) for (let b=0; b<w; b++) dot(x+b,y+a,c)
      }
      function oval(x,y,w,h,c) {
        for (let a=-h; a<=h; a++) for (let b=-w; b<=w; b++)
          if ((a/h)**2+(b/w)**2 <= 1.06) dot(x+b,y+a,c)
      }
      function line(points,c,r=0) {
        for (let k=2; k<points.length; k+=2) {
          const x=points[k-2], y=points[k-1], dx=points[k]-x, dy=points[k+1]-y
          const n=Math.max(1,abs(dx),abs(dy))
          for (let j=0; j<=n; j++) box(x+dx*j/n-r,y+dy*j/n-r,2*r+1,2*r+1,c)
        }
      }
      function poly(points,c) {
        for (let y=2; y<30; y++) {
          const edges=[]
          for (let a=0,b=points.length-2; a<points.length; b=a,a+=2) {
            const x1=points[a],y1=points[a+1],x2=points[b],y2=points[b+1]
            if ((y1>y)!==(y2>y)) edges.push(x1+(x2-x1)*(y-y1)/(y2-y1))
          }
          edges.sort((a,b)=>a-b)
          for (let a=1; a<edges.length; a+=2)
            for (let x=Math.ceil(edges[a-1]); x<=edges[a]; x++) dot(x,y,c)
        }
        line([...points,points[0],points[1]],c)
      }
      function glint(x,y,c,r=1) {
        line([x-r,y,x+r,y],c); line([x,y-r,x,y+r],c); dot(x,y,white)
      }
      paint({dot,box,oval,line,poly,glint},i,tau*i/12)
      // Viền khép kín quanh hình và các hạt rời. Giữ nguyên kênh alpha ngoài viền.
      for (let p=33; p<991; p++) {
        const c = px[p] || ((px[p-1] || px[p+1] || px[p-32] || px[p+32]) ? ink : null)
        if (c) { ctx.fillStyle = c; ctx.fillRect(4*(p%32),4*floor(p/32),4,4) }
      }
    })
  }

  status('chay','Cháy',840,'Lửa bốc lên, tàn lửa tách khỏi ngọn.',({poly,oval,glint},i,a)=>{
    const x=round(15+sin(a)*2), tip=round(4+cos(2*a))
    poly([7,22,6,17,7,12,10,16,12,10,x,tip,x+5,10,20,15,24,11,25,17,24,23,20,27,12,27],'#c52845')
    poly([7,19,9,15,11,19,14,12,x+1,tip+3,19,13,19,19,23,15,23,21,19,26,13,26,9,24],'#ff621d')
    poly([10,22,12,18,13,20,16,12+round(sin(a)),18,18,19,21,21,19,20,24,17,27,13,26],gold)
    oval(15,24,2,2,white); poly([14,23,16,19,17,24],white)
    glint(8+round(cos(a)),16-i,'#ff9931')
    glint(23+round(sin(a)),9-floor(((i+5)%12)/2),'#ff9931')
  })

  status('cham','Chậm',1440,'Cát chảy qua eo đồng hồ, báo di chuyển chậm.',({poly,box,line,dot,glint},i,a)=>{
    poly([8,7,23,7,22,11,17,15,17,17,22,21,23,25,8,25,9,21,14,17,14,15,9,11],'#3266a9')
    poly([10,8,21,8,20,11,16,15,16,17,21,22,21,24,10,24,10,22,15,17,15,15,11,11],'#a6f5ff')
    const z=round((1-cos(a))/1.35)
    poly([11+z,10+z,20-z,10+z,16,14,15,14],'#007ebc')
    poly([10,23,15,21-z,16,21-z,21,23],'#0087cb')
    for(let k=0;k<2;k++) dot(15+k,15+((i+3*k)%6),'#19bbe3')
    for(const y of [4,24]) {
      box(7,y,18,4,ink); box(8,y+1,16,2,'#da7735'); box(8,y+1,14,1,gold); box(9,y+1,4,1,white)
    }
    line([9,8,10,11,13,14],white); line([10,21,12,19],white)
    glint(i<6?25:6,i<6?9+i:23-(i-6),aqua)
  })

  status('te','Tê',720,'Tia sét gãy khúc với hai nhánh điện nhỏ.',({poly,line,glint},i,a)=>{
    const x=round(cos(a))
    poly([15+x,4,24+x,4,17,13,23,13,9-x,28,13,18,7,18],'#ee7224')
    poly([15+x,4,23+x,4,15,14,21,14,11-x,25,15,16,9,16],'#ffe443')
    line([15+x,5,20+x,5,14,12],white); line([11,15,17,15,14,19],white)
    line([7,6,4,10,8,9,5,14],aqua)
    line([25,17,22,22,26,20,23,25],aqua)
    glint(6+round(sin(a)),5+i%6,'#ffcf44')
    glint(25+round(cos(a)),25-i%6,'#ffcf44')
  })

  status('troi','Trói',1080,'Hai sợi dây siết chéo, nút thắt ở giữa.',({poly,line,box,oval,dot},i,a)=>{
    const dy=round(1.5*sin(a)), dark='#783339'
    for (const k of [-1,1]) {
      const rope=[5,16-8*k+dy,10,16-5*k,21,16+5*k,26,16+8*k-dy]
      line(rope,ink,3); line(rope,dark,2); line(rope,'#ed9643',1)
      for (let j=5; j<28; j+=3) {
        const y=round(16+(j-16)*k*.7+dy*(16-j)/12)
        line([j-1,y+k,j+1,y-k],dark)
        line([j-1,y,j,y-k],gold)
      }
    }
    oval(16,16,6,6,ink); oval(16,16,5,5,dark)
    for(let j=0;j<3;j++) {
      line([13+j*3,13,12+j*3,18],'#d23845',1)
      line([13+j*3,12,12+j*3,15],'#ff9872')
    }
    line([12,19,19,19,20,15],'#a62140')
    dot(12+i%9,14,white)
    for(const s of [-1,1]) {
      const y=16+s*(11-round(cos(a)))
      line([12,y,16,y-s*2,20,y],gold)
    }
  })

  status('choang','Choáng',1080,'Ba sao vàng xoay thành vành quanh đầu.',({oval,poly,line,dot},i,a)=>{
    const arc=[]
    for(let k=0;k<=48;k++) arc.push(round(15.5+11*cos(tau*k/48)),round(16+6*sin(tau*k/48)))
    line(arc,'#bc5932',1); line(arc,'#ffe04b')
    const stars=[a,a+tau/3,a+tau*2/3].sort((u,v)=>sin(u)-sin(v))
    for(const b of stars) {
      const x=round(15.5+8*cos(b)),y=round(16+8*sin(b))
      const shape=[x,y-4,x+1,y-1,x+4,y-1,x+2,y+1,x+3,y+4,x,y+2,x-3,y+4,x-2,y+1,x-4,y-1,x-1,y-1]
      line([...shape,x,y-4],ink,1); poly(shape,b===a?'#ff7934':'#ffac21')
      poly([x,y-3,x+1,y,x+2,y,x,y+1,x-2,y+2,x-1,y,x-3,y-1,x-1,y-1],'#fff37f')
      dot(x,y-1,white)
    }
  })

  status('doc','Độc',1200,'Đầu lâu tím và bọt độc nổi lên hai bên.',({oval,box,poly,dot},i,a)=>{
    const y=15+round(sin(a))
    oval(16,y,10,9,'#7735b7'); oval(15,y-1,9,8,'#c672ee')
    oval(15,y-2,8,6,'#f3c5ff')
    box(10,y+4,12,6,'#7e44be'); box(11,y+5,9,4,'#d78cfa')
    box(13,y+7,1,4,ink); box(17,y+7,1,4,ink)
    for (const x of [11,20]) {
      oval(x,y+1,3,3,ink); box(x-1,y+1,2,2,'#bbf567')
    }
    poly([15,y+3,16,y+3,17,y+5,14,y+5],ink)
    box(12,y-6,5,1,white); box(11,y-5,2,1,white)
    for (const s of [-1,1]) {
      const j=(i+(s+1)*3)%12, x=s<0?5:26, py=15-j
      oval(x,py,1+j%2,1+j%2,'#8ce760'); dot(x,py-1,white)
    }
  })

  status('mu','Mù',1120,'Mắt bị gạch chéo, đường chéo luôn còn khi giảm hiệu ứng.',({poly,oval,line,box,glint},i,a)=>{
    const x=round(15+2*sin(a))
    poly([3,16,8,10,13,8,19,8,24,11,28,16,23,21,19,23,12,23,7,20],'#483a70')
    poly([4,16,10,11,15,10,20,11,26,16,20,20,14,21,9,19],'#c1d8ff')
    poly([5,16,11,12,19,12,23,15,17,18,9,18],white)
    oval(x,15,6,6,ink); oval(x,15,5,5,'#5b75da'); oval(x,15,3,3,'#1b2241')
    box(x-3,12,3,2,white)
    line([6,26,25,5],ink,2); line([6,26,25,5],'#dc2944',1)
    line([5,26,24,5],'#ff926e'); glint(7+round(17*i/11),24-round(18*i/11),gold)
  })

  status('hat','Hất văng',360,'Hai mũi tên theo hướng hất. Lật khi bị hất sang trái.',({poly,line,box},i,a)=>{
    const x=3+round(i*.5)
    for (let k=0;k<3;k++) {
      const u=(i+k*4)%12, y=11+5*k
      line([x+2,y,2+round(u/4),y],aqua)
    }
    for (let k=0;k<2;k++) {
      const b=x+k*8
      const p=[b,7,b+4,7,b+11,16,b+4,25,b,25,b+6,16]
      line([...p,b,7],ink,1); poly(p,k?'#ff782b':'#079bcc')
      line([b+1,8,b+3,8,b+9,16,b+3,23,b+1,23,b+7,16,b+1,8],k?gold:aqua)
      line([b+1,8,b+3,8,b+6,12],white)
    }
    for(let k=0;k<2;k++)box(3+(i+k*6)%12,5+22*k,2,1,k?gold:white)
  },false)

  status('hut','Hút chakra',960,'Các đốm chakra màu lam bị kéo vào miệng hút tím.',({oval,poly,line,dot},i,a)=>{
    const r=round(sin(a))
    poly([12,5,9,12,9,18,13,26,8,24,4,20,3,15,5,9],'#6736b9')
    line([11,6,8,12,8,18,12,25],'#e282ff')
    oval(10,16,5,6,'#9c45d9'); oval(11,16,4,5,ink); oval(11,16,2,2,'#44198a')
    for(const k of [-1,1])line([13,16,18,16+4*k,23,16+5*k],'#68ddfb')
    line([13,16,25,16],white)
    for(const k of [-1,0,1]){
      const j=(i+4*(k+1))%12, x=27-round(16*j/11), y=16+k*round((1-j/11)**2*10)
      const radius=j<5?2:1
      oval(x,y,radius,radius,'#2193ed'); dot(x,y,aqua); dot(x,y-1,white)
    }
    poly([23,14,23,11,17,16,23,21,23,18,27+r,18,27+r,14],'#2382c3')
    line([23,12,18,16,23,19],aqua); line([20,16,26+r,16],white)
  })

  status('ao','Rối trí',1140,'Vòng xoắn hồng đảo hướng nhìn, hai đốm sáng chạy ngoài mép.',({line,glint},i,a)=>{
    const p=[]
    for (let j=0;j<=84;j++){
      const r=1+j/8, b=a+j*.158
      p.push(round(15.5+r*cos(b)),round(15.5+r*sin(b)))
    }
    line(p,'#902879',1); line(p,'#ff99ed')
    line(p.slice(0,38),'#fff3c0')
    for (const b of [a+.6,a+3.74]) glint(15.5+11*cos(b),15.5+11*sin(b),gold,1)
  })

  status('lun','Lún',1200,'Mũi tên hướng xuống, đất nứt và bùn dâng quanh chân.',({poly,box,oval,line,dot},i,a)=>{
    const y=5+round((1-cos(a))*2)
    poly([12,y-2,19,y-2,19,y+4,23,y+4,16,y+11,8,y+4,12,y+4],'#c85429')
    poly([13,y-2,18,y-2,18,y+5,21,y+5,16,y+9,10,y+5,13,y+5],gold)
    line([14,y-1,14,y+5,12,y+5,15,y+8],white)
    oval(16,23,13,4,'#8d4b39'); oval(16,22,11,3,'#fca447'); oval(16,21,9,2,'#563041')
    line([9,22,12,25,16,24,20,26,23,24],'#6a353b')
    line([5,22,8,23,10,22],'#ffdd77')
    for (const d of [-1,1]){
      const j=(i+(d+1)*3)%12, x=15+d*(7+round(5*j/11)),py=20-round(sin(j*Math.PI/11)*5)
      box(x,py,2,2,'#bf733f'); dot(x,py,'#ffcd65')
    }
  })
}
