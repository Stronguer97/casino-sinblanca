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
// Matriz que lleva un punto de la foto al tapete: 200 puntos de lado sobre un círculo de radio r, a la altura y, centrado en z.
export const alTapete=(cam,[W,HH],[mx,my],y,z,r)=>{const m=new H.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements,f=i=>[m[i],m[8+i],m[4+i]*y+m[12+i]],X=f(0),Y=f(1),w=f(3),A=X.map((v,i)=>(v+w[i])*W/2+mx*w[i]),B=Y.map((v,i)=>(w[i]-v)*HH/2+my*w[i]),h=new H.Matrix3().set(...A,...B,...w).invert().elements,g=i=>[h[i],h[i+3],h[i+6]],x=g(0),q=g(1),k=g(2);
 return[...x.map((v,i)=>(v/r+k[i])*100),...q.map((v,i)=>((v-z*k[i])/r+k[i])*100),...k].map(v=>+v.toPrecision(7))};
export const fuera={};
// Foto de las capas que cumplen `ver`; las que cumplen `sombra` solo proyectan sombra y las que cumplen `tapa` solo ocultan lo que tienen detrás. `caja` recorta en puntos de pantalla.
export const foto=(n,cam,[W,HH],ver,sombra=()=>false,caja=[0,0,W,HH],tapa=()=>false)=>{for(const q of todo){const c=q.userData.capa,v=ver(c,q),k=!v&&tapa(c,q),f=!v&&!k&&sombra(c,q);q.visible=v||k||f;q.renderOrder=k?-1:0;for(const m of[q.material].flat()){m.colorWrite=v;m.depthWrite=!f}}
 R3.setSize(caja[2],caja[3]);cam.setViewOffset(W,HH,...caja);R3.render(S,cam);fuera[n]=R3.domElement.toDataURL('image/png')};

/* Un mapa visto desde arriba en ángulo, de 2·AN metros por LA. Cada mueble sale en su propia imagen para que los gatos pasen por detrás.
   `termina` hace las fotos y deja las medidas que lee www/sala.js. */
export const mapa=(AN,LA)=>{const U=44,FI=50*Math.PI/180,sf=Math.sin(FI),cf=Math.cos(FI),AR=200,solo=new Set(),IZ=(AN+1)*U,W=IZ*2,HH=AR+Math.ceil((LA+1.2)*sf*U),M=[];
 const cam=new H.OrthographicCamera(-IZ/U,IZ/U,AR/U,(AR-HH)/U,.1,120);cam.position.set(0,40*sf,40*cf);cam.lookAt(0,0,0);cam.updateMatrixWorld();const pr=(x,y,z)=>[IZ+x*U,AR+(z*sf-y*cf)*U];
 return{/* aparte: piezas que pueden no estar, así que no dan sombra a las demás */mueble:(n,z,f,aparte)=>{M.push({n,z});if(aparte)solo.add(n);enCapa(n,f)},
 sol(c='#ffe0b8',i=1.1){const l=new H.DirectionalLight(c,i);l.position.set(-6,16,LA/2+9);l.target.position.set(0,0,LA/2);l.castShadow=true;Object.assign(l.shadow.camera,{left:-16,right:16,top:20,bottom:-20,near:1,far:60});l.shadow.mapSize.set(4096,4096);l.shadow.bias=-.001;l.shadow.normalBias=.03;S.add(l,l.target)},
 termina(){const dim=[W,HH],esM=c=>c!=='suelo'&&!solo.has(c);foto('suelo',cam,dim,c=>c==='suelo',esM);
  for(const m of M){const b=new H.Box3();todo.filter(q=>q.userData.capa===m.n).forEach(q=>{q.updateMatrixWorld();b.expandByObject(q)});const p=[];for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z])p.push(pr(x,y,z));const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),x0=Math.floor(Math.min(...X)-2),y0=Math.floor(Math.min(...Y)-2),x1=Math.ceil(Math.max(...X)+2),y1=Math.ceil(Math.max(...Y)+2);m.c=[x0,y0,x1-x0,y1-y0];foto(m.n,cam,dim,c=>c===m.n,c=>esM(c)&&c!==m.n,m.c)}
  window.capas=fuera;window.medidas={u:U,sf:+sf.toFixed(5),cf:+cf.toFixed(5),x0:IZ,y0:AR,w:W,h:HH,an:AN,la:LA,muebles:M}}}};
