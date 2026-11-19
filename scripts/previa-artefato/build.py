import os as _os
AQUI=_os.path.dirname(_os.path.abspath(__file__)); RAIZ=_os.path.abspath(AQUI+"/../..")
import json, re, base64, os, mimetypes, sys
SITE=os.path.join(RAIZ,'public')
out=sys.argv[1]; titulo=sys.argv[2]
d=json.load(open(AQUI+'/dump.json'))
css=d['css']; body=d['body']
def uri(path):
    p=SITE+path.split('?')[0]
    if not os.path.exists(p): return None
    m='font/woff2' if p.endswith('.woff2') else (mimetypes.guess_type(p)[0] or 'application/octet-stream')
    return f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
css=re.sub(r'@font-face\s*\{[^}]*\}','',css)
css=re.sub(r'url\("?(/[^")]+\.(?:jpg|jpeg|png|webp|svg))"?\)',lambda m:f'url("{uri(m.group(1)) or m.group(1)}")',css)
cache={}
def img(m):
    src=m.group(1).replace('http://localhost:3100','')
    if src.startswith('/'):
        if src not in cache: cache[src]=uri(src)
        if cache[src]: return f'src="{cache[src]}"'
    return m.group(0)
body=re.sub(r'src="([^"]+)"',img,body)
body=re.sub(r'href="(/[^"#]*)(#[^"]*)?"',lambda m:f'href="https://syntropicstudio.com.br{m.group(1)}{m.group(2) or ""}" target="_blank" rel="noopener noreferrer"',body)
t=open(os.path.join(RAIZ,'src/app/v6-tema.css')).read()
for f in ['archivo-vf.woff2','figtree-vf.woff2']:
    t=t.replace(f'url("/fonts/v6/{f}")','url("data:font/woff2;base64,'+base64.b64encode(open(SITE+'/fonts/v6/'+f,'rb').read()).decode()+'")')
js='''<script>
(function(){var h=document.querySelector('.v6-topo-barra');if(!h)return;var last=0,logo=h.querySelectorAll('.v6-logo');
function on(){var y=window.scrollY;if(y>60){h.setAttribute('data-rolou','');}else{h.removeAttribute('data-rolou');}
if(y>Math.max(240,innerHeight*.6))h.setAttribute('data-escondido','');else h.removeAttribute('data-escondido');}
window.addEventListener('scroll',on,{passive:true});on();})();
</script>'''
page=f'''<meta charset="utf-8">
<title>{titulo}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
{css}
[hidden] {{ display: none !important; }}
{t}
</style>
<div class="{d['bodyClass']}">{body}</div>
{js}
'''
open(out,'w').write(page)
print(round(len(page)/1e6,2),'MB')
