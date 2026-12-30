// Taller compartido por las escenas: materiales con textura de píxeles, luces y fotos por capas.
import * as H from 'three';
export{H};
let s=5;export const r=()=>(s=s*16807%2147483647)/2147483647;
export const S=new H.Scene(),K=2,todo=[],luces=[];
const R3=new H.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R3.setPixelRatio(K);R3.setClearColor(0,0);R3.shadowMap.enabled=true;R3.shadowMap.type=H.PCFSoftShadowMap;R3.toneMapping=H.ACESFilmicToneMapping;
export const exposicion=v=>R3.toneMappingExposure=v;
let capa='';export const enCapa=(n,f)=>{const a=capa;capa=n;f();capa=a};
export const tx=(w,h,f,rx=1,ry=1)=>{const k=new OffscreenCanvas(w,h);T=k.getContext('2d');f();const t=new H.CanvasTexture(k);t.magFilter=t.minFilter=H.NearestFilter;t.generateMipmaps=false;t.wrapS=t.wrapT=H.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=H.SRGBColorSpace;return t};
export const mt=(map,o={})=>new H.MeshStandardMaterial({map,roughness:.75,...o}),lit=(map,i=.6,o={})=>mt(map,{emissive:'#fff',emissiveMap:map,emissiveIntensity:i,...o}),col=(c,o={})=>new H.MeshStandardMaterial({color:c,roughness:.6,...o}),neon=(c,k=1.6)=>new H.MeshBasicMaterial({color:new H.Color(c).multiplyScalar(k)});
export const add=(ge,m,x,y,z)=>{const q=new H.Mesh(ge,Array.isArray(m)?m.map(a=>a.clone()):m.clone());q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;q.userData.capa=capa;todo.push(q);S.add(q);return q},bx=(w,h,d,m,x,y,z)=>add(new H.BoxGeometry(w,h,d),m,x,y,z),pl=(w,h,m,x,y,z)=>add(new H.PlaneGeometry(w,h),m,x,y,z),cil=(a,b,h,m,x,y,z,n=20)=>add(new H.CylinderGeometry(a,b,h,n),m,x,y,z);
export const spr=(w,h,f,x,y,z,sc=1/22,em=.16)=>{const t=tx(w,h,f),q=pl(w*sc,h*sc,em?lit(t,em,{alphaTest:.5,side:2,roughness:.9}):mt(t,{alphaTest:.5,side:2}),x,y+h*sc/2,z);q.customDepthMaterial=new H.MeshDepthMaterial({depthPacking:H.RGBADepthPacking,map:t,alphaTest:.5});return q};
export const gold=col('#e8a030',{roughness:.35,metalness:.5});
export const pt=(c,i,x,y,z,d=9)=>{const l=new H.PointLight(c,i,d,1.7);l.position.set(x,y,z);S.add(l)};
export const madera=(a='#8a4a30',b='#6a3424',c='#a86040')=>tx(32,32,()=>{R(0,0,32,32,a);for(let y=0;y<32;y+=8){R(0,y,32,1,b);R(0,y+1,32,1,c);for(let i=0;i<5;i++)R(r()*28,y+3+r()*4,3+r()*5,1,b)}});
export const fuera={};
// Foto de las capas que cumplen `ver`; las que cumplen `sombra` solo proyectan sombra. `caja` recorta en puntos de pantalla.
export const foto=(n,cam,[W,HH],ver,sombra=()=>false,caja=[0,0,W,HH])=>{for(const q of todo){const c=q.userData.capa,v=ver(c,q),f=!v&&sombra(c,q);q.visible=v||f;for(const m of[q.material].flat()){m.colorWrite=!f;m.depthWrite=!f}}
 R3.setSize(caja[2],caja[3]);cam.setViewOffset(W,HH,...caja);R3.render(S,cam);fuera[n]=R3.domElement.toDataURL('image/png')};
