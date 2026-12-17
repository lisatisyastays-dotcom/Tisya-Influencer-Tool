const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+__dirname+'/reel-endcard.html');await p.waitForTimeout(300);
 await p.evaluate(()=>document.getAnimations().forEach(a=>a.pause()));
 const fps=30,secs=5,n=fps*secs;
 for(let i=0;i<n;i++){
  await p.evaluate(t=>document.getAnimations().forEach(a=>a.currentTime=t),i*1000/fps);
  await p.screenshot({path:`/tmp/claude-0/s/168379063812/scratchpad/f/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});
 }
 await b.close();
})();
