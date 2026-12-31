# Convierte las capas de /tmp/capas en los WebP de www/img.
import json,os,sys
from PIL import Image,ImageFilter
RAIZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','www','img')
def va(e):
    E='/tmp/capas/'+e+'/';S=os.path.join(RAIZ,e);os.makedirs(S,exist_ok=True);M=json.load(open(E+'medidas.json'));A=lambda n:Image.open(E+n+'.png')
    if e=='entrada':
        A('cielo').convert('RGB').filter(ImageFilter.GaussianBlur(1.6)).save(S+'/cielo.webp',quality=82,method=6)
        for n in('fachada','apagado','telon-i','telon-d'):A(n).save(S+f'/{n}.webp',quality=88,method=6)
        for g in M['gatos']: # las posturas de cada gato, en una tira
            f=[A(f'{g}-{i}') for i in range(M['poses'])];w,h=f[0].size;t=Image.new('RGBA',(w*len(f),h))
            for i,q in enumerate(f):t.paste(q,(i*w,0))
            t.save(S+f'/{g}.webp',quality=90,method=6)
    if e in('sala','sotano','patio','galeria','azotea','vip','socios','feria'):
        A('suelo').save(S+'/suelo.webp',quality=84,method=6)
        # Todos los muebles en una sola lámina, por filas
        q=sorted(M['muebles'],key=lambda m:-m['c'][3]);x=y=alto=0;W=2048;pos=[]
        for m in q:
            i=A(m['n'])
            if x+i.width+2>W:x=0;y+=alto+2;alto=0
            m['p']=[x,y];pos.append((i,x,y));x+=i.width+2;alto=max(alto,i.height)
        t=Image.new('RGBA',(W,y+alto))
        for i,a,b in pos:t.paste(i,(a,b))
        t.save(S+'/muebles.webp',quality=88,method=6);print('muebles',t.size)
    if e=='miau':
        for n in('fondo','rayos','maquina','marco','patas','cola'):A(n).save(S+f'/{n}.webp',quality=88,method=6)
    if e in('paco','neon'):
        A('fondo').convert('RGB').save(S+'/fondo.webp',quality=86,method=6)
        for n in('maquina','marco'):A(n).save(S+f'/{n}.webp',quality=88,method=6)
    if e in('blackjack','poker'):
        A('fondo').convert('RGB').save(S+'/fondo.webp',quality=84,method=6);A('mesa').save(S+'/mesa.webp',quality=88,method=6);A('fieltro').save(S+'/fieltro.webp',quality=80,method=6)
    json.dump(M,open(S+'/medidas.json','w'),separators=(',',':'))
for e in sys.argv[1:] or['entrada','sala','sotano','miau','blackjack','patio','paco','neon','galeria','azotea','vip','poker','socios','feria']:va(e)
