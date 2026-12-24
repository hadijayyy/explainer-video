# Cari kedipan hitam: frame 3D kosong yang tidak tertutup foto. python3 kedip.py <proyek..>
import re,os,sys
for p in sys.argv[1:]:
    d=p+'/build/frame3d'; fs=sorted(f for f in os.listdir(d) if f[0].isdigit()); hit=[os.path.getsize(d+'/'+f)<9000 for f in fs]
    h=open(p+'/index.html').read(); T=len(fs); foto=[]
    for i in re.findall(r'id="(foto\d+)"',h):
        a=[float(x) for x in re.findall(r'tl\.set\("#%s",\{autoAlpha:1\},([\d.]+)'%i,h)]; b=[float(x) for x in re.findall(r'tl\.set\("#%s",\{autoAlpha:0\},([\d.]+)'%i,h) if float(x)>0]
        foto.append((round(a[0]*30),round(b[0]*30) if b else T))
    lubang=[n for n in range(T) if hit[n] and not any(a<=n<b for a,b in foto)]
    print(p,T,'foto',foto,'hitam tanpa foto:',lubang)
    if lubang: sys.exit(1)
