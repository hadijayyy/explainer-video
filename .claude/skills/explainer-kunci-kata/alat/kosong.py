#!/usr/bin/env python3
"""Cari area gambar yang kosong (satu warna rata) di MP4 jadi. python kosong.py <proyek> <video.mp4>"""
import subprocess,sys,json,pathlib,numpy as np
P,O=pathlib.Path(sys.argv[1]),sys.argv[2]; h,w=144,108
r=subprocess.run(['ffmpeg','-v','error','-i',O,'-vf','crop=1080:1440:0:0,scale=108:144','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True,check=True).stdout
x=np.frombuffer(r,np.uint8).reshape(-1,h,w,3).astype(float); k=np.where(x.std(axis=(1,2)).mean(1)<6)[0]; B=json.loads((P/'build/rencana.json').read_text()).get('beats',[]); n=0
for g in np.split(k,np.where(np.diff(k)>1)[0]+1) if len(k) else []:
    if len(g)>=4: n+=1; t=g[0]/30; print(f"✗ kosong {len(g)} frame di {t:.2f} dtk, adegan {[b['id'] for b in B if b['mulai']-.02<=t<b['selesai']]}")
print(f'{n} area kosong' if n else f'tidak ada area kosong ({len(k)} frame transisi)'); sys.exit(n>0)
