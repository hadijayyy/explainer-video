#!/usr/bin/env python3
"""build/vo.wav + build/rencana.json -> assets/mix.wav. SFX dan musik disintesis (tanpa lisensi), musik turun saat ada suara."""
import sys,json,pathlib,subprocess,re
import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,sosfiltfilt
P=pathlib.Path(sys.argv[1]).resolve(); R=json.loads((P/'build/rencana.json').read_text()); SR=44100
rng=np.random.default_rng(7); N=int(R['total']*SR); tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x); lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def sapuan(f0,f1,d,k): t=tt(d); f=f1+(f0-f1)*np.exp(-t*k); return np.sin(2*np.pi*np.cumsum(f)/SR)
def nada(f,d,k): t=tt(d); return np.sin(2*np.pi*f*t)*np.exp(-t*k)
def bising(d): return rng.standard_normal(int(d*SR))
def bentuk(x,a,k): t=np.arange(len(x))/SR; return x*np.minimum(t/a,1)*np.exp(-t*k)
def wus():
    t=tt(.42); x=bising(.42); e=np.sin(np.pi*np.clip(t/.42,0,1))**2.2; return (bp(x,350,1500)*(1-t/.42)+bp(x,1500,6000)*(t/.42))*e*.5
def deret(fs,jeda,total,f):
    o=np.zeros(int(total*SR))
    for i,q in enumerate(fs): h=f(q); a=int(i*jeda*SR); o[a:a+len(h)]+=h[:len(o)-a]
    return o
S={'wus':wus(),
 'dum':bentuk(sapuan(170,52,.4,22),.002,10)*.95+bentuk(bp(bising(.4),900,3500),.001,60)*.25,
 'dung':bentuk(sapuan(130,38,.9,14),.002,4.5)*1.1+bentuk(lp(bising(.9),900),.001,22)*.6,
 'pop':bentuk(np.sin(2*np.pi*np.cumsum(np.linspace(340,880,int(.11*SR)))/SR),.004,28)*.55,
 'tik':bentuk(nada(1900,.06,55)+.5*nada(3100,.06,80),.001,20)*.32,
 'ketik':bentuk(bp(bising(.05),1800,7000),.001,95)*.55,
 'klik':np.concatenate([bentuk(bp(bising(.05),1500,6000),.001,110),bentuk(bp(bising(.07),900,4000),.001,90)*.8])*.9,
 'gores':bp(bising(.34),1800,5200)*np.sin(np.pi*tt(.34)/.34)*.22,
 'pasang':deret([520,660,520,440],.09,.52,lambda f:bentuk(nada(f,.12,20),.003,8))*.4,
 'gigit':bentuk(sapuan(240,40,.7,16),.001,6)*1.0+np.pad(bentuk(bp(bising(.18),500,4200),.001,30),(0,int(.7*SR)-int(.18*SR)))*.9,
 'sedot':np.sin(2*np.pi*np.cumsum(np.geomspace(180,1500,int(.55*SR)))/SR)*np.sin(np.pi*tt(.55)/.55)**2*.22+bp(bising(.55),600,3000)*(tt(.55)/.55)**2*np.exp(-np.maximum(0,tt(.55)-.5)*60)*.3,
 'koin':deret([2100,2500,1950,2750,2300,2050,2600,1800,2200],.075,1.2,lambda f:bentuk(nada(f,.3,14)+.6*nada(f*2.41,.3,20),.001,6))*.16}
VOL={'wus':.34,'dum':.5,'dung':.62,'pop':.5,'tik':.5,'ketik':.35,'klik':.55,'gores':.5,'pasang':.45,'gigit':.62,'sedot':.6,'koin':.6}
fx=np.zeros(N+SR*2)
for j,at,v in R['sfx']:
    if j not in S: raise SystemExit(f'SFX "{j}" tidak dikenal. Pilihan: {", ".join(S)}')
    a=max(0,int((at-(.12 if j=="wus" else 0))*SR)); fx[a:a+len(S[j])]+=S[j]*VOL[j]*v
