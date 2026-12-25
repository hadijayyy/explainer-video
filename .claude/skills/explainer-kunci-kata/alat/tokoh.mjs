// Presenter SVG orisinal. tipe: 'hijab' ("Mbak Cek") | 'kacamata' (cowok berkacamata). pose: 'diam' | 'tunjuk' | 'telepon' | 'hp' | 'jempol'. Ganti warna lewat opsi.
export function tokoh(id,{tipe='hijab',pose='diam',rambut='#231c1c',hijab='#1f6f61',hijab2='#175548',baju='#d8623a',kulit='#d79a73',garis='#1f1a17'}={}){
  const G=`stroke="${garis}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;
  const lengan=(d,x=0)=>`<path d="${d}" fill="none" stroke="${garis}" stroke-width="112" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${baju}" stroke-width="94" stroke-linecap="round" stroke-linejoin="round"/>`;
  const jari=(x,y,r,isi)=>`<g transform="translate(${x} ${y}) rotate(${r})">${isi}</g>`;
  const telapak=`<path d="M-38 34 Q-50 -10 -34 -40 Q0 -62 34 -40 Q50 -8 38 34 Z" fill="${kulit}" ${G}/>`;
  const garisJari=`<path d="M-12 -46 V-18 M12 -46 V-18" fill="none" stroke="${garis}" stroke-width="6" stroke-linecap="round"/>`;
  const hp=(w=96,h=176)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18" fill="${garis}" ${G}/><rect x="${-w/2+9}" y="${-h/2+13}" width="${w-18}" height="${h-26}" rx="8" fill="#f8f1e2"/>`;
  const P={diam:'',
    tunjuk:lengan('M150 800 Q40 730 60 560')+jari(62,500,-8,`<path d="M-16 -30 V-118 Q-16 -138 2 -138 Q20 -138 20 -118 V-30 Z" fill="${kulit}" ${G}/>${telapak}<path d="M-34 -4 Q-4 -20 30 -2" fill="none" stroke="${garis}" stroke-width="6"/>`),
    jempol:lengan('M150 800 Q40 760 70 620')+jari(74,556,0,`<path d="M-20 -26 Q-34 -92 -8 -112 Q16 -110 18 -34 Z" fill="${kulit}" ${G}/><rect x="-44" y="-40" width="92" height="84" rx="30" fill="${kulit}" ${G}/><path d="M2 -18 H44 M2 4 H46 M2 24 H42" stroke="${garis}" stroke-width="6" stroke-linecap="round"/>`),
    hp:lengan('M150 800 Q30 740 70 600')+jari(76,500,-8,hp(124,226))+jari(76,566,-8,`<path d="M-66 30 Q-70 -14 -44 -14 H46 Q70 -14 64 30 Q40 58 0 58 Q-44 58 -66 30Z" fill="${kulit}" ${G}/><path d="M-36 6 H40" stroke="${garis}" stroke-width="6" stroke-linecap="round"/>`),
    telepon:lengan('M150 800 Q20 720 116 470')+jari(134,340,10,hp(64,190))+jari(120,400,8,telapak+garisJari)};
  return `<svg id="${id}" class="tokoh" viewBox="-60 0 720 820" xmlns="http://www.w3.org/2000/svg">
<path d="M70 830 Q80 650 215 610 L385 610 Q520 650 530 830 Z" fill="${baju}" ${G}/>
<g id="${id}-kepala">
${tipe=='kacamata'?`<path d="M236 470 V600 Q300 668 364 600 V470Z" fill="${kulit}" ${G}/><path d="M240 520 Q300 566 360 520 V500 H240Z" fill="${garis}" opacity=".16"/>
<path d="M208 606 L236 572 Q300 660 364 572 L392 606 L346 690 L300 640 L254 690Z" fill="#fffaf0" ${G}/>
<ellipse cx="158" cy="346" rx="30" ry="42" fill="${kulit}" ${G}/><ellipse cx="442" cy="346" rx="30" ry="42" fill="${kulit}" ${G}/>
<path d="M300 130 C190 130 160 220 164 330 C168 450 236 516 300 516 C364 516 432 450 436 330 C440 220 410 130 300 130Z" fill="${kulit}" ${G}/>
<path d="M156 316 C128 220 142 128 216 104 C240 58 330 44 372 76 C446 78 480 160 446 316 C440 280 436 254 420 226 C372 236 330 220 306 192 C286 222 226 236 186 226 C168 254 160 280 156 316Z" fill="${rambut}" ${G}/>
<path d="M214 134 Q262 92 330 104 M352 112 Q396 122 414 160" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".2"/>
`:`<path d="M300 60 C120 60 84 210 96 350 C102 470 130 560 96 640 Q300 760 504 640 C470 560 498 470 504 350 C516 210 480 60 300 60Z" fill="${hijab}" ${G}/>
<path d="M150 560 Q290 680 440 566 M118 632 Q270 716 420 660" fill="none" stroke="${hijab2}" stroke-width="12" stroke-linecap="round"/>
<path d="M300 140 C182 140 158 240 164 330 C172 446 236 500 300 500 C364 500 428 446 436 330 C442 240 418 140 300 140Z" fill="${kulit}" ${G}/>
<path d="M170 262 C190 170 246 150 300 150 C354 150 410 170 430 262 C396 206 350 190 300 190 C250 190 204 206 170 262Z" fill="${hijab2}"/>
`}<ellipse cx="206" cy="392" rx="28" ry="17" fill="#e2725b" opacity=".55"/><ellipse cx="394" cy="392" rx="28" ry="17" fill="#e2725b" opacity=".55"/>
<path ${tipe=='kacamata'?'transform="translate(0 -8)"':''} d="M204 262 Q232 242 262 258 M338 258 Q368 242 396 262" fill="none" stroke="${garis}" stroke-width="13" stroke-linecap="round"/>
<g id="${id}-buka"><ellipse cx="236" cy="326" rx="33" ry="39" fill="#fffdf6" ${G} stroke-width="7"/><ellipse cx="364" cy="326" rx="33" ry="39" fill="#fffdf6" ${G} stroke-width="7"/><circle cx="240" cy="330" r="18" fill="${garis}"/><circle cx="360" cy="330" r="18" fill="${garis}"/><circle cx="247" cy="322" r="6" fill="#fff"/><circle cx="367" cy="322" r="6" fill="#fff"/></g>
<g id="${id}-tutup"><path d="M204 330 Q236 352 268 330 M332 330 Q364 352 396 330" fill="none" stroke="${garis}" stroke-width="10" stroke-linecap="round"/></g>
${tipe=='kacamata'?`<g fill="#fff" fill-opacity=".16" stroke="${garis}" stroke-width="12" stroke-linejoin="round"><rect x="182" y="274" width="104" height="100" rx="34"/><rect x="314" y="274" width="104" height="100" rx="34"/><path d="M286 314 Q300 302 314 314 M182 308 L160 300 M418 308 L440 300" fill="none" stroke-linecap="round"/></g>`:''}
<path d="M294 366 Q306 380 316 368" fill="none" stroke="${garis}" stroke-width="8" stroke-linecap="round"/>
<path id="${id}-m0" d="M262 424 Q300 450 338 424" fill="none" stroke="${garis}" stroke-width="10" stroke-linecap="round"/>
<path id="${id}-m1" d="M272 420 Q300 412 328 420 Q322 444 300 444 Q278 444 272 420Z" fill="#6d1518" ${G} stroke-width="7"/>
<path id="${id}-m2" d="M266 416 Q300 406 334 416 Q330 458 300 460 Q270 458 266 416Z" fill="#6d1518" ${G} stroke-width="7"/>
<g id="${id}-m3"><path d="M258 412 Q300 400 342 412 Q340 472 300 474 Q260 472 258 412Z" fill="#6d1518" ${G} stroke-width="7"/><path d="M268 416 Q300 408 332 416 L330 428 Q300 422 270 428Z" fill="#fffdf6"/><path d="M276 460 Q300 442 324 460 Q312 470 300 470 Q286 470 276 460Z" fill="#e8706a"/></g>
</g><g id="${id}-tangan">${P[pose]}</g></svg>`}
