// Hand-drawn 32px sprites. Every primitive snaps to the pixel grid.
;window.pixelIcon = (() => {
  const cache = new Map()
  const size = 32
  const ink = '#17152a', cream = '#fff3ce', white = '#fffcef'
  const gold = ['#612341','#af4620','#eb8327','#ffc733','#ffe969','#ffffbb']
  const wood = ['#45203a','#753036','#a74b2b','#d67433','#ffab53','#ffdf87']
  const steel = ['#262441','#434268','#61739a','#8ba7c5','#c8e4f0','#f4ffff']
  const red = ['#5c1640','#981939','#d72a33','#fc4a35','#ff9161','#ffd6a7']
  const jade = ['#103145','#125368','#138988','#1ac991','#69fba2','#e3ffc7']
  let pixels

  function point(c, x, y) {
    if (x >= 0 && x < size && y >= 0 && y < size) pixels[x + y * size] = c
  }
  function box(c, x, y, w, h = w) {
    for (let j = y; j < y+h; j++) for (let i = x; i < x+w; i++) point(c, i, j)
  }
  function cut(c, x1, y1, x2, y2, corner = 1) {
    for (let y = y1; y <= y2; y++) {
      const k = Math.max(0, corner-(y-y1), corner-(y2-y))
      box(c, x1+k, y, x2-x1+1-2*k, 1)
    }
  }
  function oval(c, x, y, rx, ry = rx) {
    for (let j = -ry; j <= ry; j++) {
      const k = Math.round(rx * Math.sqrt(1 - j*j/((ry+0.25)**2)))
      box(c, x-k, y+j, 2*k+1, 1)
    }
  }
  function line(c, ...xy) {
    for (let j = 2; j < xy.length; j += 2) {
      const x = xy[j-2], y = xy[j-1], dx = xy[j]-x, dy = xy[j+1]-y
      const n = Math.max(1, Math.abs(dx), Math.abs(dy))
      for (let i = 0; i <= n; i++) point(c, x + Math.round(dx*i/n), y + Math.round(dy*i/n))
    }
  }
  function poly(c, ...xy) {
    let start = size, end = 0
    for (let i = 1; i < xy.length; i += 2) {
      start = Math.min(start, xy[i])
      end = Math.max(end, xy[i])
    }
    for (let y = start; y < end; y++) {
      const intersections = []
      for (let i = 0, j = xy.length - 2; i < xy.length; j=i, i+=2) {
        const a = xy[i+1], b = xy[j+1]
        if ((a > y) !== (b > y)) intersections.push(Math.round(xy[i] + (y-a) * (xy[j]-xy[i])/(b-a)))
      }
      intersections.sort((a,b) => a-b)
      for (let i = 1; i < intersections.length; i+=2)
        box(c, intersections[i-1], y, intersections[i]-intersections[i-1]+1, 1)
    }
    line(c, ...xy, xy[0], xy[1])
  }
  // Build crisp outlines around a layer without antialiasing.
  function outline(c = ink) {
    const before = pixels.slice()
    before.forEach((v, i) => {
      if (!v) return
      const x = i % size, y = Math.floor(i/size)
      for (const [dx, dy] of [[-1,0],[1,0],[0,-1],[0,1]]) {
        if (!before[i + dx + size*dy]) point(c, x+dx, y+dy)
      }
    })
  }
  function shine(c, x, y, r = 2) {
    box(c, x-r, y, 2*r+1, 1)
    box(c, x, y-r, 1, 2*r+1)
    if (r > 2) box(c, x-1, y-1, 3)
  }
  function mirror() {
    for (let y = 0; y < size; y++) {
      const start = y * size
      pixels.splice(start, size, ...pixels.slice(start, start+size).reverse())
    }
  }

  function coin() {
    const [rim, deep, shadow, mid, light, glow] = gold
    oval(rim, 16,17,13)
    oval(deep, 16,16,13)
    box(shadow, 5,19,22,5)
    box(mid, 6,22,2,3)
    box(rim, 10,25,2,4)
    box(shadow, 14,27,3,2)
    box(rim, 19,26,2,3)
    box(shadow, 23,23,2,4)
    oval(shadow, 16,14,13,12)
    oval(light, 16,13,13,11)
    oval(mid, 16,13,12,10)
    oval(deep, 16,14,10,9)
    oval(glow, 16,15,10,8)
    oval(shadow, 16,14,10,8)
    oval(mid, 16,15,9,7)
    poly(light, 7,14,11,9,19,8,9,19)
    poly(light, 14,21,23,12,25,14,19,21)
    cut(glow,11,10,21,19)
    box(shadow,12,9,9)
    box(deep,13,10,7)
    box(ink,13,12,7,5)
    line(glow,4,12,4,10,7,6,9,5)
    box(glow,11,3,8,1)
    line(light,24,21,27,18,27,16)
    outline()
    shine(white, 7,7,3)
    shine(glow, 24,22,2)
  }

  function gem() {
    const [rim, deep, shadow, mid, light, glow] = jade
    poly(rim,2,12,8,5,23,5,29,12,16,28,15,28)
    poly(mid,2,12,8,5,23,5,29,12,16,26,15,26)
    poly(shadow,2,12,10,12,15,25)
    poly(deep,21,12,29,12,16,26)
    poly(light,10,12,15,25,16,25,21,12)
    poly(mid,15,25,16,25,21,12,17,12)
    line(glow,11,12,15,23)
    poly(glow,2,12,8,5,11,5)
    poly(light,2,12,10,12,11,5)
    poly(shadow,10,12,11,5,16,5)
    poly(glow,10,12,16,5,21,12)
    poly(mid,16,5,21,12,20,5)
    poly(light,21,12,20,5,23,5,29,12)
    poly(shadow,21,12,23,8,29,12)
    line(glow, 3,12,28,12)
    outline()
    shine(white,9,7,3)
    shine(glow,27,19,1)
  }

  function bag() {
    const [rim, deep, shadow, mid, light, glow] = wood
    cut(rim,10,1,20,10,2)
    cut(light,11,2,19,7)
    box(deep,11,4,9,3)
    box(null,13,4,5,3)
    cut(rim,5,7,25,29,4)
    cut(shadow,6,7,24,27,3)
    cut(mid,7,7,21,26,3)
    for (const x of [2,23]) {
      cut(rim,x,14,x+6,27,2)
      cut(shadow,x+1,15,x+5,25)
      box(mid,x+1,19,2,6)
      box(deep,x+1,18,5,1)
      box(light,x+1,15,4,2)
    }
    cut(rim,5,7,25,19,4)
    cut(deep,6,8,24,18,3)
    cut(mid,6,8,24,16,3)
    cut(light,7,8,22,14,3)
    box(glow,10,8,10,1)
    box(glow,8,10,4,2)
    line(shadow,22,9,23,10,23,13,21,15,9,15)
    for (const x of [8,20]) {
      box(deep,x,12,3,7)
      box(rim,x,15,3,3)
      box(gold[3],x,15,3,2)
      point(gold[5],x,15)
    }
    cut(rim,8,20,22,28)
    cut(light,9,21,21,27)
    box(mid,9,23,13,4)
    box(deep,9,23,13,1)
    box(shadow,18,24,4,3)
    box(light,10,24,2,3)
    box(rim,12,7,7,10)
    box(shadow,13,7,5,8)
    box(mid,13,7,2,7)
    cut(rim,11,11,19,19,2)
    cut(gold[2],12,12,18,18)
    cut(gold[4],12,12,18,17)
    box(deep,14,14,3)
    box(white,13,12,3,1)
    outline()
  }

  function scroll() {
    const [rim,deep,shadow,mid,light,glow] = wood
    poly(deep,6,6,25,6,24,16,25,26,5,26,7,16)
    poly(mid,7,7,24,7,23,16,24,25,6,25,8,16)
    poly(light,7,8,23,8,22,16,23,25,7,25,8,16)
    poly(glow,8,9,22,9,21,16,22,23,8,23,9,16)
    poly(cream,9,9,20,9,20,15,12,22,8,22,9,16)
    for (const [x,y] of [[4,2],[2,22]]) {
      cut(rim,x,y,x+23,y+7,2)
      cut(shadow,x+1,y+1,x+22,y+6)
      box(cream,x+3,y+1,17,2)
      box(light,x+3,y+3,17,2)
      box(mid,x+3,y+5,17,1)
      cut(deep,x+19,y,x+24,y+6,2)
      cut(glow,x+20,y+1,x+23,y+5)
      box(shadow,x+21,y+2,2,3)
      point(deep,x+22,y+3)
      box(white,x+4,y+1,10,1)
    }
    box(shadow,11,12,9,1)
    box(shadow,11,14,4,1)
    box(shadow,11,16,5,1)
    box(mid,10,19,4,1)
    poly(red[0],17,21,22,21,19,30,16,28,13,29)
    poly(red[2],18,21,21,21,18,28,17,27,14,28)
    poly(red[0],21,22,26,21,29,29,25,28,23,30)
    poly(red[3],22,22,25,21,28,28,25,27,24,28)
    cut(red[0],16,14,27,25,3)
    cut(red[1],17,15,26,24,2)
    cut(red[3],17,15,25,22,2)
    line(red[4],17,18,20,15,23,15)
    poly(gold[4],19,19,22,17,24,19,21,22)
    point(cream,21,18)
    outline()
  }

  function sword() {
    const [rim, deep, shadow, mid, light, glow] = steel
    oval(deep,6,25,5)
    oval(light,6,24,4)
    oval(shadow,6,25,4)
    oval(rim,6,25,3)
    oval(null,6,25,2)
    poly(rim,5,20,14,11,20,17,11,26)
    poly(deep,6,20,14,12,19,17,11,25)
    poly(red[1],6,20,14,12,18,16,10,24)
    for (let i = 0; i < 3; i++) {
      line(red[3],7+i*2,19-i*2,10+i*2,22-i*2)
      line(red[4],7+i*2,19-i*2,8+i*2,20-i*2)
    }
    poly(rim,8,13,12,9,22,19,18,23)
    poly(gold[2],9,13,12,10,21,19,18,22)
    line(gold[4],10,13,12,11,19,18)
    poly(rim,9,11,28,2,29,2,29,3,20,22,13,18)
    poly(mid,10,11,28,3,19,21,14,17)
    poly(glow,10,11,28,3,15,16)
    poly(deep,15,16,28,3,19,21)
    poly(shadow,16,16,28,3,19,19)
    line(light,12,11,24,5,14,13)
    line(white,13,17,28,3)
    line(light,20,19,27,5)
    outline()
    shine(white,18,8,2)
  }

  function stats() {
    function blade() {
      poly(ink,2,2,8,4,23,19,19,23,4,8)
      poly(steel[2],3,3,8,5,22,19,19,22,5,8)
      poly(steel[4],3,3,8,5,22,19,20,20)
      line(white,4,3,20,19)
      line(steel[3],5,8,19,22)
      poly(ink,19,22,22,19,29,26,26,29)
      line(red[2],21,21,27,27)
      line(red[3],22,21,27,26)
      for (let i = 0; i < 2; i++) line(gold[3],24+i*2,22+i*2,22+i*2,24+i*2)
      cut(gold[1],25,25,29,29)
      cut(gold[4],25,25,28,28)
      poly(ink,15,22,22,15,25,18,18,25)
      poly(gold[2],16,22,22,16,24,18,18,24)
      line(gold[5],17,22,22,17)
      line(gold[3],18,22,22,18)
    }
    blade()
    mirror()
    blade()
    outline()
  }

  function shop() {
    cut(wood[0],4,11,27,28)
    box(wood[1],5,12,22,14)
    box(wood[3],5,14,3,12)
    box(wood[3],24,14,3,12)
    box(wood[4],5,15,1,8)
    box(wood[4],24,15,1,8)
    box(steel[0],9,15,14,7)
    cut(gold[1],10,17,14,21)
    cut(gold[3],10,17,14,19)
    box(gold[5],11,17,2,1)
    cut(jade[2],16,18,21,22)
    cut(jade[3],16,18,21,20)
    box(jade[4],17,18,2,1)
    cut(wood[0],3,20,28,23)
    box(wood[3],4,21,24,2)
    box(wood[5],4,21,24,1)
    for(let i=5; i<27; i+=4) {
      box(wood[2],i,24,3,4)
      box(wood[3],i,24,2,3)
    }
    cut(wood[0],2,27,29,29)
    box(wood[3],3,27,26,1)
    cut(red[0],4,2,27,6,2)
    box(red[2],6,3,20,2)
    box(red[4],6,3,17,1)
    poly(ink,5,5,26,5,30,11,1,11)
    for (let i = 0; i < 7; i++) {
      const x = 2 + 4*i, top = 6 + i*3
      const [shadow,mid,light,glow] = i%2 ? [wood[2],wood[5],cream,white] : [red[1],red[2],red[3],red[4]]
      poly(light,top,5,top+2,5,x+3,11,x,11)
      line(glow,top,6,top+2,6)
      cut(wood[0],x-1,10,x+4,15,2)
      cut(shadow,x,10,x+3,14)
      box(mid,x,10,4,3)
      box(glow,x,10,4,1)
      box(light,x,11,3,2)
    }
    outline()
  }

  function pin() {
    const [rim,deep,shadow,mid,light,glow] = gold
    poly(rim,6,15,25,15,16,30,15,30)
    poly(shadow,6,15,25,15,16,28,15,28)
    cut(rim,5,2,26,22,6)
    cut(mid,5,2,26,20,6)
    poly(mid,7,17,22,18,15,27)
    cut(light,6,2,24,19,5)
    poly(mid,6,15,23,5,25,12,19,19,13,20)
    cut(glow,9,7,22,19,4)
    cut(deep,10,6,21,17,3)
    cut(null,10,8,21,17,3)
    line(glow,7,9,7,7,11,3,18,3)
    outline()
    shine(white,10,5,2)
  }

  function map() {
    poly(wood[1],2,8,11,4,20,8,29,4,29,24,20,28,11,24,2,28)
    poly(wood[5],2,8,11,4,20,8,29,4,29,23,20,27,11,23,2,27)
    poly(cream,2,8,11,4,11,23,2,27)
    poly(cream,20,8,29,4,29,23,20,27)
    poly('#98cb58',4,10,11,7,20,11,27,7,27,21,20,24,11,20,4,23)
    poly('#61a452',11,7,20,11,20,24,11,20)
    poly('#3497b8',4,13,8,13,11,15,16,15,17,19,21,20,27,15,27,19,21,23,14,20,14,18,10,18,7,16,4,16)
    line('#81f0fa',4,14,7,14,11,17,15,17,16,20,21,22,27,17)
    line('#5b973c',4,20,7,18,10,19)
    line('#5b973c',6,11,9,9,10,9)
    oval(wood[1],21,18,3,1)
    poly(red[0],14,10,28,10,21,19)
    cut(red[0],14,2,28,14,4)
    cut(red[2],15,2,27,13,3)
    poly(red[3],15,10,24,12,21,17)
    cut(red[3],15,2,25,10,3)
    cut(red[5],17,4,20,5)
    oval(red[1],21,8,3)
    oval(cream,21,9,3)
    outline()
  }

  function star() {
    const [rim,deep,shadow,mid,light,glow] = steel
    const sky = '#83ffff', blue = '#489eff'
    poly(blue,1,17,8,8,14,6,8,10)
    line(sky,4,14,9,9,13,7)
    poly(blue,1,25,8,17,11,18)
    line(sky,2,24,9,18)
    poly(blue,3,30,12,21,15,22)
    line(sky,7,27,12,22)
    line(blue,15,28,22,24,25,21)
    // Four rotating blades around a hollow center.
    function blade(c,...coords) {
      for(let turn=0;turn<4;turn++) {
        poly(c,...coords)
        for(let j=0;j<coords.length;j+=2) {
          const x = coords[j]
          coords[j] = 32 - coords[j+1]
          coords[j+1] = x - 2
        }
      }
    }
    blade(rim,11,11,17,1,18,1,21,9,24,11,22,18,16,19)
    blade(mid,12,11,17,2,21,11,20,17,16,17)
    blade(deep,17,2,20,10,19,14,17,16,15,13)
    blade(shadow,17,2,19,9,17,11,16,10)
    blade(glow,12,11,17,2,15,9,12,13)
    blade(light,14,10,16,8,15,12)
    oval(rim,17,15,5)
    oval(light,17,15,4)
    oval(shadow,17,14,3)
    oval(null,17,15,2)
    outline()
    shine(white,22,10,2)
  }

  function fire() {
    const ember = '#b91530', flame = '#ff3817', orange = '#ff7a0b', yellow = '#ffcf26', light = '#fff67d'
    oval(ember,12,19,11)
    poly(ember,1,18,5,11,7,15,12,7,14,10,28,1,26,9,30,7,25,17,30,15,24,23,17,29)
    oval(flame,12,19,10)
    poly(flame,2,17,5,13,5,17,12,8,10,14,27,2,23,13,29,9,21,20,28,17,20,25,10,28)
    oval(orange,12,20,9)
    poly(orange,3,19,8,13,8,16,16,8,14,13,25,5,19,16,24,14,17,22,25,20,17,26,7,25)
    oval(yellow,12,20,8)
    poly(yellow,5,17,11,12,10,15,21,8,16,15,20,14,17,20,21,19,17,24,8,25)
    oval(light,11,20,6)
    poly(light,9,16,14,12,12,16,17,14,14,19,17,20,12,23)
    oval(white,11,20,4)
    line(white,11,20,15,16)
    line(flame,3,9,6,6)
    line(yellow,11,5,15,2)
    line(orange,24,26,28,23)
    box(yellow,29,12,2)
    box(orange,7,6,2)
    box(orange,20,28,2)
    outline('#711439')
    shine(white,7,15,1)
  }

  function bolt() {
    const deep='#1a40cf', blue='#108aff', mid='#25eaff', glow='#9cffff'
    line(blue,3,12,8,6,11,7,16,2)
    line(mid,2,12,7,6,10,7,15,2)
    line(blue,17,29,22,23,25,24,29,17)
    line(mid,16,29,22,22,25,23,29,17)
    poly(deep,17,2,29,2,19,12,27,11,6,30,11,19,4,21)
    poly(blue,18,2,28,2,17,13,26,12,6,30,12,18,4,20)
    poly(mid,19,2,27,2,16,14,25,13,7,29,14,17,6,19)
    poly(glow,20,3,25,3,15,15,22,14,8,28,15,17,8,18)
    poly(white,20,3,24,3,14,15,21,15,10,25,16,16,10,17)
    shine(mid,26,8,2)
    shine(blue,6,25,2)
    outline('#142386')
    shine(white,6,25,1)
    shine(white,26,8,1)
    shine(white,14,14,2)
  }

  function dash() {
    const deep='#4c24ad', blue='#8741fa', mid='#c477ff', light='#f4acff'
    poly(deep,2,28,15,16,7,18,30,2,23,13,28,11,21,20,9,28,15,21)
    poly(blue,2,28,16,16,9,18,30,2,20,16,27,12,20,20,9,28,16,19)
    poly(mid,3,27,21,12,12,16,30,2,18,18,24,15,11,26,17,18)
    poly(light,4,26,25,9,16,14,30,2,15,19)
    poly(white,5,26,30,2,18,16)
    poly(blue,1,18,7,12,25,2,11,11)
    poly(mid,2,17,11,9,23,3)
    line(white,6,14,12,9,17,6)
    poly(blue,14,30,25,21,30,15,26,22)
    line(light,16,29,25,21,30,15)
    box(mid,6,8,2)
    box(mid,24,26,2)
    outline('#35176f')
    shine(white,21,11,3)
    shine(light,10,22,1)
  }

  function wind() {
    const [,deep,shadow,mid,light,glow] = jade
    poly(shadow,1,15,6,9,13,5,23,3,17,6,15,9,7,12)
    poly(light,2,14,8,8,18,5,13,8)
    poly(shadow,2,27,10,16,18,11,26,4,27,10,24,17,18,22,7,25)
    poly(mid,3,26,10,16,19,11,26,4,25,12,21,18,14,22)
    poly(light,3,26,13,15,21,10,26,4,23,14,15,20,9,22)
    poly(glow,4,25,13,16,22,10,25,6,22,13,14,19)
    line(white,5,24,15,16,22,11,24,8)
    poly(mid,7,28,16,25,24,20,30,12,27,20,21,25,14,28)
    line(glow,10,28,20,24,26,19,29,14)
    line(light,4,19,7,16)
    box(mid,19,28,2)
    box(mid,10,2,2)
    outline(deep)
    shine(white,17,14,3)
    shine(glow,8,9,1)
  }

  function water() {
    const deep='#142880',blue='#1256d3',mid='#008bed',light='#2acfff',glow='#a0ffff'
    poly(deep,1,24,7,21,12,11,16,7,21,5,27,8,29,12,23,11,20,15,21,19,25,23,30,21,27,26,20,29,10,29)
    poly(blue,1,24,8,20,13,10,19,7,23,10,18,14,19,20,24,24,29,22,25,26,16,28,7,27)
    poly(mid,2,24,7,21,13,10,19,7,24,8,17,14,17,20,21,25,14,23,10,26)
    poly(light,2,24,7,20,12,10,18,6,23,6,27,8,29,12,24,11,21,13,22,10,17,12,11,21,6,24)
    line(light,15,16,14,20,16,24)
    line(light,19,21,25,24,29,22)
    line(mid,11,27,17,26,21,27)
    poly(glow,3,23,9,16,10,11,14,7,13,5,18,5,24,4,29,8,30,12,27,10,27,14,24,11,19,9,15,10,13,13,12,12,10,18)
    line(white,6,20,11,13,11,11,15,8,15,6,19,6,21,5,24,5,29,8)
    line(white,17,6,21,8,18,10)
    box(glow,6,10,2)
    box(light,9,5,2)
    box(white,24,18,2)
    line(glow,23,22,26,21,28,18,29,18)
    line(glow,11,24,13,23,15,24)
    outline('#0e2054')
    shine(white,23,6,2)
  }

  function earth() {
    const rim='#4a2038',deep='#7b3535',shadow='#bc5a2b',mid='#e9953b',light='#ffd255',glow='#fff5a4'
    function rock(x,y,w,h) {
      cut(rim,x,y,x+w,y+h,2)
      cut(deep,x+1,y+1,x+w-1,y+h-1)
      cut(shadow,x+1,y+1,x+w-2,y+h-2)
      poly(mid,x+1,y+3,x+3,y+1,x+w-2,y+1,x+w-4,y+4,x+1,y+h-2)
      line(light,x+1,y+4,x+1,y+2,x+3,y+1,x+w-2,y+1)
      line(glow,x+3,y+1,x+5,y+1)
      line(deep,x+w-2,y+h-1,x+w-4,y+h-3,x+w-3,y+h-4)
      point(light,x+3,y+4)
    }
    rock(6,5,11,8)
    rock(17,4,9,9)
    rock(2,13,10,8)
    rock(12,13,17,8)
    rock(5,21,12,7)
    rock(17,21,10,7)
    poly(rim,2,28,6,22,11,22,15,18,21,21,23,24,27,24,30,28)
    poly(shadow,3,27,6,23,11,23,15,19,21,22,23,26,26,24,29,27)
    poly(mid,10,24,15,19,20,21,18,24)
    line(glow,12,22,15,19,19,21)
    line(light,4,26,7,23,10,23)
    line(deep,18,24,16,27)
    line(deep,10,24,12,27)
    box(mid,28,8,3)
    box(light,28,8,2,1)
    box(mid,2,6,2)
    line(light,9,3,13,2)
    outline()
    shine(white,9,6,2)
  }

  function clone() {
    const shadow='#a42e26',golden='#ffa32a',flame='#ff681b',glow='#ffdf64'
    for (let i=0; i<2; i++) {
      poly(flame,1,26,1,20,5,17,3,12,4,8,1,6,6,6,4,3,10,5,13,3,13,7,15,9,14,17,12,18,15,21,14,28)
      poly(glow,1,25,2,19,6,17,4,13,5,9,2,7,7,7,6,4,10,6,13,4,12,8,15,10,13,16,10,18,14,21,14,26)
      poly(shadow,2,25,3,20,7,18,5,14,6,10,9,8,13,10,12,16,10,18,13,22,13,26)
      poly(wood[0],2,25,4,20,9,18,7,16,6,12,13,12,12,16,10,18,13,21,13,26)
      line(cream,5,11,12,11)
      line(golden,6,12,13,12)
      line(white,7,13,9,14)
      line(golden,5,17,11,18,13,17)
      line(flame,5,18,9,19,12,19)
      line(golden,2,23,4,20,6,20)
      poly(flame,1,25,6,27,11,26,14,23,14,27,8,29)
      line(glow,2,26,7,28,12,26)
      mirror()
    }
    outline('#5c1633')
    shine(white,15,19,2)
  }

  function log() {
    const [rim,deep,shadow,mid,light,glow] = wood
    poly(rim,4,19,17,3,26,6,29,13,15,29,7,28)
    poly(shadow,5,19,18,3,25,6,28,13,14,28,7,27)
    poly(mid,5,19,17,3,23,5,9,23)
    poly(deep,11,25,27,9,28,13,15,28)
    line(light,6,19,17,5,21,3)
    line(deep,9,21,17,11,17,9,20,6)
    line(light,12,19,22,7)
    line(mid,16,24,22,16,22,14,26,10)
    oval(rim,22,8,7,6)
    oval(light,22,8,6,5)
    oval(glow,22,7,5,4)
    oval(mid,22,8,4,3)
    oval(light,22,8,3,2)
    box(shadow,21,7,2,2)
    line(white,17,5,20,3,24,3)
    poly(rim,7,14,9,11,17,13,22,19,19,24,14,18)
    poly(red[2],8,14,10,12,16,14,21,19,19,22,14,17)
    line(red[4],9,13,14,14,19,18)
    poly(red[1],11,13,3,11,1,7,5,9,9,8,12,11)
    line(red[3],2,8,5,10,9,9,12,11)
    cut(red[1],8,11,13,15)
    cut(red[3],9,11,12,14)
    box(red[5],10,11,2,1)
    outline()
  }

  function potion() {
    const [rim, deep, shadow, mid, light, glow] = steel
    cut(wood[0],11,1,20,9)
    box(wood[3],12,2,8,5)
    box(wood[5],12,2,7,1)
    box(wood[1],17,3,3,3)
    box(wood[2],13,3,2,2)
    cut(shadow,5,10,26,29,6)
    cut(light,6,10,25,28,5)
    box(shadow,10,7,12,7)
    box(light,11,7,8,6)
    box(glow,12,8,2,5)
    cut(deep,8,5,23,9)
    cut(light,9,5,22,8)
    box(glow,10,5,9,2)
    box(shadow,19,6,3,3)
    cut(red[0],7,13,24,27,4)
    cut(red[1],7,13,23,26,4)
    cut(red[2],7,13,21,25,4)
    cut(red[3],8,14,18,23,3)
    cut(red[4],9,13,22,15)
    line(red[5],11,13,20,13)
    box(red[3],16,23,4,2)
    box(red[4],10,22,3,2)
    line(glow,6,20,6,17,9,14)
    line(light,24,17,24,21,22,23)
    box(white,14,17,3,7)
    box(white,12,19,7,3)
    outline()
    shine(white,9,16,2)
  }

  function vest() {
    const [rim, deep, shadow, mid, light, glow] = ['#10233b','#174154','#2e7881','#48a38b','#9fdb9f','#d3ffba']
    poly(rim,9,2,22,2,24,6,28,8,26,12,26,17,28,18,26,28,22,29,9,29,5,28,3,18,5,17,5,12,3,8,7,6)
    cut(shadow,6,7,25,27,2)
    cut(deep,7,3,24,11,3)
    box(steel[0],10,3,12,8)
    box(ink,12,4,8,7)
    for (let i=0; i<2; i++) {
      poly(deep,4,9,9,6,10,10,14,12,14,27,6,26,4,18,7,17,7,12)
      poly(mid,4,9,8,7,14,12,14,22,8,21,8,13)
      line(light,5,9,7,8,11,10)
      poly(shadow,7,6,9,3,10,3,10,6,14,10,14,12,8,10)
      line(light,8,5,9,4,9,6,13,10)
      for (const x of [6,11]) {
        cut(rim,x-1,13,x+3,23)
        cut(shadow,x-1,13,x+2,21)
        box(mid,x,15,2,6)
        box(light,x,14,2,1)
        box(deep,x-1,16,4,1)
        point(glow,x,18)
      }
      box(shadow,6,24,8,2)
      box(mid,7,24,6,1)
      mirror()
    }
    box(ink,15,11,2,17)
    box(deep,16,11,1,17)
    box(gold[2],14,12,3,3)
    box(gold[4],14,12,2,2)
    outline()
  }

  function boots() {
    const [rim, deep, shadow, mid, light, glow] = steel
    function boot(x,y) {
      poly(ink,x+2,y,x+12,y,x+12,y+12,x+17,y+15,x+17,y+20,x+14,y+21,x,y+21,x,y+15,x+2,y+12)
      cut(rim,x+3,y+1,x+11,y+18)
      cut(deep,x+1,y+15,x+16,y+20,2)
      box(shadow,x+3,y+15,9,3)
      box(mid,x+2,y+17,12,2)
      box(deep,x+4,y+2,5,13)
      box(shadow,x+5,y+2,2,11)
      cut(shadow,x+1,y,x+13,y+4)
      box(mid,x+2,y+1,10,2)
      box(light,x+3,y+1,4,1)
      poly(ink,x+2,y+9,x+12,y+5,x+12,y+9,x+2,y+13)
      poly(red[1],x+2,y+10,x+12,y+6,x+12,y+8,x+2,y+12)
      line(red[3],x+2,y+10,x+11,y+6)
      cut(gold[1],x+8,y+6,x+12,y+10)
      box(gold[3],x+9,y+7,3,3)
      box(gold[5],x+9,y+7,2,1)
      line(rim,x+10,y+13,x+15,y+16)
      line(light,x+9,y+14,x+13,y+16)
      box(rim,x+1,y+18,16,2)
      box(shadow,x+1,y+18,14,1)
    }
    boot(12,3)
    outline()
    boot(2,8)
    outline()
  }

  function headband() {
    const [rim, deep, shadow, mid, light, glow] = steel
    poly(red[0],5,13,1,2,6,5,10,12,19,4,17,9,11,14)
    poly(red[3],5,11,2,3,5,6,9,12,15,7,11,13)
    cut(rim,2,11,29,25,3)
    cut(deep,2,10,29,23,3)
    poly(shadow,3,11,9,10,4,15,2,15)
    poly(shadow,24,19,29,15,29,19,25,23)
    cut(ink,5,9,26,24,3)
    cut(shadow,6,10,25,23,2)
    cut(light,6,10,25,21,2)
    poly(mid,6,19,15,10,20,10,9,21,7,21)
    poly(glow,8,20,18,10,20,10,9,21)
    poly(glow,19,21,24,16,24,17,20,21)
    for (const x of [8,23]) {
      for (const y of [13,18]) {
        box(deep,x-1,y,2,2)
        point(white,x-1,y)
      }
    }
    poly(deep,11,17,16,12,20,16,15,21)
    poly(light,14,17,16,15,17,16,15,18)
    outline()
    shine(white,23,11,2)
  }

  // Utility glyphs use chunkier strokes for readability at 16–24px.
  function sound(muted = false) {
    cut(cream,2,11,9,20)
    poly(cream,6,11,14,4,15,4,15,27,14,27,6,20)
    if (muted) {
      for(let i=0;i<9;i++) {
        box(cream,19+i,10+i,3,4)
        box(cream,27-i,10+i,3,4)
      }
    } else {
      for (const [x, y, r] of [[18,10,2],[23,5,4]]) {
        for (let i = 0; i < r; i++) {
          box(cream,x+i,y+i,3,4)
          box(cream,x+i,28-y-i,3,4)
        }
        box(cream,x+r,y+r,3,32-2*(y+r))
      }
    }
  }
  function fullscreen(exit = false) {
    for(const x of [3,18]) for(const y of [3,18]) {
      box(cream,x+((x>3)!==exit ? 7 : 0),y,4,11)
      box(cream,x,y+((y>3)!==exit ? 7 : 0),11,4)
    }
  }
  function settings() {
    cut(cream,12,1,19,30)
    cut(cream,1,12,30,19)
    poly(cream,3,8,8,3,28,23,23,28)
    poly(cream,3,23,23,3,28,8,8,28)
    cut(cream,6,6,25,25,6)
    cut(null,11,11,20,20,3)
  }
  function close() {
    for(let i=0;i<17;i++) {
      box(cream,5+i,5+i,5)
      box(cream,21-i,5+i,5)
    }
  }
  function right() {
    poly(cream,6,11,17,11,17,4,29,16,17,27,17,20,6,20)
  }
  function up() {
    poly(cream,4,16,16,4,27,16,20,16,20,27,11,27,11,16)
  }
  function auto() {
    cut(cream,3,4,28,27,7)
    cut(null,7,8,24,23,5)
    box(null,1,1,9,14)
    box(null,22,17,9,14)
    poly(cream,1,8,12,1,12,14)
    poly(cream,30,23,19,17,19,30)
  }
  function chat() {
    cut(cream,2,4,29,23,4)
    poly(cream,8,21,16,21,8,29)
    for (const x of [7,14,21]) box(null,x,12,4)
  }

  const sprites = {
    coin, gem, bag, scroll, stats, shop, map, pin, sword, star, fire, bolt, dash, potion, vest, boots, headband,
    wind, water, earth, clone, wood: log,
    sound, mute: () => sound(true), fullscreen, exitfull: () => fullscreen(true), settings, close, up, right, auto, chat
  }
  return function pixelIcon(name) {
    if (cache.has(name)) return cache.get(name)
    if (!Object.hasOwn(sprites, name)) return ''
    pixels = new Array(size * size).fill(null)
    sprites[name]()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')
    pixels.forEach((color,i) => {
      if (color) {
        ctx.fillStyle = color
        ctx.fillRect(i % size, Math.floor(i/size), 1, 1)
      }
    })
    const url = canvas.toDataURL()
    cache.set(name, url)
    pixels = null
    return url
  }
})();
