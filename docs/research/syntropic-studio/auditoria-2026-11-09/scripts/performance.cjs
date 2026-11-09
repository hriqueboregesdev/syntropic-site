// Node >=22.19; npm install --no-save lighthouse chrome-launcher
// CHROME_PATH=/caminho/chrome node scripts/performance.cjs
const fs=require('node:fs'),path=require('node:path');
const out=process.env.OUTPUT_DIR||path.join(__dirname,'../evidencias');
(async()=>{
 const {default:lighthouse}=await import(require.resolve('lighthouse'));
 const {launch}=await import(require.resolve('chrome-launcher'));
 const desktopConfig=(await import(require.resolve('lighthouse/core/config/desktop-config.js'))).default;
 const summary=process.env.RUNS&&fs.existsSync(path.join(out,'resumo-lighthouse.json'))?JSON.parse(fs.readFileSync(path.join(out,'resumo-lighthouse.json'))):[];
 for(const [route,mode] of (process.env.RUNS?JSON.parse(process.env.RUNS):[['/','mobile'],['/sobre','mobile'],['/servicos','mobile'],['/','desktop']])){
  const chrome=await launch({chromePath:process.env.CHROME_PATH,chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
  try{
   const result=await lighthouse('https://syntropicstudio.com.br'+route,{port:chrome.port,output:'json',onlyCategories:['performance','accessibility','best-practices','seo'],logLevel:'error'},mode==='desktop'?desktopConfig:undefined);
   const name=(route==='/'?'home':route.slice(1))+'-lighthouse-'+mode;
   fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify(result.lhr,null,2));
   const l=result.lhr;const row={route,mode,fetchTime:l.fetchTime,userAgent:l.userAgent,version:l.lighthouseVersion,config:l.configSettings,categories:Object.fromEntries(Object.entries(l.categories).map(([k,v])=>[k,v.score])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time','speed-index','server-response-time','total-byte-weight'].filter(k=>l.audits[k]).map(k=>[k,{value:l.audits[k].numericValue,unit:l.audits[k].numericUnit,display:l.audits[k].displayValue}])),warnings:l.runWarnings};
   summary.push(row);fs.writeFileSync(path.join(out,'resumo-lighthouse.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(row));
  }finally{await chrome.kill()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
