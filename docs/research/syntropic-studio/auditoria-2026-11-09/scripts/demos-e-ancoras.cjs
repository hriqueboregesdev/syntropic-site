const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const out=process.env.OUTPUT_DIR||path.join(__dirname,'../evidencias');
const save=(n,d)=>fs.writeFileSync(path.join(out,n),JSON.stringify(d,null,2));
let browser;
(async()=>{
 const b=browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});const p=await b.newPage({viewport:{width:375,height:812}});
 await p.goto('https://syntropicstudio.com.br/',{waitUntil:'networkidle'});await p.locator('.s-abre').waitFor({state:'detached',timeout:15000});
 const anchors=[];
 for(const id of ['sites','sistemas','saas-crm','integracoes','motion']){
  await p.goto('https://syntropicstudio.com.br/servicos#'+id,{waitUntil:'networkidle'});await p.waitForTimeout(500);
  anchors.push(await p.locator('[id="'+id+'"]').evaluate(e=>({id:e.id,text:e.innerText,rect:e.getBoundingClientRect().toJSON(),scrollY})))
 }
 save('ancoras-no-navegador.json',anchors);
 await p.setViewportSize({width:1440,height:900});
 const tests=[];
 await p.goto('https://syntropicstudio.com.br/modelos-demo/caixa-quente/',{waitUntil:'networkidle'});
 await p.getByRole('button',{name:'Pedir meu smash: ver demonstração',exact:true}).click();await p.waitForTimeout(250);
 tests.push({demo:'Caixa Quente',action:'Pedir meu smash',dialog:await p.getByRole('dialog').allTextContents()});await p.screenshot({path:path.join(out,'demo-caixa-quente-modal.png')});await p.keyboard.press('Escape');tests.at(-1).visibleDialogsAfterEscape=await p.getByRole('dialog').count();save('interacoes-demos.json',tests);
 await p.goto('https://syntropicstudio.com.br/modelos-demo/acervo-vhs/',{waitUntil:'networkidle'});
 const before=await p.locator('h1').innerText();await p.getByRole('button',{name:'Próximo filme',exact:true}).click();await p.waitForTimeout(1200);
 tests.push({demo:'Acervo VHS',action:'Próximo filme',before,after:await p.locator('h1').innerText()});await p.screenshot({path:path.join(out,'demo-acervo-proximo.png')});save('interacoes-demos.json',tests);
 await p.goto('https://syntropicstudio.com.br/modelos-demo/casa-vell/',{waitUntil:'networkidle'});
 await p.locator('#stage').focus();const beforeCasa=await p.locator('body').innerText();await p.keyboard.press('ArrowRight');await p.waitForTimeout(1200);
 tests.push({demo:'Casa Vell',action:'Seta direita',before:beforeCasa,after:await p.locator('body').innerText()});
 const adds=p.getByRole('button',{name:/^Adicionar /});for(let i=0;i<await adds.count();i++){if(await adds.nth(i).isVisible()&&await adds.nth(i).evaluate(e=>!e.closest('[inert]'))){await adds.nth(i).click();break}}
 await p.waitForTimeout(200);tests.at(-1).cart=await p.locator('#cart').innerText();await p.getByRole('link',{name:'Sacola',exact:true}).click();await p.waitForTimeout(200);tests.at(-1).dialog=await p.getByRole('dialog').allTextContents();await p.screenshot({path:path.join(out,'demo-casa-vell-modal.png')});await p.keyboard.press('Escape');tests.at(-1).visibleDialogsAfterEscape=await p.getByRole('dialog').count();
 save('interacoes-demos.json',tests);await b.close();console.log('Interações concluídas');
})().catch(async e=>{console.error(e);await browser?.close();process.exitCode=1});
