const fs=require('fs');
const source=['data','game','tick'].map(n=>fs.readFileSync('ban-thu/'+n+'.js','utf8')).join('\n');
eval(source+'\n('+main.toString()+')()');
function main(){
global.audioGame={sfx(){},setBattle(){}};
global.document={querySelector:()=>({animate(){}})};
global.notice=global.gate=global.updateHUD=()=>{};
global.jump=()=>{if(hero.jumps<2){hero.jumps++;hero.vy=790}};
let panel='';
global.showPanel=id=>{freeze=true;panel=id};
global.closePanel=()=>{freeze=false;panel=''};
let seed=7;
Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
let dt=1/60;
function run(count=90) {
 let time=0,min=p.hp,sh=null;
 while(!freeze&&time<count){
   now+=dt;real+=dt;time+=dt;
   tick(dt);
   if(isNaN(hero.x)||isNaN(hero.y)||isNaN(p.mp)) throw Error('NaN');
   min=Math.min(p.hp,min);
   if(panel==='choose'){p.element=2;advance();showPanel('reward')}
 }
 console.log([mission()?.title||'none',panel,p.lv,progress(),Math.round(time*10)/10+'s',min+'/'+hpMax(),Math.round(p.mp),Math.round(hero.x)]);
 if(!freeze) console.log(hero,enemies,drops);
 return panel;
}
for(let i=0;i<12;i++){
 questRoute();
 if(run()!=='reward') throw Error('not complete');
 nextMission();
}
for(let i=0;i<11;i++){
 startSide(i);
 questRoute();
 if(run()!=='reward') throw Error('not complete');
 nextMission();
}
dt=.04;
for(let i of [1,6]){
 startSide(i);questRoute();
 if(run()!=='reward') throw Error('not complete');
 nextMission();
}
}
