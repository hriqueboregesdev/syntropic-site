const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const out=process.env.OUTPUT_DIR||path.join(__dirname,'../evidencias');
const save=(n,d)=>fs.writeFileSync(path.join(out,n),JSON.stringify(d,null,2));
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});
 const p=await b.newPage({viewport:{width:1440,height:900}});
 const base='https://syntropicstudio.com.br';
 await p.goto(base,{waitUntil:'networkidle'});
 const intro=[];
 for(let i=0;i<10;i++){intro.push(await p.evaluate(()=>({time:performance.now(),cover:!!document.querySelector('.s-abre'),top:document.elementFromPoint(innerWidth/2,innerHeight/2)?.outerHTML.slice(0,300)})));await p.waitForTimeout(500)}
 save('abertura.json',intro);
 const docs=fs.readdirSync(out).filter(n=>/^(?!referencia).*-(1440)\.json$/.test(n)).map(n=>JSON.parse(fs.readFileSync(path.join(out,n))));
 const links=new Set(docs.flatMap(d=>d.links.map(l=>l.href)).filter(Boolean));const checks=[];
 for(const href of [...links,'/robots.txt','/sitemap.xml','/esta-pagina-nao-existe-auditoria']){
  const url=new URL(href,base);if(url.origin!==base)continue;
  const r=await p.request.get(url.href,{failOnStatusCode:false});
  const body=await r.text();
  const anchor=url.hash?decodeURIComponent(url.hash.slice(1)):null;
  checks.push({href,status:r.status(),finalUrl:r.url(),contentType:r.headers()['content-type'],anchor,anchorPresent:anchor?body.includes('id="'+anchor+'"'):null,...(/robots|sitemap/.test(href)?{body}:{})});
 }
 save('links-e-ancoras.json',checks);
 const interactions=[];
 for(const width of [1440,375]){
  await p.setViewportSize({width,height:width===375?812:900});
  for(const route of docs.map(d=>d.route)){
   await p.goto(base+route,{waitUntil:'networkidle'});await p.waitForTimeout(200);
   const slug=route==='/'?'home':route.slice(1);
   await p.screenshot({path:path.join(out,slug+'-'+width+'-ready.png')});
  }
  await p.goto(base,{waitUntil:'networkidle'});await p.keyboard.press('Tab');
  const first=await p.evaluate(()=>({active:document.activeElement.outerHTML,style:getComputedStyle(document.activeElement).outline}));
  const open=p.getByRole('button',{name:'Abrir menu',exact:true});await open.focus();await p.keyboard.press('Enter');await p.waitForTimeout(400);
  const opened=await p.evaluate(()=>({active:document.activeElement.outerHTML,dialogs:[...document.querySelectorAll('[role="dialog"]')].map(e=>({modal:e.getAttribute('aria-modal'),label:e.getAttribute('aria-label')})),scrollHeight:document.documentElement.scrollHeight}));
  const tabs=[];for(let i=0;i<12;i++){await p.keyboard.press('Tab');tabs.push(await p.evaluate(()=>({tag:document.activeElement.tagName,text:document.activeElement.textContent,label:document.activeElement.getAttribute('aria-label'),rect:document.activeElement.getBoundingClientRect().toJSON()})))}
  await p.keyboard.press('Escape');const closed=await p.evaluate(()=>({active:document.activeElement.outerHTML,menu:document.querySelector('[aria-label="Abrir menu"]')?.getAttribute('aria-expanded')}));
  interactions.push({width,first,opened,tabs,closed});
 }
 save('teclado-menu.json',interactions);
 await p.emulateMedia({reducedMotion:'reduce'});await p.goto(base,{waitUntil:'networkidle'});save('reduced-motion.json',await p.evaluate(()=>({cover:!!document.querySelector('.s-abre'),animations:document.getAnimations().filter(a=>a.playState==='running').map(a=>({target:a.effect?.target?.outerHTML?.slice(0,200),timing:a.effect?.getTiming()}))})));
 for(const width of [320,768,1024,1920]){await p.setViewportSize({width,height:900});await p.goto(base,{waitUntil:'networkidle'});save('home-'+width+'-layout.json',await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,heading:document.querySelector('h1')?.getBoundingClientRect().toJSON()})))}
 for(const [route,name] of [['/','home'],['/company','company']]){
  await p.emulateMedia({reducedMotion:'no-preference'});await p.setViewportSize({width:1440,height:900});
  try{await p.goto('https://www.anthropic.com'+route,{waitUntil:'networkidle',timeout:45000});await p.screenshot({path:path.join(out,'referencia-anthropic-'+name+'-1440.png'),fullPage:true});save('referencia-anthropic-'+name+'.json',await p.evaluate(()=>({url:location.href,title:document.title,headings:[...document.querySelectorAll('h1,h2,h3')].map(e=>({text:e.innerText,font:getComputedStyle(e).fontFamily,size:getComputedStyle(e).fontSize})),background:getComputedStyle(document.body).backgroundColor})));}catch(e){save('referencia-anthropic-'+name+'-erro.json',{error:e.message})}
 }
 await b.close();console.log('Complemento concluído');
})().catch(e=>{console.error(e);process.exitCode=1});
