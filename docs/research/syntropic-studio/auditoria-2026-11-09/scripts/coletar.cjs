// Somente leitura: visita páginas públicas; não envia mensagens nem formulários.
// npm install --no-save playwright @axe-core/playwright
// OUTPUT_DIR=./evidencias CHROME_PATH=/caminho/chrome node scripts/coletar.cjs
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {default: AxeBuilder} = require('@axe-core/playwright');
const out = process.env.OUTPUT_DIR || path.join(__dirname, '../evidencias');
fs.mkdirSync(out, {recursive:true});
const save=(name,data)=>fs.writeFileSync(path.join(out,name),JSON.stringify(data,null,2));
const base='https://syntropicstudio.com.br';
const slug=r=>r==='/'?'home':r.replace(/^\//,'').replace(/[^a-z0-9-]/gi,'-');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
 const routes=new Set(process.env.ROUTES?JSON.parse(process.env.ROUTES):['/','/sobre','/servicos']); const result=[];
 for (const width of [1440,375]) {
  for(const route of routes){
   const context=await browser.newContext({viewport:{width,height:width===375?812:900},deviceScaleFactor:1,isMobile:width===375,hasTouch:width===375});
   const page=await context.newPage();const errors=[],responses=[],failed=[];
   page.on('pageerror',e=>errors.push({type:'pageerror',text:e.message}));
   page.on('console',m=>{if(m.type()==='error')errors.push({type:'console',text:m.text()})});
   page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()}));
   page.on('response',r=>responses.push({url:r.url(),status:r.status(),type:r.request().resourceType(),headers:r.headers()}));
   await page.addInitScript(()=>{
    window.__audit={lcp:[],shifts:[],events:[]};
    for(const [type,key] of [['largest-contentful-paint','lcp'],['layout-shift','shifts'],['event','events']])try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__audit[key].push({...e.toJSON(),element:e.element?.outerHTML?.slice(0,600),hadRecentInput:e.hadRecentInput})}).observe({type,buffered:true,...(type==='event'?{durationThreshold:16}:{})})}catch{}
   });
   const response=await page.goto(base+route,{waitUntil:'networkidle',timeout:45000});
   await page.waitForTimeout(1200);
   const prefix=slug(route)+'-'+width;
   await page.screenshot({path:path.join(out,prefix+'-top.png')});
   const initial=await page.evaluate(()=>({text:document.body.innerText,scrollHeight:document.documentElement.scrollHeight}));
   for(let y=0;y<initial.scrollHeight;y+=650){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(70)}
   await page.waitForTimeout(500);
   await page.screenshot({path:path.join(out,prefix+'-footer.png')});
   await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(300);
   await page.screenshot({path:path.join(out,prefix+'-full.png'),fullPage:true});
   const data=await page.evaluate(()=>{
    const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}};
    const style=e=>{const s=getComputedStyle(e);return {font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,color:s.color,background:s.backgroundColor,outline:s.outline}};
    return {url:location.href,title:document.title,lang:document.documentElement.lang,text:document.body.innerText,
     viewport:{width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight},
     meta:[...document.querySelectorAll('meta')].map(e=>Object.fromEntries([...e.attributes].map(a=>[a.name,a.value]))),
     canonical:document.querySelector('link[rel="canonical"]')?.href,
     structuredData:[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>e.textContent),
     headings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(e=>({tag:e.tagName,text:e.innerText,rect:rect(e),style:style(e)})),
     links:[...document.querySelectorAll('a')].map(e=>({text:e.innerText,label:e.getAttribute('aria-label'),href:e.getAttribute('href'),rect:rect(e),style:style(e)})),
     buttons:[...document.querySelectorAll('button')].map(e=>({text:e.innerText,label:e.getAttribute('aria-label'),expanded:e.getAttribute('aria-expanded'),rect:rect(e),style:style(e)})),
     ids:[...document.querySelectorAll('[id]')].map(e=>({id:e.id,rect:rect(e)})),
     images:[...document.images].map(e=>({src:e.currentSrc,alt:e.getAttribute('alt'),loading:e.loading,fetchPriority:e.fetchPriority,width:e.width,height:e.height,naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight,srcset:e.srcset,sizes:e.sizes,rect:rect(e)})),
     fonts:[...document.fonts].map(f=>({family:f.family,weight:f.weight,status:f.status,display:f.display})),
     resources:performance.getEntriesByType('resource').map(e=>e.toJSON()),navigation:performance.getEntriesByType('navigation').map(e=>e.toJSON()),observations:window.__audit,
     overflow:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&s.visibility!=='hidden'&&s.display!=='none'&&(r.right>innerWidth+1||r.left< -1)}).slice(0,40).map(e=>({tag:e.tagName,class:e.className,rect:rect(e)}))};
   });
   const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
   save(prefix+'-axe.json',axe);
   const allLinks=[...data.links];
   const menu=page.getByRole('button',{name:/abrir menu|menu principal|^menu$/i}).first();
   if(await menu.count()&&await menu.isVisible()){
    await menu.click();await page.waitForTimeout(400);
    await page.screenshot({path:path.join(out,prefix+'-menu.png')});
    const menuData=await page.evaluate(()=>({text:document.body.innerText,links:[...document.querySelectorAll('a')].map(e=>({text:e.innerText,href:e.getAttribute('href')})),active:document.activeElement?.outerHTML}));
    allLinks.push(...menuData.links);save(prefix+'-menu.json',menuData);
    await page.keyboard.press('Escape');
   }
   if(process.env.DISCOVER!=='0')for(const l of allLinks)try{const u=new URL(l.href,base);if(u.origin===base&&!u.pathname.includes('.')&&u.pathname!=='/destino-pendente')routes.add(u.pathname.replace(/\/$/,'')||'/')}catch{}
   save(prefix+'.json',{capturedAt:new Date().toISOString(),route,width,status:response.status(),...data,errors,failed,responses});
   result.push({route,width,status:response.status(),title:data.title,errors:errors.length,failed:failed.length,violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length})),scrollWidth:data.viewport.scrollWidth});
   console.log(JSON.stringify(result.at(-1)));await context.close();
  }
 }
 save(process.env.SUMMARY_NAME||'resumo-coleta.json',{capturedAt:new Date().toISOString(),routes:[...routes],pages:result});
 await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});
