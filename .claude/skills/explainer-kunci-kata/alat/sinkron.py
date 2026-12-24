#!/usr/bin/env python3
"""Transkrip balik MP4 jadi, lalu bandingkan waktu tiap kata dengan build/kata.json. python sinkron.py <proyek> <video.mp4>"""
import sys,json,re,subprocess,numpy as np
from faster_whisper import WhisperModel
P,V=sys.argv[1:3]; x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,dtype='float32')
K=json.load(open(P+'/build/kata.json'))['kata']; V0=json.load(open(P+'/build/rencana.json')).get('V0',.3)
s,_=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4).transcribe(x,language='id',beam_size=3,word_timestamps=True)
W=[w for g in s for w in g.words]; print(' '.join(w.word.strip() for w in W))
n=lambda s:re.sub('[^a-z]','',s.lower()); d=[]; j=0
for k in K:
    for q in range(j,min(j+8,len(W))):
        if n(W[q].word)==n(k['text']) and len(n(k['text']))>3: d.append((W[q].start-k['start']-V0,k['text'],k['start']+V0)); j=q+1; break
a=np.array([z[0] for z in d]); print(f'{len(d)} kata cocok, selisih tengah {np.median(a):.3f}, p90 {np.percentile(np.abs(a),90):.3f}')
for z in d:
    if abs(z[0])>.35: print(f'  beda {z[0]:+.2f} "{z[1]}" di {z[2]:.2f}')
