const {chromium}=require('playwright'), fs=require('fs');
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1700,height:900}});
 page.on('console',c=>console.log(c.text()));
 page.on('pageerror',e=>console.log('Error',e));
 const src=fs.readFileSync('game/enemies.js','utf8');
 await page.setContent('<html><body style="margin:0;background:#a4c990"><canvas width=1700 height=900></canvas></body></html>');
 await page.addScriptTag({content:src+(src.includes('window.drawEnemy')?'':'function bandit(){} function tengu(){} function oni(){} function wraith(){} '+fs.readFileSync('scratch/enemies-end','utf8'))});
 await page.evaluate(()=>{
 const ctx=document.querySelector('canvas').getContext('2d');
 const h={dummy:48,boar:39,bandit:46,tengu:48,wolf:43,oni:60,wraith:58};
 Object.keys(h).forEach((kind,i)=>{
 for(let j=0;j<4;j++){
 let x=210+(i%4)*420,y=210+Math.floor(i/4)*220;
 if(j===1) y+=440;
 if(j===2) y+=880;
 if(j===3) y+=1320;
 ctx.fillStyle='#547864'; ctx.fillRect(x-210,y,420,2);
 drawEnemy(ctx,kind,x,y,(h[kind]+2)*3.2,j===1?-1:1,j?0.15:0,['idle','attack','move','hurt'][j]);
 }
 });
 });
 await page.screenshot({path:'scratch/enemy-view.png'});
 await browser.close();
})();
