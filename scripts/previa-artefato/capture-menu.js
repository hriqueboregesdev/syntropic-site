const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:3100/',{waitUntil:'networkidle'});
const paineis={};for(const lab of ['Serviço','Como funciona']){await p.hover('button.a-pill:has-text("'+lab+'")');await p.waitForTimeout(600);
 paineis[lab]=await p.evaluate(()=>{const e=document.querySelector('.s-painel');e.querySelectorAll('img').forEach(i=>{if(i.currentSrc)i.setAttribute('src',i.currentSrc);i.removeAttribute('srcset')});return e.outerHTML});await p.mouse.move(700,800);await p.waitForTimeout(400);}
const q=await b.newPage({viewport:{width:390,height:844}});await q.goto('http://localhost:3100/',{waitUntil:'networkidle'});await q.click('button[aria-label="Abrir menu"]');await q.waitForTimeout(1200);
const menu=await q.evaluate(()=>{const e=document.querySelector('.v6-menu');e.querySelectorAll('img').forEach(i=>{if(i.currentSrc)i.setAttribute('src',i.currentSrc);i.removeAttribute('srcset')});return e.outerHTML});
fs.writeFileSync(__dirname+'/menu.json',JSON.stringify({paineis,menu}));await b.close()})();
