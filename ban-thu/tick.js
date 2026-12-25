'use strict';

// All times below are simulation seconds. Menus pause the clock, including
// countdowns, incoming attacks, skill cooldowns and jumps.
const tick = (() => {
  const heroTimers = ['inv','hit','attack','comboTime','shield','clone','leap','shieldCd'];
  const toward = (x,dest,step) => x + clamp(dest - x, -step, step);
  const decay = (value,dt) => Math.max(0,value-dt);

  function timers(dt){
    if(hero.clone>0 && hero.clone<=dt) sfx("vanish");
    for(const key of heroTimers) hero[key]=decay(hero[key],dt);
    for(let i=0;i<cd.length;i++) cd[i]=decay(cd[i],dt);
    shake=decay(shake,dt*34);
    blink=decay(blink,dt*2.6);
    for(const f of fx){
      f.life-=dt;
      if(f.type==='particle'){ f.x+=f.vx*dt; f.vy-=560*dt }
      if(f.vy) f.y+=f.vy*dt;
    }
    if(fx.length) fx=fx.filter(f=>f.life>0);
    if(lastAttack>0){
      lastAttack=decay(lastAttack,dt);
      if(!lastAttack&&ready()) showPanel('reward');
    }
  }

  function collectSeals(){
    if(!drops.length) return;
    const h=hero;
    if(side?.rule==='echo'){
      const high=drops.find(d=>d.y===214);
      if(high) high.y=326;
    }
    if(h.job==='collect'){
      const goal=drops.find(d=>d.x===h.target)||drops[0];
      h.target=goal.x;
      if(within(goal.x,92)&&goal.y>h.y+118){
        if(!h.jumps || (h.jumps===1&&h.vy<200)) jump();
      }
    }
    for(const d of drops){
      if(!within(d.x,44)||h.y>d.y+18||h.y+118<d.y) continue;
      drops=drops.filter(other=>other!==d);
      burst(d.x,d.y,'#72f9ff',24);
      sfx('coin');
      if(h.job==='collect'&&drops.length) h.target=drops[0].x;
      advance();
      break;
    }
  }

  function autoStrike(target){
    // Keep movement, substitutions and potions under the player's control.
    if(!target||!within(target.x,123)||hero.y>145||hero.attack>0) return;
    if(!hero.shieldCd && side?.rule!=='prison'){
      const ids=p.slots.filter(id=>![0,4,5,10].includes(id)&&!cd[id]&&p.mp>=techniques[id][3]
        &&(side?.rule!=='peace'||id===1));
      if(ids.length){
        const id=ids.includes(p.element)?p.element:ids[ids.length-1];
        useTech(id);
        hero.shieldCd=2;
        return;
      }
    }
    useTech(0);
  }

  function moveHero(dt){
    const h=hero;
    const dir=Number(held.has('right'))-Number(held.has('left'));
    if(dir){ active=true;auto=false;resetTarget() }
    const speed=348*(has(2)?1.25:1)*(side?.rule==='snow'?.65:1);
    const step=speed*dt;
    let dest=h.target, target;
    if(auto||h.job==='strike'){
      target=!auto&&h.focus?.hp>0&&enemies.includes(h.focus)?h.focus:nearest();
      if(target){
        const direction=Math.sign(target.x-h.x)||h.dir;
        dest=within(target.x,97)?h.x:target.x-87*direction;
        h.dir=direction;
        if(!auto) h.focus=target;
      }else{
        dest=null;
        if(!auto) resetTarget();
      }
    }
    if(dir) dest=h.x+step*dir;
    h.walk=false;
    if(dest!==null){
      const end=clamp(dest,45,WIDTH-45);
      const dx=toward(h.x,end,step)-h.x;
      if(dx){
        h.x+=dx;
        h.dir=Math.sign(dx);
        h.walk=true;
        if(!h.y && !h.vy && Math.floor(h.run*4)!==Math.floor((h.run+dt)*4)) sfx('step');
        h.run+=dt;
      }
      if(Math.abs(h.x-end)<.01&&!target&&h.job!=='collect'&&!dir){
        const job=h.job;
        resetTarget();
        if(job==='talk') return speak();
        if(job==='gate') return gate();
      }
    }
    if(h.y>0||h.vy!==0){
      h.y+=h.vy*dt-875*dt*dt;
      h.vy-=1750*dt;
      if(h.y<=0){
        h.y=h.vy=h.jumps=0;
        sfx('land');
        burst(h.x,2,'#e8c896',5);
      }
    }
    collectSeals();
    if(ready()&&lastAttack) return;
    if(auto) autoStrike(target);
    else if(held.has('strike')||h.job==='strike'&&target&&within(target.x,123)) useTech(0);
  }

  function allies(dt){
    const h=hero;
    const followDir=h.x<167?-1:h.x>WIDTH-167?1:h.dir;
    const petDest=h.x-followDir*87, friendDest=h.x-followDir*170;
    petX+= (petDest-petX)*(1-Math.exp(-7*dt));
    friendX+= (friendDest-friendX)*(1-Math.exp(-5*dt));
    if(!active||!p.zone||ready()) return;
    if(petActive()&&p.stage>=8){
      petCd=decay(petCd,dt);
      if(!petCd&&p.hp<hpMax()){
        const bonus=Math.min(hpMax()-p.hp,Math.ceil(hpMax()*.09));
        p.hp+=bonus;
        popup(h.x,h.y+128,'+'+bonus,'#8dffa2');
        burst(petX,25,'#7affae');burst(h.x,h.y+50,'#7affae');sfx('heal');
        petCd=7;
      }
    }
    const e=nearest();
    if(!e) return;
    if(companion()&&side?.rule!=='peace'){
      friendCd=decay(friendCd,dt);
      if(!friendCd&&within(e.x,600)){
        friendCd=side?.rule==='team'?.83:1.66;
        throwShot(1,friendX,Math.sign(e.x-friendX)||h.dir,power()*.83);
        shots[shots.length-1].y=68;
      }
    }
    if(h.clone>0){
      h.cloneCd=decay(h.cloneCd||0,dt);
      if(!h.cloneCd&&within(e.x,178)){
        h.cloneCd=.49;
        effect('slash',e.x,60,.17,{dir:h.dir,color:'#ffcc5e'});
        impact(e,strength(9)*.65,9,true);
      }
    }
  }

  function fly(dt){
    for(const shot of shots){
      shot.age+=dt;
      if(shot.age<=0) continue;
      const x0=shot.x;
      shot.x+=shot.dir*(shot.id===1?835:650)*Math.min(dt,shot.age);
      for(const e of enemies){
        // A moving projectile hits each foe once, even on a slow frame.
        if(!e.hp||shot.seen.has(e)||shot.y>e.h+46) continue;
        if(e.x<Math.min(x0,shot.x)-34||e.x>Math.max(x0,shot.x)+34) continue;
        shot.seen.add(e);
        if(shot.id===2){
          shot.exploded=true;
          sfx('burst');
          burst(e.x,shot.y,'#ff7924',34);
          burst(e.x,shot.y,'#ffde51',18);
          for(const a of enemies) if(Math.abs(e.x-a.x)<185) impact(a,shot.dmg,2);
          break;
        }
        impact(e,shot.dmg,shot.id);
      }
    }
    if(shots.length) shots=shots.filter(s=>!s.exploded&&s.x>0&&s.x<WIDTH&&s.age<2.5);
  }

  function enemiesStep(dt){
    for(const e of enemies){
      e.hurt=decay(e.hurt,dt);
      if(!e.hp){e.dead=decay(e.dead,dt);continue}
      if(e.type==='dummy'||!active||ready()) continue;
      if(side?.rule==='mirror'&&!e.arrived){
        e.arrived=true;
        e.x=[141,1194,338][e.ix];
        burst(e.x,56,'#ac6dff');
      }
      e.walk=false;
      e.stun=decay(e.stun,dt);
      e.attack=decay(e.attack,dt);
      e.delay=decay(e.delay,dt);
      if(e.stun||e.attack) continue;
      if(e.wind){
        e.wind=decay(e.wind,dt);
        if(!e.wind){
          e.attack=.25;
          e.delay=e.boss?(e.hp<e.max*.5?.48:.83):1.18;
          effect('slash',e.aim,54,.23,{dir:e.dir,color:'#ff6d46'});
          burst(e.aim,7,'#ff552f',e.boss?28:10);
          sfx('slash');
          if(within(e.aim,e.boss?148:76)) hurt(e);
          if(freeze) return;
        }
        continue;
      }
      const dx=hero.x-e.x;
      e.dir=Math.sign(dx)||e.dir;
      const distance=Math.abs(dx);
      const reach=e.type==='wraith'?490:e.boss?191:133;
      if(distance<=reach&&!e.delay){
        sfx('warn');
        e.wind=e.boss?.76:.50;
        e.aim=hero.x;
        continue;
      }
      const stand=e.boss?104:60+(e.ix%3)*28;
      if(distance>stand+1){
        e.x=toward(e.x,hero.x-e.dir*stand,e.speed*dt);
        e.walk=true;
      }
    }
    // Wait until the last corpse has faded before starting a fresh wave.
    if(enemies.length&&!ready()&&enemies.every(e=>!e.hp&&!e.dead)){
      spawn();
      for(const e of enemies){
        if(within(e.x,185)) e.x=hero.x>WIDTH/2?255:WIDTH-255;
        burst(e.x,54,'#c8d3ff',13);
      }
    }
  }

  return function tick(dt){
    timers(dt);
    if(freeze) return;
    if(limit>0&&!ready()){
      limit=decay(limit,dt);
      if(!limit){ lose(); return }
    }
    if(side?.rule==='stones') p.mp=Math.min(p.mp,limit*mpMax()/40);
    else if(side?.rule==='prison') p.mp=0;
    else p.mp=Math.min(mpMax(),p.mp+dt*(p.zone?6:13));
    moveHero(dt);
    if(freeze) return;
    allies(dt);
    fly(dt);
    enemiesStep(dt);
  };
})();