vo,_=sf.read(P/'build/vo.wav'); V=np.zeros(N+SR*2); a=int(R['V0']*SR); V[a:a+len(vo)]=vo; V=sosfilt(butter(2,80,'high',fs=SR,output='sos'),V)
mu=np.zeros(N+SR*2)
for nama,a,b in R.get('musik',[]):
    n=int((b-a)*SR); t=np.arange(n)/SR; x=np.zeros(n)
    if nama=='tegang':
        x=(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.3*t)+.35*np.sin(2*np.pi*110.6*t))*(.35+.4*t/t[-1])
        for i in range(int((b-a)/.5)): # detak jantung makin rapat
            q=int(i*.5*SR); h=bentuk(sapuan(80,42,.3,20),.004,12)*(.6 if i%2 else 1); x[q:q+len(h)]+=h[:max(0,n-q)]*(.6+.8*i/20)
    else:
        beat=60/104; akor=[[220,261.6,329.6,440],[174.6,220,261.6,349.2],[261.6,329.6,392,523.3],[196,246.9,293.7,392]]; pola=[0,2,1,3,2,1,3,2]
        for i in range(int((b-a)/(beat/2))):
            c=akor[(i//16)%4]; q=int(i*beat/2*SR); f=c[pola[i%8]]*2; h=bentuk(np.sin(2*np.pi*f*tt(.35))+.25*np.sin(2*np.pi*f*4*tt(.35))*np.exp(-tt(.35)*30),.003,11)*(.34 if i%2 else .5); x[q:q+len(h)]+=h[:max(0,n-q)]
            if i%4==0: h=bentuk(sapuan(110,45,.25,26),.002,14)*.9; x[q:q+len(h)]+=h[:max(0,n-q)]
            if i%4==2: h=bentuk(bp(bising(.08),4000,9000),.001,50)*.35; x[q:q+len(h)]+=h[:max(0,n-q)]
            if i%8==0: h=bentuk(np.sin(2*np.pi*c[0]/2*tt(beat*3)),.01,1.6)*.7; x[q:q+len(h)]+=h[:max(0,n-q)]
    f=int(.12*SR); x[:f]*=np.linspace(0,1,f); g=int((.8 if b>=R['total']-.1 else .15)*SR); x[-g:]*=np.linspace(1,0,g); mu[int(a*SR):int(a*SR)+n]+=x
env=sosfiltfilt(butter(1,5,'low',fs=SR,output='sos'),np.abs(V)); duck=1/(1+np.clip(env/.03,0,1)*1.1)
m=(V*1.0+fx*.34*(.6+.4*duck)+mu*.085*duck)[:N]; m*=.8/np.abs(m).max(); st=np.stack([m,m],1); sf.write(P/'build/mentah.wav',st,SR)
F='loudnorm=I=-14:TP=-1.5:LRA=9'; r=subprocess.run(['ffmpeg','-hide_banner','-i',P/'build/mentah.wav','-af',F+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(re.search(r'\{[^{}]*\}\s*$',r).group()); (P/'assets').mkdir(exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',P/'build/mentah.wav','-af',f"{F}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']},alimiter=limit=0.76:attack=2:release=60:level=disabled",'-ar','48000',P/'assets/mix.wav'],check=True)
# naikkan lagi ke -14 kalau limiter bikin turun
r=subprocess.run(['ffmpeg','-hide_banner','-i',P/'assets/mix.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; I=float(r.rsplit('I:',1)[1].split()[0])
subprocess.run(['ffmpeg','-v','error','-y','-i',P/'assets/mix.wav','-af',f"volume={-14-I:.2f}dB,aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=disabled",'-ar','48000',P/'build/mix2.wav'],check=True); (P/'build/mix2.wav').replace(P/'assets/mix.wav')
rasio=20*np.log10(np.sqrt((V[:N]**2).mean())/np.sqrt(((fx*.34+mu*.085)[:N]**2).mean())); print(f'mix.wav: suara {rasio:.1f} dB di atas musik+SFX')
