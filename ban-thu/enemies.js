// Original sprites. All poses are rasterized on a tiny integer grid and cached.
(() => {
  "use strict";
  const W = 144, H = 80, top = 10;
  const cache = new Map();
  const heights = { dummy: 48, boar: 39, bandit: 46, tengu: 48, wolf: 43, oni: 60, wraith: 58 };
  const ink = 0x1b1425, night = 0x302339, white = 0xfff7e1;
  let raster, ox, oy, sign;
  const color = c => (0xff000000 | (c << 16 & 0xff0000) | c & 0xff00 | c >>> 16) >>> 0;
  function place(x, y, d, draw) {
    const x0 = ox, y0 = oy;
    ox += x * sign; oy += y; sign *= d;
    draw();
    ox = x0; oy = y0; sign *= d;
  }
  function r(c,x,y,w=1,h=1) {
    let k = ox + sign*x + (oy+y)*W - (sign<0 ? w-1 : 0);
    const b=color(c);
    for(let i=0;i<h;i++,k+=W) raster.fill(b,k,k+w);
  }
  function e(c,x,y,rx,ry=rx) {
    for(let i=-ry;i<=ry;i++) {
      const dx = Math.round(rx*Math.sqrt(1-i*i/(ry+0.3)**2));
      r(c,x-dx,y+i,2*dx+1);
    }
  }
  function l(c,...a) {
    for(let i=2;i<a.length;i+=2) {
      const x0=a[i-2], y0=a[i-1], dx=a[i]-x0, dy=a[i+1]-y0;
      const n=Math.max(1,Math.abs(dx),Math.abs(dy));
      for(let f=0;f<=n;f++) r(c,x0+Math.round(f*dx/n),y0+Math.round(f*dy/n));
    }
  }
  function p(c,...a) {
    const n=a.length, xs=[];
    let first=H, last=-H;
    for(let i=1;i<n;i+=2) { first=Math.min(first,a[i]); last=Math.max(last,a[i]); }
    for(let y=first;y<=last;y++) {
      xs.length=0;
      for(let i=0,j=n-2;i<n;j=i,i+=2) {
        const y1=a[i+1],y2=a[j+1];
        if((y1>y)!==(y2>y)) xs.push(Math.round(a[i]+(a[j]-a[i])*(y-y1)/(y2-y1)));
      }
      xs.sort((a,b)=>a-b);
      for(let i=0;i<xs.length;i+=2) r(c,xs[i],y,xs[i+1]-xs[i]+1);
    }
    l(c,...a,a[0],a[1]);
  }

  const bark=0x522535, grain=0x844036, cedar=0xb7653e, oak=0xdd9052, pine=0xffc775, straw=0xffdf91;
  const crimson=0x8d1d3d, red=0xe32e36, scarlet=0xff5d39;
  function sash(x,y,w,dy,wave,c0=crimson,c1=red,c2=scarlet) {
    place(x,y,1,()=>{
      p(c0,0,0,-6,dy,-w+4,dy+wave,-w,dy+wave-1,-w+4,dy+wave+3,-6,dy+4,0,2);
      p(c1,0,0,-6,dy,-w+4,dy+wave,-w,dy+wave-1,-w+5,dy+wave+1,-7,dy+2);
      l(c2,-5,dy,-w+4,dy+wave);
      e(c0,0,1,3,3); e(c1,-1,0,2,2); r(c2,-2,-1,2);
    });
  }
  function dummy({wave,hurt}) {
    const dx=hurt? -2:0;
    // Saw-cut stand, bound in straw rope.
    p(bark,-4,32,4,32,4,43,8,46,8,47,-9,47,-9,46,-5,43);
    r(grain,-3,34,6,11); r(cedar,-1,37,3,8); r(oak,1,41,1,4);
    p(grain,-8,46,-4,43,-2,43,-4,46);
    p(cedar,3,43,6,46,4,46);
    l(bark,-1,43,-2,46);
    function rope(x,y,w) {
      r(bark,x-1,y-1,w+2,5); r(cedar,x,y,w,3); r(straw,x,y,w);
      for(let i=1;i<w-1;i+=3) {
        l(grain,x+i+1,y,x+i,y+2); l(pine,x+i+2,y,x+i+1,y+2);
        r(white,x+i,y);
      }
      r(grain,x,y+2,2); r(grain,x+w-2,y+2,2);
    }
    rope(-5,38,11);
    place(dx,0,1,()=>{
      for(const d of [-1,1]) place(0,d===-1?4:0,d,()=>{
        p(bark,6,16,17,13,18,11,20,11,21,14,20,19,8,24);
        p(grain,8,17,17,14,20,15,19,18,8,22);
        p(cedar,8,17,17,14,19,15,9,19);
        l(oak,9,17,17,14);
        l(bark,15,18,18,17);
        l(pine,18,13,19,12,20,14);
        p(bark,11,15,14,13,16,20,13,22);
        p(oak,12,15,14,14,15,20,13,21);
        l(straw,12,15,13,18); l(grain,14,16,14,18);
      });
      p(bark,-7,2,-4,0,5,0,8,2,8,14,10,18,10,31,8,35,-8,35,-10,31,-10,18,-7,14);
      r(grain,-6,2,13,16); r(cedar,-4,2,10,13); r(oak,1,3,4,12);
      e(oak,0,2,6,2); e(straw,0,2,5,1); r(grain,-3,2,6); r(oak,-2,2,3);
      r(bark,-6,8,13,2); r(bark,-4,10,1,4); r(grain,2,9,1,3); r(pine,4,10,1,4);
      sash(-8,5,16,-3,wave);
      p(crimson,-8,6,-14,10,-19,10+wave,-15,13+wave,-9,11);
      p(red,-9,7,-14,10,-18,10+wave,-14,11+wave);
      p(crimson,-8,4,7,4,8,5,8,9,0,10,-8,9);
      p(red,-8,4,3,5,7,4,7,7,-6,8); l(scarlet,-5,4,4,5,7,4);
      r(0xffbb68,1,6,3); r(white,2,5,1,3);
      r(grain,-9,17,19,14);
      for(let i=-8;i<=8;i+=2) {
        r(cedar,i,17,1,15); r(i<0?grain:oak,i+1,17,1,16);
        r(oak,i,34,1,2+Math.abs(i%3)); r(pine,i,34);
      }
      rope(-9,14,19); rope(-10,30,21);
      e(ink,0,24,10); e(bark,0,23,10); e(oak,0,23,9);
      e(crimson,0,23,8); e(red,0,22,8,7); e(0xf7c68a,0,23,6);
      e(white,0,22,6,5); e(crimson,0,23,4);
      e(red,0,22,4,3); e(white,0,23,2); r(crimson,0,23);
      r(0xff9372,-5,17,3); r(0xff9372,-6,18); r(scarlet,0,20,2);
    });
  }
  function paw(x,y,d,bend,shadow,mid,light,nail) {
    place(x,y,1,()=>{
      p(ink,-4,-12,4,-12,d+2,-4,d+4,0,d-3,0,d-4,-4);
      p(shadow,-3,-11,3,-11,d+1,-5,d+2,-1,d-2,-1,d-3,-5);
      if(!bend) return;
      p(mid,-2,-10,3,-10,d+1,-4,d-1,-4);
      p(light,2,-9,3,-9,d+1,-5,d,-5);
      l(nail,d+2,-2,d+3,-1); r(nail,d,-2,1,2);
    });
  }
  function boar({step,bob,strike,hurt,move,wave}) {
    const bristle=0x4e2634, fur=0x824133, tawny=0xbf6238, mane=0xe79045;
    const dy = bob + (strike?1:0);
    const leg = (x,d,z) => paw(x,37-(move&&step*d>0?3:0),d*step,z,night,fur,tawny,0xcca888);
    leg(-10,-1,false); leg(11,1,false);
    place(strike?3:0,dy,1,()=>{
      l(bristle,-19,15,-24,14,-25,11,-24,9,-22,9,-22,11,-27,11,-29,7);
      p(tawny,-27,11,-30,9,-29,6,-27,7);
      e(bristle,-4,20,19,13);
      e(fur,-6,18,16,11); e(tawny,-8,16,13,8);
      p(bristle,-23,14,-18,9,-19,7,-15,7,-12,4,-8,5,-7,3,0,5,6,16,-11,13);
      l(mane,-21,14,-17,11,-12,10,-10,11,-6,10);
      p(fur,-22,21,-17,15,-16,20,-11,14,-13,22,-9,20,-11,26,-17,27);
      p(bristle,-19,21,-17,19,-17,23,-14,22,-15,27,-19,28);
      p(mane,-18,13,-15,12,-17,16); p(mane,-13,12,-10,11,-13,17);
      p(ink,-4,30,0,34,3,32,8,35,9,31,13,31,5,25);
    });
    leg(-15,1,true); leg(3,-1,true);
    place(strike?5+wave:hurt?-3:0,dy+(strike?2:0),1,()=>{
      // Windswept, spiky mane.
      p(night,4,30,-3,32,-2,28,-7,29,-5,23,-9,21,-6,17,-12,10,-6,10,-11,4,-2,5,-4,0,7,3,12,2,17,7,17,19);
      p(bristle,4,28,-2,30,1,25,-5,27,-3,22,-7,21,-3,17,-9,11,-3,12,-8,5,1,7,-1,2,9,5,12,3,15,7,15,18);
      p(fur,-7,5,2,7,0,3,10,6,8,9,3,11,-2,9);
      p(tawny,-6,5,4,7,1,3,11,6,4,9);
      p(bristle,10,11,20,4,20,10,17,14);
      p(0xe37854,15,10,19,6,18,11);
      e(bristle,10,19,12,12); e(fur,11,16,10,9);
      p(tawny,4,10,9,6,15,6,19,10,22,17,13,17,9,14);
      p(mane,10,8,15,7,18,10,17,12,14,10,11,12);
      l(pine,10,8,14,7,16,8);
      p(ink,2,17,-5,11,-6,7,1,8,6,12);
      p(tawny,1,16,-4,11,-4,8,2,10,4,12);
      p(0xee8967,2,15,-2,10,2,12);
      p(bristle,-1,18,6,15,14,20,9,26,3,25,0,28,2,23,-3,24);
      p(fur,0,19,6,16,10,21,3,21);
      p(ink,5,12,10,16,17,18,16,22,11,22,7,19);
      if(!hurt) {
        p(white,9,16,15,19,14,21,11,20); r(red,13,18,2,3); r(ink,14,19);
      }
      l(mane,5,11,10,14,15,16); l(pine,7,12,11,14);
      p(0x4f2631,11,26,22,24,21,29,17,31,12,30);
      p(ink,11,26,23,24,21,28,14,29);
      r(0xf85a4c,16,27,4,2);
      p(oak,20,23,26,20,27,15,29,21,26,25,21,27);
      p(white,21,24,27,20,28,17,28,21,25,24);
      e(bark,22,21,6,5); e(0xe3715c,22,20,5,4);
      p(0xffab7b,17,19,19,16,24,16,26,18,21,17);
      r(bark,20,19,2,3); r(bark,25,19,2,3); r(0xffd396,18,17,2);
      p(ink,17,26,12,30,7,29,4,25,4,21,9,25,13,25);
      p(0xd69572,16,26,12,29,8,28,5,25,5,22,9,25,13,25);
      p(white,15,26,10,28,7,26,5,22,9,25,13,25);
    });
  }

  function wolf({phase,step,bob,strike,hurt,move}) {
    const deep=0x242358, dark=0x3d4194, sky=0x487ded, ice=0x3af4ff, snow=0xbffaff;
    const dy=bob+(strike?4:0);
    const leg=(x,d,z) => paw(x,41-(move&&d*step>0?4:0),d*step,z,deep,dark,sky,ice);
    leg(-8,1,false); leg(10,-1,false);
    place(0,dy,1,()=>{
      const f=Math.round(Math.sin(phase)*2);
      p(deep,-12,22,-20,24,-30,22,-37,14+f,-33,14+f,-39,4+f,-31,9+f,-26,9,-20,16,-12,15);
      p(sky,-14,22,-21,23,-30,21,-34,16+f,-31,17+f,-38,5+f,-31,10+f,-26,10,-20,17,-13,16);
      p(ice,-18,21,-26,19,-30,16+f,-37,6+f,-31,10+f,-27,10,-23,15,-27,14);
      l(snow,-36,7+f,-30,11+f,-27,11,-25,13);
      p(dark,-28,21,-16,20,-13,23,-24,22);
      e(deep,-3,23,17,9); e(dark,-4,21,16,8);
      p(sky,-20,20,-17,15,-13,13,-1,13,5,9,7,18,-7,21,-13,18);
      l(ice,-18,16,-14,14,-1,14,4,11);
      p(deep,-4,26,2,30,10,26,8,31,12,33,8,33,7,36,1,33);
      p(ice,-12,23,-9,19,-4,21,-1,18,-3,24,-8,22,-12,25);
    });
    leg(-15,-1,true); leg(5,1,true);
    place(strike?5+Math.round(3*Math.sin(phase)):hurt?-3:0,dy,1,()=>{
      p(deep,10,7,7,-1,14,3,18,8,21,18,15,27,11,33,7,29,2,31,2,27,-3,26,0,23,-6,22,-2,19,-7,16,0,13,-5,9,1,9,-2,4);
      p(dark,10,7,8,1,13,5,18,12,16,23,11,31,8,27,4,30,5,26,0,26,5,21,-4,22,2,19,-4,16,4,14,-3,10,4,11,0,6);
      p(sky,5,7,10,8,12,22,6,27,7,21,1,22,5,18,-2,16,6,14,0,11,7,11);
      p(ice,4,7,10,9,8,12,1,11,5,10);
      p(ice,-1,16,7,14,4,17);
      p(sky,10,16,17,6,20,0,21,9,19,17);
      p(ice,17,9,20,3,19,10);
      e(dark,15,16,10,9);
      p(sky,8,12,14,7,20,8,24,12,25,17,30,18,23,22,10,19);
      l(ice,12,10,16,8,20,9,22,11);
      p(ice,10,20,3,16,8,17,2,3,10,6,15,16,10,18);
      p(deep,10,15,5,6,10,8,13,14);
      p(sky,10,15,8,10,11,11);
      p(snow,24,16,31,17,28,21,20,22,13,27,10,30,11,25,6,26,10,21,5,19,14,17);
      p(ice,13,24,9,25,12,22,8,21,14,20,20,21);
      p(ink,14,13,23,17,19,19,16,18);
      if(!hurt) { l(ice,16,15,20,17,17,17); r(white,19,17); }
      l(snow,15,11,19,13,22,15);
      p(ink,27,17,32,16,30,20,28,20); r(0x4d5087,29,17,2);
      if(strike) {
        p(deep,16,21,30,20,28,27,20,27);
        p(crimson,18,22,28,21,26,26,21,25);
        p(white,25,21,27,21,26,24);
        p(white,22,21,23,21,22,23);
        l(snow,19,27,28,27,30,25);
      } else {
        p(deep,16,21,30,20,26,24,20,24);
        p(white,25,21,27,21,26,23);
        l(snow,19,24,27,24,28,23);
      }
    });
  }

  const indigo=0x35374e, denim=0x535979, steel=0x8798b8, silver=0xceddeb;
  const brass=0xbd5832, gold=0xf8ad30, glint=0xffed8c;
  function bandit({move,step,bob,wave,hurt,strike}) {
    const dx=strike?6:move?3:hurt?-3:0;
    const dy=bob+(strike?3:0);
    for(const d of [-1,1]) place(d*5,45-(step*d>0?3:0),1,()=>{
      const sx=d*(step+2);
      p(ink,-4,-14,4,-14,sx+3,-5,sx+5,-3,sx+5,-1,sx-4,-1,sx-3,-5);
      p(indigo,-3,-13,3,-13,sx+2,-6,sx+3,-3,sx-3,-4);
      p(denim,0,-9,2,-11,sx+2,-6,sx,-6);
      r(denim,sx-3,-6,6,2); r(steel,sx,-6,3);
      l(steel,sx-2,-4,sx+1,-4); r(0xc87c5b,sx+2,-3,3,2); r(pine,sx+3,-3);
    });
    place(dx,dy,1,()=>{
      // Far arm.
      const arm=strike?9:-step;
      p(ink,2,22,10,22,13+arm,25,12+arm,31,7+arm,31,2,27);
      p(indigo,3,23,9,23,12+arm,26,11+arm,30,7+arm,29,4,26);
      r(steel,8+arm,26,3); r(denim,7+arm,28,4); r(0xc77e52,10+arm,28,2,2);
      p(ink,-9,20,7,20,9,30,10-dx,36,-12-dx,36,-8,31);
      p(indigo,-8,21,6,21,8,30,8-dx,35,-10-dx,35,-7,30);
      p(denim,-4,23,7,22,5,26,6,30,-2,31);
      p(ink,4,22,7,23,-2,31,-5,30); l(steel,4,23,-2,29);
      r(crimson,-7,30,15,3); l(red,-6,30,7,30); r(gold,0,30,4,3); r(brass,1,31,2);
      sash(-8,21,15,-5,wave);
      p(crimson,-8,22,-17,24,-20,22+wave,-18,26+wave,-12,26,-7,24);
      l(red,-8,22,-17,24,-19,23+wave);
      // Hood folds and a short steel plate.
      e(ink,0,11,12,11); e(indigo,0,11,11,10); e(denim,1,7,9,6);
      p(indigo,-11,8,-7,3,0,3,-6,6,-3,6,-10,10);
      p(steel,-6,3,0,1,6,3,0,3,-4,5);
      p(ink,-11,12,-8,9,10,8,12,16,6,21,-6,20,-10,17);
      p(0xa05341,-5,12,10,11,10,16,4,19,-5,16);
      p(0xf8b671,-3,12,9,12,8,16,3,17,-2,15);
      l(ink,-3,11,4,14,6,14,10,11);
      if(!hurt) {
        p(white,-2,13,3,15,2,16,-1,15); r(ink,1,14,2,2); r(red,2,15);
        r(white,7,15,3); r(ink,7,14,2,2); r(red,7,15);
      }
      p(night,-7,15,0,17,6,16,11,17,9,20,3,22,-4,21);
      p(indigo,0,18,6,16,10,17,9,19,5,19);
      l(denim,2,17,6,16,9,17);
      p(indigo,-11,11,-6,7,-6,17,-9,16);
      p(denim,-11,8,-7,7,8,7,10,9,-2,9,-10,12);
      p(ink,-4,6,10,5,11,10,-4,11,-5,9);
      p(steel,-3,7,9,6,10,9,-3,10);
      l(silver,-3,7,8,6); l(white,0,7,-2,9);
      l(ink,2,9,5,7); l(ink,5,9,7,7); r(denim,9,8);
      p(crimson,-10,18,-2,21,10,20,9,24,1,26,-7,24,-10,22);
      l(red,-9,19,1,22,9,21); l(scarlet,-8,20,-3,21,0,22);
      l(red,-2,24,3,24,7,22);
      // Lead hand and kunai.
      const ax=strike?13+wave*2:step-10, ay=strike?29-wave:31;
      p(ink,-8,22,-3,25,ax+3,ay,ax-2,ay+2,-12,27);
      p(indigo,-8,23,-4,26,ax+2,ay,ax-1,ay+1,-11,27);
      p(denim,-9,23,-5,25,-9,28,-11,26);
      place(ax,ay,strike?-1:1,()=>{
        p(ink,-1,-2,-8,2,-14,2,-10,-2,-5,-3);
        p(steel,-3,-1,-10,-1,-13,2,-7,1);
        l(white,-6,-1,-12,1);
        r(brass,-4,-3,2,6); r(gold,-4,-3,2,2);
        e(ink,0,0,3); e(indigo,0,0,2); r(steel,-2,-2,4); r(denim,-2,-1,4);
        r(0xd3845d,-1,1,3); r(pine,-1,1);
      });
    });
  }
  function tengu({phase,wave,hurt,strike,move}) {
    const flap = Math.round((move?10:7)*Math.cos(phase));
    place(strike?3:0,Math.round(2*Math.sin(phase)),1,()=>{
      for(const d of [-1,1]) place(0,0,d,()=>{
        // Large, separately articulated primary feathers.
        p(ink,5,19,12,13,21,9,34,5+flap,30,13+flap,26,19+flap,23,25+flap,17,30,5,31);
        for(let i=3;i>=0;i--) {
          const tx=36-3*i, ty=4+i*6+flap;
          p(ink,9,17,tx,ty,tx-3,ty+7,tx-8,ty+10,12,29);
          p(indigo,10,17,tx-1,ty+2,tx-4,ty+7,tx-9,ty+9,11,26);
          p(denim,12,21,tx-1,ty+2,tx-5,ty+6);
          l(steel,tx-5,ty+5,tx-2,ty+3);
        }
        p(ink,6,20,14,13,28,9+flap,23,18+flap,18,22,14,27,7,26);
        p(denim,6,20,14,13,26,11+flap,20,17+flap,21,17+flap,14,20,17,21,10,24);
        l(steel,12,16,16,13,25,11+flap);
        p(indigo,6,19,12,17,18,16,12,21,15,21,8,25);
        place(5,39,1,()=>{
          r(ink,-2,-3,5,6); r(brass,-1,-2,3,5);
          p(gold,1,1,5,2,5,5,3,3,-2,4,-1,1);
          l(glint,0,1,4,2);
        });
      });
      p(ink,-9,20,8,20,14,35,5,40,1,38,-5,40,-13,36);
      p(indigo,-7,21,7,21,13,34,6,39,0,36,-6,39,-11,35);
      p(denim,-2,21,7,25,9,35,1,36,-2,31);
      p(0xd3963e,-5,20,7,20,4,30,-8,35,-5,27);
      p(glint,-3,20,6,20,-2,32);
      r(crimson,-8,30,18,3); r(red,-5,30,13); r(gold,1,30,3,3);
      for(let i=-2;i<=2;i++) {
        const x=i*4,y=28-Math.abs(i)*2;
        e(ink,x,y,2); e(gold,x,y,1); r(white,x,y-1);
      }
      // Wild ivory hair, vermilion long-nosed mask.
      e(ink,0,14,13,11);
      p(steel,-10,20,-16,21,-13,16,-17,16,-12,12,-16,10,-9,6,0,3,8,6,12,13,13,24,8,21,4,26,-3,24,-11,26);
      p(white,-13,20,-10,15,-14,15,-10,11,-13,10,-7,7,1,5,10,8,10,20,6,21,-1,22,-8,24,-7,18);
      e(crimson,2,14,10,9); e(red,3,14,9,8);
      p(scarlet,-3,9,5,7,10,10,6,12,2,11);
      p(ink,-5,11,5,14,11,11,11,15,7,17,1,17,-3,15);
      if(!hurt) { l(glint,-2,13,2,15,0,15); r(gold,9,14,2,2); }
      p(white,-8,8,-3,9,3,13,-5,11);
      l(white,7,12,11,9);
      const nose=strike?25+wave:19;
      p(crimson,4,14,nose,13,nose,16,6,18,3,16);
      p(red,5,14,nose,13,nose-1,15,5,16);
      l(0xffad67,6,14,nose-1,13);
      p(ink,-2,19,10,18,8,21,2,22);
      l(white,0,19,1,21,2,19); r(white,7,19,1,2);
      p(ink,-7,5,-5,1,3,1,7,5,1,7);
      p(indigo,-5,4,-4,2,2,2,5,5,-1,6);
      r(red,-4,1,7); r(gold,-1,2,2,3);
      place(-12,strike?23:29,1,()=>{
        p(crimson,0,5,-8,1,-10,-5,-4,-2,-5,-8,1,-4,3,2);
        l(scarlet,-2,1,-8,-4); l(red,-2,1,-4,-7); l(gold,-2,2,2,8);
        e(ink,1,6,3); e(brass,1,5,2); r(gold,0,4,2);
      });
    });
  }

  function oni({strike,step,bob,wave,hurt}) {
    const plate=0x792540, maroon=0x501f35;
    const lean=strike?5:hurt?-3:0;
    function scales(x,y,n,w) {
      for(let i=n-1;i>=0;i--) {
        const u=x+i, v=y+i*4;
        r(ink,u-1,v-1,w+2,6); r(maroon,u,v,w,4);
        r(crimson,u,v,w,3); r(red,u+2,v,w-2,2); r(scarlet,u+3,v,w-4);
        r(gold,u+1,v,2,2); r(gold,u+w-3,v,2,2);
        r(glint,u+1,v); r(glint,u+w-3,v);
      }
    }
    for(const d of [-1,1]) place(10*d,59-(step*d>0?4:0),d,()=>{
      const s=step+1;
      p(ink,-7,-15,6,-15,s+5,-6,s+8,-3,s+8,-1,s-5,-1,s-4,-6);
      p(indigo,-6,-14,5,-14,s+4,-7,s+6,-3,s+6,-2,s-4,-2,s-3,-8);
      r(denim,s,-4,6,2); r(steel,s+1,-4,3);
      scales(s-5,-12,2,9); r(gold,s-3,-5,8);
    });
    place(lean,bob+(strike?3:0),1,()=>{
      p(ink,-12,25,13,25,17,45,-16,45);
      p(night,-10,28,12,27,15,44,-15,44);
      p(indigo,-15,29,6,32,14,28,10,41,-11,39);
      p(denim,-3,32,5,33,12,31,9,38,4,37);
      for(const d of [-1,1]) place(0,0,d,()=>{
        scales(6,39,3,11);
        l(gold,5,38,8,49); l(brass,4,38,7,49);
        e(ink,17,38,6); e(plate,17,37,5);
        p(red,14,35,21,35,19,38,16,38);
        scales(12,27,3,11);
        r(gold,12,26,12); r(glint,16,26,5);
        l(ink,14,38,17,36,24,37); l(night,17,38,21,37);
        l(oak,16,39,19,38,21,39);
      });
      r(ink,-12,37,25,5); r(brass,-11,38,23,3); r(gold,-10,38,21);
      p(ink,-5,39,0,35,6,39,1,45);
      p(gold,-4,39,0,36,5,39,1,44);
      p(brass,-2,39,0,37,3,39,1,42);
      r(glint,0,38,2,2);
      scales(-4,44,2,9);
      // Lacquered kabuto, golden horns and cheek guards.
      e(ink,0,17,15,14);
      e(indigo,0,16,14,12); e(denim,1,12,12,8);
      p(steel,-9,7,-2,4,5,5,9,7,3,6,-6,8);
      for(const d of [-1,1]) place(0,0,d,()=>{
        p(night,2,5,6,6,10,10,12,15,8,15,6,9);
        l(gold,5,6,9,10,10,14);
        scales(10,15,3,7);
        l(gold,10,15,13,26);
        p(ink,4,15,11,8,15,6,18,0,19,7,16,14,8,19);
        p(brass,5,15,11,9,16,6,18,2,18,8,15,13,8,18);
        p(gold,5,15,11,9,16,6,18,2,17,8,12,13,9,14);
        p(glint,9,11,16,6,18,2,16,8,11,12);
        l(white,14,8,16,6,17,4);
      });
      e(ink,1,23,12,11);
      e(plate,1,23,11,10);
      p(red,-9,17,10,16,12,22,8,25,5,32,-4,31,-6,26,-10,24);
      p(scarlet,-6,20,8,18,10,21,5,22,6,26,1,25,-3,26,-7,23);
      for(const d of [-1,1]) place(1,0,d,()=>{
        p(maroon,0,20,10,16,9,22,5,24,2,23);
        p(ink,1,21,9,18,8,22,4,23);
        if(!hurt) {
          p(gold,2,21,8,19,7,21,4,22);
          l(white,3,21,6,20);
        }
        l(0xff9461,1,19,8,16,10,16);
        l(maroon,4,25,8,23,10,23);
      });
      p(ink,-7,25,-1,27,3,27,9,24,7,29,4,31,-3,31);
      p(white,-6,25,-3,26,-3,29); p(white,8,25,5,26,5,29);
      r(white,-1,27,4); r(scarlet,-2,30,6);
      p(glint,-8,23,-6,28,-3,30,-6,30,-8,27);
      p(white,10,23,8,28,5,30,8,30,10,27);
      p(ink,-16,16,-6,11,6,11,16,15,13,18,0,16,-12,18);
      p(crimson,-14,16,-6,12,6,12,14,15,12,17,0,15,-12,17);
      l(gold,-13,16,0,14,12,16);
      p(brass,-5,12,0,5,5,12,0,17); p(gold,-4,12,0,5,4,12,0,16);
      p(white,-3,11,0,6,0,13);
      p(red,-2,12,0,9,2,12,0,14);
      // Broad curved sword in the leading hand.
      place(strike?21+wave:-16,40,1,()=>{
        if(strike) {
          const tilt=2*wave;
          p(ink,0,-3,27,tilt-3,41,tilt*2-7,36,tilt*2-1,26,tilt+2,0,3);
          p(steel,1,-2,27,tilt-2,40,tilt*2-6,35,tilt*2-1,26,tilt+1,0,2);
          p(silver,7,0,26,tilt-1,39,tilt*2-5,35,tilt*2-1,25,tilt+1,7,1);
          l(white,7,2,26,tilt+1,35,tilt*2-1,40,tilt*2-6);
          r(brass,4,-7,4,15); r(gold,5,-7,2,15); r(glint,5,-7,2,3);
        } else {
          const tip=wave-24;
          p(ink,-3,2,-19,-17,-22,tip,-16,tip+4,1,-3);
          p(steel,-3,1,-18,-17,-21,tip+1,-16,tip+5,0,-3);
          p(silver,-5,-2,-18,-17,-21,tip+1,-16,tip+6,-3,-5);
          l(white,-4,-1,-18,-17,-21,tip+1);
          p(brass,-10,0,-1,-10,2,-7,-8,3);
          l(gold,-9,0,-1,-9); l(glint,-8,1,0,-8);
          p(ink,-3,-3,0,-5,9,6,6,8);
          l(gold,5,6,7,4);
        }
        e(ink,0,0,5); e(indigo,0,0,4); r(denim,-3,-2,7,3);
        for(let i=-3;i<4;i+=2) {r(steel,i,-2,1,2);r(ink,i,1,1,2);}
        r(gold,-2,3,5);
      });
    });
  }
  function wraith({wave,bob,hurt,strike}) {
    const voidBlue=0x201535, violet=0x46236e, grape=0x753ec5, lilac=0xb475fc, flare=0xff48d8, hot=0xffb9fd;
    const glow=0x7bf5ff;
    const f=wave;
    function flame(x,y,k) {
      place(x,y,k,()=>{
        p(grape,-4,0,-6,-5,-3,-4,-3,-10,1,-14+f,1,-9+f,5,-5,4,0,0,3);
        p(lilac,-4,-4,-2,-3,-2,-9,0,-12+f,0,-6,3,-4,3,0,0,2,-3,0);
        p(flare,-2,-2,-1,-7,0,-4,2,-2,1,1,-1,1);
        p(white,-1,-1,0,-4,1,-1,0,1);
      });
    }
    place(strike?3:0,bob,1,()=>{
      // Segmented halo and a drifting mantle.
      for(const d of [-1,1]) place(0,0,d,()=>{
        p(grape,0,5,15,7,22,17,24,29,16,36,20,24,15,13,0,9);
        l(lilac,0,5,15,7,22,17,24,28);
        l(hot,12,7,15,7,18,11);
        for(let i=0;i<3;i++) {
          const x=12+i*5, y=7+i*7;
          p(violet,x,y-4,x+3,y,x,y+4,x-3,y);
          p(flare,x,y-3,x+2,y,x,y+3,x-2,y);
          r(white,x,y-1,1,3);
        }
        p(voidBlue,0,22,16,21,19,39,29,48+f,22,48+f,25,52,12,48,10,54,4,49,0,56);
        p(violet,7,29,14,27,17,40,26,47+f,19,45+f,22,50,13,46,9,40);
        p(grape,14,35,18,42,25,47+f,17,44);
        l(lilac,16,41,21,46+f);
        p(grape,4,27,12,26,14,37,7,47,5,52,3,46,6,37);
        p(violet,5,28,10,28,11,37,7,42,7,38);
        l(gold,4,28,10,36,6,46,7,48);
        l(brass,2,30,8,36,4,43);
      });
      p(ink,-3,28,4,27,3,45,0,54,-4,46);
      p(violet,-2,31,3,33,1,44,-2,47,-1,41);
      p(grape,-2,41,5,43,2,48,5,51,3,55,-4,57,0,53,-1,48,-3,47);
      p(lilac,1,45,2,48,2,50,4,52,-3,56,1,53,-2,47);
      l(hot,-2,55,2,52,1,49);
      // Crown of split horns.
      p(ink,-13,18,-12,9,-4,3,5,2,12,8,14,18,10,25,1,31,-10,26);
      p(violet,-12,17,-10,9,-4,4,4,3,10,8,13,18,8,25,-8,26);
      p(grape,-8,11,-4,5,3,4,9,11,4,9,-2,11);
      for(const d of [-1,1]) place(0,0,d,()=>{
        p(violet,4,11,14,8,17,0,19,8,11,17,5,15);
        p(grape,4,11,14,8,17,0,18,7,12,12,5,14);
        p(lilac,6,11,14,8,17,0,16,7,12,10,6,12);
        l(hot,15,6,17,0);
        p(ink,0,27,11,23,21,18,17,26,10,32);
        p(grape,3,28,11,24,20,19,16,25,9,30);
        l(gold,8,30,16,25,20,19);
      });
      // Porcelain, expressionless owl mask.
      e(voidBlue,1,17,11,10);
      p(steel,-8,10,1,14,11,9,10,20,1,28,-7,21);
      p(white,-8,10,1,14,11,9,9,19,1,25,-6,19);
      for(const d of [-1,1]) place(1,0,d,()=>{
        p(ink,1,17,8,14,7,18,3,20);
        if(!hurt) {l(flare,3,18,6,16); r(hot,4,17,2);}
        l(grape,7,19,4,22); r(lilac,6,20);
      });
      p(gold,-3,9,1,3,5,9,1,16); p(violet,-2,9,1,5,4,9,1,14);
      p(flare,-1,9,1,6,3,9,1,13); r(white,1,7,1,4);
      p(violet,-1,21,3,21,1,27);
      p(ink,0,25,6,31,0,39,-6,31);
      p(gold,0,26,5,31,0,38,-5,31);
      p(grape,0,28,4,31,0,36,-4,31);
      p(glow,0,29,2,31,0,35,-2,31); r(white,0,30,1,3);
      for(const d of [-1,1]) place(0,0,d,()=>{
        const a=strike?5+f:0;
        p(ink,12,28,17,26,24+a,33,21+a,40,10,37);
        p(violet,13,28,17,27,23+a,33,20+a,39,11,36);
        l(grape,11,32,20+a,37); l(gold,18+a,31,16+a,36);
        place(24+a,32+d*f,1,()=>{
          p(steel,-5,0,3,1,8,-3,6,2,0,4,-5,3);
          l(white,-5,0,2,1,7,-2); l(white,-3,3,2,3,6,1);
          if(strike) {
            e(grape,1,-6,8); e(flare,1,-6,6); e(hot,1,-6,4);
          }
          flame(1,-5,d);
        });
      });
    });
  }

  const painters={dummy,boar,wolf,bandit,tengu,oni,wraith};
  function render(kind,action,f) {
    ox=W/2; oy=top; sign=1;
    raster=new Uint32Array(W*H);
    const phase = f*Math.PI/4;
    const move=action==='move';
    const hurt=action==='hurt';
    const strike=action==='attack';
    painters[kind]({
      phase, move, hurt, strike,
      step:move?Math.round(4*Math.sin(phase)):0,
      bob:move?Math.round(1.5*Math.cos(2*phase)):Math.round(Math.sin(phase)),
      wave:Math.round(2*Math.sin(phase))
    });
    const out=document.createElement('canvas');
    out.width=W; out.height=H;
    const ctx=out.getContext('2d');
    const data=ctx.createImageData(W,H);
    const result = new Uint32Array(data.data.buffer);
    const contour = color(ink);
    for(let i=W;i<W*(H-1);i++) {
      if(raster[i]) result[i]=raster[i];
      else if(raster[i-1]||raster[i+1]||raster[i-W]||raster[i+W]) result[i]=contour;
    }
    ctx.putImageData(data,0,0);
    if(hurt) {
      ctx.globalCompositeOperation='source-atop';
      ctx.fillStyle='rgba(255,185,165,0.45)';
      ctx.fillRect(0,0,W,H);
    }
    return out;
  }
  window.drawEnemy=(ctx,kind,x,y,height,dir,t,action='idle')=>{
    const h=heights[kind];
    if(!h||height<=0) return;
    const frame=action==='dead'?0:Math.floor(t*(action==='idle'?8:14))&7;
    const key=kind+action+frame;
    if(!cache.has(key)) cache.set(key,render(kind,action,frame));
    const scale=height/(h+2);
    ctx.save();
    ctx.imageSmoothingEnabled=false;
    ctx.translate(Math.round(x),Math.round(y));
    ctx.scale(dir<0 ? -1 : 1, action==='dead' ? 0.34 : 1);
    ctx.drawImage(cache.get(key),Math.round(-W*scale/2),Math.round(-(h+top+1)*scale),Math.round(W*scale),Math.round(H*scale));
    ctx.restore();
  };
})();
