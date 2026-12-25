#!/usr/bin/env python3
"""Cari gambar yang loncat sekejap lalu balik (1-3 frame): python3 loncat.py <video.mp4 | folder frame> ...
Frame n beda jauh dari n-1 dan dari n+k, padahal n-1 dan n+k mirip."""
import subprocess,sys,os,numpy as np
buruk=0
for p in sys.argv[1:]:
    src=['-framerate','30','-i',p+'/%05d.jpg'] if os.path.isdir(p) else ['-i',p]
    r=subprocess.run(['ffmpeg','-v','error',*src,'-vf','scale=54:96:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.uint8).reshape(-1,96*54*3).astype(np.float32); hit=[]; n=1
    while n<len(x)-1:
        for k in (1,2,3):
            if n+k>=len(x): break
            masuk,keluar,sama=(np.abs(x[n]-x[n-1]).mean(),np.abs(x[n+k]-x[n+k-1]).mean(),np.abs(x[n+k]-x[n-1]).mean())
            if min(masuk,keluar)>9 and sama<.35*min(masuk,keluar): hit.append((n,k,round(float(masuk)),round(float(sama),1))); n+=k; break
        n+=1
    buruk+=len(hit); print(p.split('/')[-1],len(x),'frame, loncat sekejap (frame, lama, beda, beda sisi):',hit or 'tidak ada')
sys.exit(buruk>0)
