const fs=require('fs'),assert=require('assert');
const source=['data','game','tick'].map(n=>fs.readFileSync('ban-thu/'+n+'.js','utf8')).join('\n');
eval(source+'\n('+main.toString()+')()');
function main(){
global.audioGame={sfx(){},setBattle(){}};
global.document={querySelector:()=>({animate(){}})};
global.notice=global.updateHUD=()=>{};
global.jump=()=>{if(hero.jumps<2){hero.jumps++;hero.vy=790}};
let gateCount=0;
global.gate=()=>gateCount++;
let panel='';
global.showPanel=id=>{freeze=true;panel=id};
global.closePanel=()=>{freeze=false;panel=''};
let seed=7;
Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
function step(t) {
 for(let i=0;i<t*60&&!freeze;i++){now+=1/60;real+=1/60;tick(1/60)}
}
p.stage=2;moveZone(1);
step(10);assert.equal(p.hp,120);
held.add('right');step(.5);assert.equal(hero.walk,true);assert(Math.abs(hero.x-351)<1);
held.clear();jump();step(.4);assert(hero.y>165);jump();step(.4);assert(hero.y>330);step(.74);assert.equal(hero.y,0);
hero.focus=enemies[1];goTo(750,'strike');step(4);assert.equal(p.done,1);assert.equal(hero.job,'');
moveZone(1);goTo(1310,'gate');step(5);assert.equal(gateCount,1);
moveZone(1,900,true);step(60);assert.equal(panel,'lost');revive();assert.equal(p.hp,hpMax());assert.equal(p.zone,1);
startSide(1);step(50);assert.equal(panel,'lost');revive();assert.equal(side.id,1);assert.equal(limit,40);
side=null;p.stage=7;p.done=0;limit=0;moveZone(3);hero.x=drops[0].x;step(.1);assert.equal(drops.length,2);moveZone(3);questRoute();step(4);assert.equal(panel,'reward');
closePanel();p.stage=9;p.done=0;p.lv=8;p.hp=hpMax();moveZone(4);p.levels=p.levels.map(()=>1);
for(const id of [0,1,2,3,4,5,6,7,8,9,10]){
 hero.x=830;if(id===5)p.hp-=20;p.mp=mpMax();cd.fill(0);hero.attack=0;hero.job='';useTech(id);step(.35);assert(cd[id]>0||id===0,'technique failed '+id);
}
step(4);assert(shots.length<2);
console.log('PASS movement, jumps, gate, click-targeting, death, revive, timed failure, collect, reload and 11 ability slots')
}
