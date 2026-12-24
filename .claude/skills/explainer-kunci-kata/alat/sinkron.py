#!/usr/bin/env python3
"""Transkrip balik MP4 jadi, lalu bandingkan waktu tiap kata dengan build/kata.json. python sinkron.py <proyek> <video.mp4>"""
import sys,json,re,subprocess,numpy as np
from faster_whisper import WhisperModel
P,V=sys.argv[1:3]; x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,dtype='float32')
K=json.load(open(P+'/build/kata.json'))['kata']; V0=json.load(open(P+'/build/rencana.json')).get('V0',.3)
s,_=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4).transcribe(x,language='id',beam_size=3,word_timestamps=True)
W=[w for g in s for w in g.words]; print(' '.join(w.word.strip() for w in W))
from difflib import SequenceMatcher
n=lambda s:re.sub('[^a-z]','',s.lower()); d=[]; A=[n(k['text']) for k in K]; C=[n(w.word) for w in W]
for b in SequenceMatcher(None,A,C,autojunk=False).get_matching_blocks():
    for i in range(b.size):
        k=K[b.a+i]
        if len(A[b.a+i])>3: d.append((W[b.b+i].start-k['start']-V0,k['text'],k['start']+V0))
a=np.array([z[0] for z in d]); print(f'{len(d)} kata cocok, selisih tengah {np.median(a):.3f}, p90 {np.percentile(np.abs(a),90):.3f}')
for z in d:
    if abs(z[0])>.35: print(f'  beda {z[0]:+.2f} "{z[1]}" di {z[2]:.2f}')
