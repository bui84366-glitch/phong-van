const {chromium}=require('playwright');
const {writeFileSync}=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
 try {
 const page=await browser.newPage({viewport:{width:1500,height:1260}});
 page.on('console',c=>console.log(c.text()));
 page.on('pageerror',e=>console.log('Error',e));
 await page.setContent('<html><body style="margin:0;background:#a4c990"><canvas width=1500 height=1260></canvas></body></html>');
 await page.addScriptTag({path:'ban-thu/enemies.js'});
 await page.evaluate(()=>{
 const ctx=document.querySelector('canvas').getContext('2d');
 const h={dummy:48,boar:39,bandit:46,tengu:48,wolf:43,oni:60,wraith:58};
 const kinds=Object.keys(h);
 for(let i=0;i<kinds.length;i++){
 for(let j=0;j<8;j++){
 const kind=kinds[i], x=92+j*187, y=154+i*180;
 ctx.fillStyle='#547864'; ctx.fillRect(x-92,y,184,2);
 drawEnemy(ctx,kind,x,y,(h[kind]+2)*2,1,j/14,'move');
 }}
 const c=document.createElement('canvas');
 c.width=200;c.height=130;
 const t=c.getContext('2d',{willReadFrequently:true});
 function draw(test) {
 for(let kind of kinds){
 for(let action of ['idle','move','attack','hurt','dead']){
 for(let j=0;j<8;j++){
 if(test)t.clearRect(0,0,200,130);
 drawEnemy(t,kind,100,100,(h[kind]+2),-1,j/(action==='idle'?8:14),action);
 if(!test)continue;
 const data=t.getImageData(0,0,200,130).data;
 let count=0;
 for(let i=3;i<data.length;i+=4) if(data[i]) count++;
 if(count<150) throw Error(kind+' '+action+' '+j+' '+count+' px');
 }}}}
 draw(true);
 let start=performance.now();
 for(let i=0;i<100;i++)draw(false);
 console.log('All frames pass, 28k draws took '+(performance.now()-start)+'ms');
 });
 if (process.argv[2]) writeFileSync(process.argv[2],await page.screenshot(),{flag:'wx'});
 } finally {
  await browser.close();
 }
})();
