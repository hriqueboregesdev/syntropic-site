from pathlib import Path
import json, urllib.request, urllib.parse, re, html, concurrent.futures, hashlib, io
from PIL import Image,ImageOps,ImageDraw,ImageFont
root=Path(__file__).resolve().parents[1];srcs={}
for f in (root/'fontes').glob('pesquisa*json'):
 for q in json.loads(f.read_text()):
  for k,v in q.get('data',{}).get('query',{}).get('pages',{}).items():srcs[int(k)]=v
clean=lambda s:html.unescape(re.sub('<[^>]+>','',s)).strip()
chosen=[
 ('01-horizonte',88363566,'Horizonte e luz','hero centro','Fotografia'),
 ('02-arenito',24781946,'Camadas de arenito','hero lateral / recorte','Fotografia'),
 ('03-madeira-micro',70154470,'Madeira ao microscópio','hero lateral / macrotextura','Fotomicrografia'),
 ('04-agua',61741380,'Ondas e reflexos','hero / divisória','Fotografia'),
 ('09-klee',57858012,'Jardins e geometria','painel editorial / reserva','Obra de arquivo'),
 ('10-marey',80952106,'Ritmo em sequência','método / transição editorial','Fotografia de arquivo'),
 ('11-onda',57853240,'Onda e luz','reserva editorial','Fotografia de arquivo'),
 ('12-mar',58719922,'Luz pintada sobre o mar','painel editorial / reserva','Obra de arquivo')]
items=[]
for slug,pid,title,use,typ in chosen:
 p=srcs[pid];info=p['imageinfo'][0];m=info['extmetadata'];lic=clean(m.get('LicenseShortName',{}).get('value',''))
 assert lic in ['CC0','Public domain'],(pid,lic)
 # Derivado de 1400px já indicado pela API do Commons, sem inventar um caminho.
 url=info.get('thumburl') or info['url']
 items.append({'id':slug,'title':title,'type':typ,'use':use,'sourceTitle':p['title'],'sourcePage':info['descriptionurl'],'downloadUrl':url,'originalUrl':info['url'],'author':clean(m.get('Artist',{}).get('value','')),'license':lic,'licenseUrl':m.get('LicenseUrl',{}).get('value',''),'credit':clean(m.get('Credit',{}).get('value','')),'sourceMetadata':p})
for num,slug,title,use in [(5,'empty-quarter','Deserto em linhas','painel lateral / respiro'),(6,'namib-desert','Dunas do Namibe','hero lateral / textura'),(7,'icelandic-tiger','Relevo e contraste','reserva editorial'),(8,'azurite-and-malachite','Azurita e malaquita','detalhe de matéria / reserva')]:
 s=(root/'fontes'/f'{slug}.html').read_text();urls=[html.unescape(x) for x in re.findall(r'(?:href|src)="([^\"]+)"',s) if 'styles/full_width/' in x and re.search(r'\.(jpg|jpeg|png)(?:\?|$)',x,re.I)]
 assert 'Public Domain' in s and urls
 items.append({'id':f'{num:02d}-{slug}','title':title,'type':'Imagem Landsat / cores de sensoriamento remoto' if num<8 else 'Fotografia de mineral','use':use,'sourceTitle':slug,'sourcePage':f'https://www.usgs.gov/media/images/{slug}','downloadUrl':urls[0],'author':'USGS / EROS · Landsat 7' if num<8 else 'Carlin J. Green / USGS','license':'Public Domain (declarado na página do item)','licenseUrl':f'https://www.usgs.gov/media/images/{slug}'})

def download(a):
 try:
  req=urllib.request.Request(a['downloadUrl'],headers={'User-Agent':'SyntropicStudioAssetResearch/1.0'})
  data=urllib.request.urlopen(req,timeout=45).read();im=Image.open(io.BytesIO(data));im=ImageOps.exif_transpose(im).convert('RGB');a['sourceDimensions']=list(im.size);a['downloadSha256']=hashlib.sha256(data).hexdigest()
  # Conversão técnica para web; cor, contraste e composição originais preservados.
  variants=[]
  for width in [640,1280]:
   usew=min(width,im.width);h=round(im.height*usew/im.width);v=im.resize((usew,h),Image.Resampling.LANCZOS);name=f"{a['id']}-{width}.webp";dest=root/'assets'/name;v.save(dest,'WEBP',quality=84,method=6)
   variants.append({'file':'assets/'+name,'width':usew,'height':h,'bytes':dest.stat().st_size,'sha256':hashlib.sha256(dest.read_bytes()).hexdigest()})
  a['variants']=variants;a['alterations']='Somente orientação EXIF, redimensionamento e conversão WebP q84; sem recoloração, geração ou remoção de elementos.'
  return a
 except Exception as e:a['error']=str(e);return a
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:items=list(pool.map(download,items))
items.sort(key=lambda a:a['id']);(root/'fontes/manifesto-imagens.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n')
for a in items:print(a['id'],a.get('sourceDimensions'),[(v['width'],round(v['bytes']/1024)) for v in a.get('variants',[])],a.get('error',''))
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16)
sheet=Image.new('RGB',(1280,4*355),(250,249,245));draw=ImageDraw.Draw(sheet)
for k,a in enumerate(items):
 if 'variants' not in a:continue
 im=Image.open(root/a['variants'][0]['file']);thumb=ImageOps.fit(im,(400,285));x=(k%3)*420+10;y=(k//3)*355+10;sheet.paste(thumb,(x,y));draw.text((x,y+294),a['id'],font=font,fill=(20,20,19));draw.text((x,y+316),a['title'],font=font,fill=(80,80,75))
sheet.save(root/'CURADORIA.jpg',quality=90)
