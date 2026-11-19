import os as _os
AQUI=_os.path.dirname(_os.path.abspath(__file__)); RAIZ=_os.path.abspath(AQUI+"/../..")
import subprocess,json,re,base64,os,sys
from urllib.parse import unquote
F=sys.argv[1]; titulo=sys.argv[2]
menu_js=open(AQUI+'/menu-logo.js').read()
subprocess.run(['python3',AQUI+'/build.py',F,titulo],check=True)
s=open(F).read(); M=json.load(open(AQUI+'/menu.json')); SITE=os.path.join(RAIZ,'public')
def fix(h):
    def img(m):
        src=m.group(1).replace('http://localhost:3100','')
        if src.startswith('/_next/image'): src=unquote(re.search(r'url=([^&]+)',src).group(1))
        p=SITE+src
        if src.startswith('/') and os.path.exists(p): return 'src="data:image/jpeg;base64,'+base64.b64encode(open(p,'rb').read()).decode()+'"'
        return m.group(0)
    h=re.sub(r'src="([^"]+)"',img,h)
    return re.sub(r'href="(/[^"#]*)(#[^"]*)?"',lambda m:f'href="https://syntropicstudio.com.br{m.group(1)}{m.group(2) or ""}" target="_blank" rel="noopener noreferrer"',h)
extra='<template id="pv-menu">'+fix(M['menu'])+'</template>'+''.join(f'<template id="pv-painel-{i}">'+fix(v)+'</template>' for i,v in enumerate(M['paineis'].values()))
reveal='''<script>
(function(){var els=[...document.querySelectorAll('[data-revela]')];els.forEach(function(e){e.classList.remove('is-in')});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('v6-js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});els.forEach(function(e){io.observe(e)});}})();
</script>'''
home=len(sys.argv)>3 and sys.argv[3]=='home'
anima=open(AQUI+'/home-script.js').read() if home else reveal  # home: vitrine (se houver), linha do tempo, revelar, luz dos cards
open(F,'w').write(s.rstrip()+'\n'+extra+'\n'+anima+'\n'+open(AQUI+'/extra-home.js').read()+'\n'+menu_js+'\n')
