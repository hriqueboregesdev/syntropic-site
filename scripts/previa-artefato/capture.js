const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});const p=await b.newPage({viewport:{width:390,height:844}});
await p.goto('http://localhost:3100'+(process.argv[2]||'/'),{waitUntil:'networkidle'});const H=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H;y+=400){await p.evaluate(v=>window.scrollTo(0,v),y);await p.waitForTimeout(80);}await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(800);
const out=await p.evaluate(()=>{let css='';for(const s of document.styleSheets){try{for(const r of s.cssRules)css+=r.cssText+'\n';}catch(e){}}
document.querySelectorAll('img').forEach(i=>{if(i.currentSrc)i.setAttribute('src',i.currentSrc);i.removeAttribute('srcset');i.removeAttribute('loading')});
document.querySelectorAll('script,noscript,link,next-route-announcer,nextjs-portal').forEach(e=>e.remove());
return {css,body:document.body.innerHTML,bodyClass:document.body.className}});
fs.writeFileSync(__dirname+'/dump.json',JSON.stringify(out));await b.close()})();
