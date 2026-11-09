"""Snapshots somente leitura do HTML público do site auditado."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen, Request
import hashlib, json, datetime

root=Path(__file__).resolve().parents[1]/'evidencias'/'fontes-publicadas'
root.mkdir(parents=True, exist_ok=True)
base='https://syntropicstudio.com.br'
pages={
 'home.html':'/', 'sobre.html':'/sobre', 'servicos.html':'/servicos',
 'como-trabalhamos.html':'/como-trabalhamos', 'modelos.html':'/modelos',
 'contato.html':'/contato', 'privacidade.html':'/privacidade', 'termos.html':'/termos',
 'demo-caixa-quente.html':'/modelos-demo/caixa-quente/',
 'demo-acervo-vhs.html':'/modelos-demo/acervo-vhs/',
 'demo-casa-vell.html':'/modelos-demo/casa-vell/',
 'caixa-quente-app.js':'/modelos-demo/caixa-quente/app.js',
 'robots.txt':'/robots.txt', 'sitemap.xml':'/sitemap.xml'
}
def fetch(item):
 name,route=item
 with urlopen(Request(base+route,headers={'User-Agent':'Syntropic-audit-readonly/1.0'}),timeout=30) as response:
  data=response.read();(root/name).write_bytes(data)
  return {'file':name,'url':base+route,'status':response.status,'bytes':len(data),
   'sha256':hashlib.sha256(data).hexdigest(),'capturedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),
   'headers':{k:response.headers.get(k) for k in ['Content-Type','Cache-Control','Last-Modified']}}
with ThreadPoolExecutor(max_workers=4) as pool:
 manifest=list(pool.map(fetch,pages.items()))
(root/'manifesto.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print(f'{len(manifest)} fontes públicas salvas')
