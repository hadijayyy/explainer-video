#!/usr/bin/env python3
"""Foto -> stiker transparan bergaris tepi. python stiker.py foto.png keluar.png   (butuh: pip install "rembg[cpu]")
Foto cuma dipotong dari latarnya. Wajah tidak diubah."""
import sys; import numpy as np; from PIL import Image,ImageFilter; from rembg import remove,new_session
im=Image.open(sys.argv[1]).convert('RGB'); o=remove(im,session=new_session('isnet-general-use'),alpha_matting=True,alpha_matting_foreground_threshold=240,alpha_matting_background_threshold=15,alpha_matting_erode_size=12)
o=o.crop(o.getbbox()); T=34; W=Image.new('RGBA',(o.width+2*T,o.height+T),(0,0,0,0)); W.paste(o,(T,T)); a=W.split()[3]
# isi bawah diteruskan supaya garis tidak menutup sisi bawah
def lebar(px): return a.point(lambda v:255 if v>90 else 0).filter(ImageFilter.GaussianBlur(4)).filter(ImageFilter.MaxFilter(px*2+1)).filter(ImageFilter.GaussianBlur(3)).point(lambda v:max(0,min(255,(v-96)*4)))
out=Image.new('RGBA',W.size,(0,0,0,0))
for px,c in ((20,(20,20,24,255)),(13,(255,250,240,255))): out.paste(Image.new('RGBA',W.size,c),(0,0),lebar(px))
out.alpha_composite(W); out.save(sys.argv[2]); print(out.size)
