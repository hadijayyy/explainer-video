// Sidik jari satu frame 3D tanpa menggambarnya: semua yang menentukan piksel (kamera, cahaya, benda, bahan, tekstur) dijadikan satu angka.
// Sidik sama = gambar sama, jadi frame lama dipakai ulang. Kalau menambah jenis bahan/cahaya baru, pastikan sifatnya ikut dibaca di sini.
let a=0,b=0; const buf=new DataView(new ArrayBuffer(8));
const i32=x=>{a=Math.imul(a^x,0x01000193);b=Math.imul((b^x)+0x9e3779b9|0,0x85ebca6b);b^=b>>>13};
const num=x=>{if(typeof x!='number'||!isFinite(x)){i32(x===Infinity?7:x?1:0);return} buf.setFloat64(0,Math.round(x*1e5));i32(buf.getInt32(0));i32(buf.getInt32(4))};
const arr=e=>{for(let i=0;i<e.length;i++)num(e[i])}; const str=s=>{for(let i=0;i<s.length;i++)i32(s.charCodeAt(i));i32(-1)};
const terpisah=f=>{const x=a,y=b;a=0x811c9dc5|0;b=0x1b873593;f();const h=[a,b];a=x;b=y;return h};
const geo=new Map(),teks=new Map();
const gGeo=g=>{const v=Object.values(g.attributes).reduce((s,x)=>s+x.version,0)+(g.index?.version??0);let c=geo.get(g.uuid);if(!c||c.v!=v){c={v,h:terpisah(()=>{for(const [k,x]of Object.entries(g.attributes)){str(k);arr(x.array)}if(g.index)arr(g.index.array);num(g.drawRange.start);num(g.drawRange.count)})};geo.set(g.uuid,c)}i32(c.h[0]);i32(c.h[1])};
const gTeks=t=>{let c=teks.get(t.uuid);if(!c||c.v!=t.version){c={v:t.version,h:terpisah(()=>{const m=t.image;if(m?.getContext){i32(m.width);i32(m.height);const d=new Uint32Array(m.getContext('2d').getImageData(0,0,m.width,m.height).data.buffer);for(let i=0;i<d.length;i++)i32(d[i])}else str(m?.src??t.uuid)})};teks.set(t.uuid,c)}i32(c.h[0]);i32(c.h[1]);for(const k of['wrapS','wrapT','anisotropy','flipY','colorSpace'])str(String(t[k]));arr(t.offset.toArray());arr(t.repeat.toArray());num(t.rotation)};
const LEWAT=new Set(['uuid','name','version','id','userData','_listeners']);
const gBahan=m=>{str(m.type);for(const k in m){if(LEWAT.has(k))continue;const v=m[k];if(v==null||typeof v=='function')continue;if(typeof v=='number'||typeof v=='boolean'){str(k);num(+v)}else if(typeof v=='string'){str(k);str(v)}else if(v.isColor||v.isVector2||v.isVector3){str(k);arr(v.toArray())}else if(v.isTexture){str(k);gTeks(v)}}};
export function sidik(S,C,R){a=0x811c9dc5|0;b=0x1b873593; S.updateMatrixWorld();C.updateMatrixWorld();
  arr(C.matrixWorld.elements);arr(C.projectionMatrix.elements);num(R.toneMappingExposure);num(S.environmentIntensity);num(S.backgroundIntensity??1);if(S.background?.isColor)arr(S.background.toArray());if(S.fog){arr(S.fog.color.toArray());num(S.fog.near);num(S.fog.far)}
  S.traverseVisible(o=>{if(o.isLight){if(!o.intensity)return;str(o.type);arr(o.matrixWorld.elements);arr(o.color.toArray());for(const k of['intensity','distance','decay','angle','penumbra'])num(o[k]??0);if(o.groundColor)arr(o.groundColor.toArray());if(o.target)arr(o.target.getWorldPosition(o.position.clone()).toArray());if(o.shadow&&o.castShadow){num(o.shadow.bias);num(o.shadow.normalBias);num(o.shadow.radius);arr(o.shadow.camera.projectionMatrix.elements)}}
    else if(o.geometry){arr(o.matrixWorld.elements);num(+o.castShadow);num(+o.receiveShadow);num(o.renderOrder);gGeo(o.geometry);if(o.instanceMatrix){num(o.count);arr(o.instanceMatrix.array);if(o.instanceColor)arr(o.instanceColor.array)}for(const m of[].concat(o.material))gBahan(m)}});
  return (a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')}
