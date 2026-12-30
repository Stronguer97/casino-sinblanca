# Convierte las capas a WebP y junta las posturas de cada gato en una tira.
import json,os
from PIL import Image,ImageFilter
E='/tmp/capas/';S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','www','img','entrada');os.makedirs(S,exist_ok=True)
M=json.load(open(E+'medidas.json'));A=lambda n:Image.open(E+n+'.png')
A('cielo').convert('RGB').filter(ImageFilter.GaussianBlur(1.6)).save(S+'/cielo.webp',quality=82,method=6)
for n in('fachada','apagado','telon-i','telon-d'):A(n).save(S+f'/{n}.webp',quality=88,method=6)
for g in M['gatos']:
    f=[A(f'{g}-{i}') for i in range(M['poses'])];w,h=f[0].size;t=Image.new('RGBA',(w*len(f),h))
    for i,q in enumerate(f):t.paste(q,(i*w,0))
    t.save(S+f'/{g}.webp',quality=90,method=6)
json.dump(M,open(S+'/medidas.json','w'),separators=(',',':'))
