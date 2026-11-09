const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const out=process.env.OUTPUT_DIR||path.join(__dirname,'../evidencias');
const save=(n,d)=>fs.writeFileSync(path.join(out,n),JSON.stringify(d,null,2));
(async()=>{
const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});
const p=await b.newPage({viewport:{width:1440,height:900}});
const base='https://syntropicstudio.com.br';await p.goto(base,{waitUntil:'networkidle'});await p.locator('.s-abre').waitFor({state:'detached',timeout:15000});
for(const width of [1440,375]){
 await p.setViewportSize({width,height:width===375?812:900});
 for(const route of ['/','/sobre','/servicos','/como-trabalhamos','/modelos','/contato','/privacidade','/termos']){
  await p.goto(base+route,{waitUntil:'networkidle'});
  for(let y=0;y<await p.evaluate(()=>document.documentElement.scrollHeight);y+=650){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(40)}
  await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(200);
  await p.screenshot({path:path.join(out,(route==='/'?'home':route.slice(1))+'-'+width+'-full-ready.png'),fullPage:true});
 }
}
await p.setViewportSize({width:375,height:812});await p.goto(base,{waitUntil:'networkidle'});
const next=p.getByRole('button',{name:'Próximo',exact:true});await next.scrollIntoViewIfNeeded();
const before=await p.locator('body').innerText();await next.click();await p.waitForTimeout(500);
const after=await p.locator('body').innerText();await p.screenshot({path:path.join(out,'home-375-carrossel-proximo.png')});
await next.focus();await p.keyboard.press('Enter');await p.waitForTimeout(300);
const key=await p.locator('body').innerText();
save('carrossel.json',{before,after,key,live:await p.locator('[aria-live]').evaluateAll(es=>es.map(e=>({html:e.outerHTML}))),regions:await p.locator('[aria-roledescription]').evaluateAll(es=>es.map(e=>e.outerHTML.slice(0,1000)))});
await p.evaluate(()=>scrollTo(0,0));await p.getByRole('button',{name:'Abrir menu',exact:true}).click();
const focus=[];for(let i=0;i<23;i++){await p.keyboard.press('Tab');focus.push(await p.evaluate(()=>{const e=document.activeElement;return {text:e.textContent,label:e.getAttribute('aria-label'),inDialog:!!e.closest('[role="dialog"]'),style:getComputedStyle(e).cssText,ancestors:[e,...function*(n){while(n.parentElement){n=n.parentElement;yield n}}(e)].slice(0,7).map(n=>({tag:n.tagName,cls:n.className,opacity:getComputedStyle(n).opacity,visibility:getComputedStyle(n).visibility,ariaHidden:n.getAttribute('aria-hidden')}))}}))}
save('menu-foco-detalhe.json',{dialog:await p.locator('[role="dialog"]').evaluate(e=>e.outerHTML.slice(0,1700)),focus});
await b.close();console.log('Estados concluídos');
})().catch(e=>{console.error(e);process.exitCode=1});
