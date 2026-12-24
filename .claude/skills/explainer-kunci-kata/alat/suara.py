#!/usr/bin/env python3
"""naskah.json -> build/vo.wav + build/kata.json (waktu tiap kata).

Tiap baris naskah: {"id":"h1","teks":"Kode {OTP|o te pe} kamu","jeda":0.24}
{tulisan|ucapan} = yang tampil di caption | yang dibaca TTS. Satu {..} = satu kata caption.
Tiap baris dibuat sampai `take` kali, ditranskrip balik, dan yang paling cocok yang dipakai.
Hasil di-cache per baris: ganti satu kalimat = cuma kalimat itu yang dibuat ulang.
"""
import sys,re,json,hashlib,pathlib,warnings
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
warnings.filterwarnings('ignore')
P=pathlib.Path(sys.argv[1]).resolve(); N=json.loads((P/'naskah.json').read_text()); B=P/'build'; C=P/'suara'; B.mkdir(parents=True,exist_ok=True); C.mkdir(parents=True,exist_ok=True)
SR=44100
SATUAN='nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split()
def angka(m):
    n=int(m.group())
    if n<12: return SATUAN[n]
    if n<20: return SATUAN[n-10]+' belas'
    if n<100: return SATUAN[n//10]+' puluh'+(' '+SATUAN[n%10] if n%10 else '')
    return m.group()
norm=lambda s:re.sub(r'[^a-z0-9]','',re.sub(r'\d+',angka,s.lower().replace('%',' persen')))
def jarak(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
def pecah(teks):
    """-> [(tulisan, ucapan)] per kata caption; tanda baca ikut ke tulisan."""
    out=[]
    for m in re.finditer(r'(\S*?)\{([^|}]+)\|([^}]+)\}(\S*)|(\S+)',teks):
        if m.group(5): out.append((m.group(5),m.group(5)))
        else: out.append((m.group(1)+m.group(2)+m.group(4),m.group(1)+m.group(3)+m.group(4)))
    return out
_m={}
def tts():
    if 'tts' not in _m:
        from supertonic import TTS; _m['tts']=TTS(auto_download=True)
    return _m['tts']
def vox(ucap,benih):
    # VoxCPM2 (Apache-2.0, ~5 GB, CPU sekitar 6x durasi). Suara = klon suara-acuan/<suara>.wav + .txt
    import torch,subprocess,tempfile,os
    if 'vox' not in _m:
        from voxcpm import VoxCPM; _m['vox']=VoxCPM.from_pretrained(os.environ.get('VOXCPM_MODEL','openbmb/VoxCPM2'),load_denoiser=False,optimize=False,device='cpu')
    r=pathlib.Path(__file__).resolve().parents[1]/'suara-acuan'/f"{N['suara']}.wav"; torch.manual_seed(101+benih)
    w=_m['vox'].generate(text=ucap,prompt_wav_path=str(r),prompt_text=r.with_suffix('.txt').read_text().strip(),reference_wav_path=str(r),cfg_value=2.0,inference_timesteps=10)
    with tempfile.TemporaryDirectory() as d:
        sf.write(d+'/a.wav',w,_m['vox'].tts_model.sample_rate); subprocess.run(['ffmpeg','-v','error','-i',d+'/a.wav','-af',f"atempo={N.get('kecepatan',.92)}",'-ar',str(SR),'-ac','1',d+'/b.wav'],check=True); return sf.read(d+'/b.wav')[0]
def asr(x):
    if 'asr' not in _m:
        from faster_whisper import WhisperModel; _m['asr']=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
    s,_=_m['asr'].transcribe(resample_poly(x,160,441).astype('float32'),language=N.get('bahasa','id'),beam_size=5)
    return ' '.join(k.text for k in s).strip()
def fa(x,kata):
    import torch,torchaudio.functional as F
    if 'fa' not in _m:
        from torchaudio.pipelines import MMS_FA as b; _m['fa']=(b.get_model().eval(),b.get_dict())
    model,D=_m['fa']; bersih=[re.sub(r"[^a-z']",'',k.lower().replace('-','')) or '*' for k in kata]
    w=resample_poly(x,160,441).astype('float32')
    with torch.inference_mode():
        e,_=model(torch.from_numpy(w)[None]); e=torch.log_softmax(e,-1)
        tok=[[D[c] for c in k if c in D] for k in bersih]
        a,s=F.forced_align(e,torch.tensor([[t for k in tok for t in k]],dtype=torch.int32),blank=0)
        sp=F.merge_tokens(a[0],s[0].exp())
    r=len(w)/e.shape[1]/16000; out=[]; i=0
    for k in tok: g=sp[i:i+len(k)]; i+=len(k); out.append((g[0].start*r,g[-1].end*r))
    return out
def potong(x):
    f=int(.01*SR); r=np.array([np.sqrt((x[i:i+f]**2).mean()) for i in range(0,len(x)-f,f)]); on=np.where(r>r.max()*.03)[0]
    a=max(0,on[0]*f-int(.02*SR)); z=min(len(x),(on[-1]+1)*f+int(.05*SR)); x=x[a:z].copy()
    n=int(.008*SR); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n)
    v=np.sqrt((x[np.abs(x)>.02]**2).mean()); return x*(.11/v)
def baris(L):
    kata=pecah(L['teks']); ucap=' '.join(u for _,u in kata); tulis=' '.join(t for t,_ in kata)
    # "kamu" -> potongan kata ucapan supaya {OTP|o te pe} tetap satu kata caption
    VOX=N.get('mesin')=='voxcpm'
    kunci=hashlib.sha1(json.dumps([N['suara'],N.get('kecepatan',1.05),ucap,L.get('ulang',0)]+(['voxcpm'] if VOX else [])).encode()).hexdigest()[:12]
    fw,fj=C/f'{kunci}.wav',C/f'{kunci}.json'
    if not fj.exists():
        best=None; st=None if VOX else tts().get_voice_style(voice_name=N['suara'])
        for k in range(N.get('take',4)):
            if VOX: w=vox(ucap,k+10*L.get('ulang',0))
            else: w,_=tts().synthesize(ucap,voice_style=st,lang=N.get('bahasa','id'),speed=N.get('kecepatan',1.05),total_steps=12)
            x=potong(np.asarray(w,dtype='float64').squeeze()); h=asr(x)
            salah=min(jarak(norm(h),norm(tulis)),jarak(norm(h),norm(ucap)))/max(1,len(norm(tulis)))
            if best is None or salah<best[0]: best=(salah,x,h)
            if salah<=(.04 if VOX else 0): break   # VoxCPM lambat; selisih kecil biasanya cuma ejaan (nggak/enggak)
        salah,x,h=best; pot=[p for _,u in kata for p in u.split()]; w=fa(x,pot); i=0; ws=[]
        for t,u in kata: n=len(u.split()); ws.append(dict(text=t,start=w[i][0],end=w[i+n-1][1])); i+=n
        sf.write(fw,x,SR); fj.write_text(json.dumps(dict(salah=salah,dengar=h,kata=ws)))
    return sf.read(fw)[0],json.loads(fj.read_text()),tulis
potongan=[]; semua=[]; t=0; ragu=[]
for L in N['baris']:
    x,m,tulis=baris(L)
    # jeda di dalam baris yang kelewat panjang dipotong dari tengah
    for a,b in zip(m['kata'],m['kata'][1:]):
        g=b['start']-a['end']
        if g>.75:
            c=int((a['end']+g/2)*SR); n=int((g-.6)*SR/2); x=np.concatenate([x[:c-n],x[c+n:]]); i=m['kata'].index(b)
            for k in m['kata'][i:]: k['start']-=2*n/SR; k['end']-=2*n/SR
    for w in m['kata']: semua.append(dict(text=w['text'],start=round(t+w['start'],3),end=round(t+w['end'],3),baris=L['id']))
    if m['salah']>.08: ragu.append((L['id'],round(m['salah'],2),tulis,m['dengar']))
    j=L.get('jeda',.24); potongan+= [x,np.zeros(int(j*SR))]; t+=(len(x)+int(j*SR))/SR
sf.write(B/'vo.wav',np.concatenate(potongan),SR); (B/'kata.json').write_text(json.dumps(dict(durasi=round(t,3),kata=semua),ensure_ascii=False,indent=0))
print(f"vo {t:.1f} dtk, {len(semua)} kata, {len(N['baris'])} baris")
for r in ragu: print('RAGU',*r,sep=' | ')
