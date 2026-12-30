/* El casino por dentro: un mapa por el que anda tu gato.
   Las medidas van en metros: x a lo ancho (0 es el pasillo) y z hacia la calle. Se dibuja en arte/sala.html.
   Para ampliar: añadir el mueble en arte/, su CHOQUE y su LUGAR. */
window.Sala=(()=>{
const{azar,lim,ease,luz,pon,nitida,suave}=Escenario;
const LUGAR=[
 {id:'miau',n:'Miau',que:'Jugar',x:-8.1,z:3.4,mira:'e',m:['miau1'],alto:2.9},
 {id:'miau',n:'Miau',que:'Jugar',x:-5.7,z:3.4,mira:'e',m:['miau2'],alto:2.9,otra:1},
 {id:'recepcion',n:'Recepción',que:'Comprar fichas',x:6.2,z:21.6,mira:'e',m:['recepcion','casilleros'],alto:1.4},
 {id:'vestidor',n:'Vestidor',que:'Cambiarme',x:-6.2,z:19.5,mira:'e',m:['vestidor','perchero','sombreros'],alto:3},
 {id:'bar',n:'Bar Paco',que:'Mirar',x:-3.1,z:3.4,mira:'e',m:['bar'],alto:2.9,pronto:1},
 {id:'neon',n:'Neón',que:'Mirar',x:3.1,z:3.4,mira:'e',m:['neon'],alto:2.9,pronto:1},
 {id:'blackjack',n:'Blackjack',que:'Mirar',x:-6.2,z:13.6,mira:'e',m:['blackjack'],alto:1.2,pronto:1},
 {id:'ruleta',n:'Ruleta',que:'Mirar',x:6.2,z:13.6,mira:'e',m:['ruleta'],alto:1.2,pronto:1},
 {id:'barra',n:'Barra',que:'Pedir algo',x:7.4,z:4,mira:'e',m:['barra','botellas'],alto:1.3},
 {id:'suerte',n:'Gato de la suerte',que:'Acariciar',x:0,z:13.5,mira:'e',m:['suerte'],alto:3.6},
 {id:'obras',n:'Puerta cerrada',que:'Mirar',x:0,z:1.3,mira:'e',alto:2.9,caja:[-1.4,0,1.4,.6]},
 {id:'calle',n:'La calle',que:'Salir',x:0,z:25.4,mira:'f',alto:.4,caja:[-1.7,25.7,1.7,27]}];
// Rectángulos por los que no se pasa: x0, z0, x1, z1
const CHOQUE=[[-9.1,0,-2,2.9],[2.1,0,4.2,2.9],[5.1,0,10,3.4],[-8.200,10.2,-4.2,12.9],[4.4,10.2,8,12.9],[-1.25,10.6,1.25,12.6],[3.6,17.4,8.8,20.8],[-8.6,17.6,-3.8,18.3],[-9.5,20,-7.4,20.6],[-4.95,19.9,-3.3,20.7],
 [-9.7,7,-8.4,9.500],[8.4,7,9.7,9.5],...[[-9.3,4.4],[9.3,5],[-9.3,15],[9.3,15],[-2.6,24.9],[2.6,24.9],[-9.3,24.8],[9.3,24.8],[-1.9,6.6],[1.9,6.6],[-1.9,17],[1.9,17]].map(([x,z])=>[x-.3,z-.25,x+.3,z+.25])];
const RADIO=.34,LX=9.65,Z0=.75,Z1=25.7;
const PERSONAL=[{de:'levi',x:-6.2,z:10,lleva:{cab:'chistera',cue:'pajarita',cue2:'chaleco'},di:['Hoy no se reparte. Las cartas están en la tintorería.','Yo nunca voy de farol. Casi nunca.','El veintiuno es un número precioso.']},
 {de:'nami',x:6.2,z:10,lleva:{cue:'pajarita',cue2:'chaleco'},di:['Si la bola se mueve, la persigo. No lo puedo evitar.','La ruleta abre pronto. La estoy engrasando.','Rojo. O negro. O verde.']},
 {de:'lumiere',x:6.2,z:19.2,lleva:{cue:'perlas'},di:['¡Bienvenido! Las fichas, aquí conmigo.','Aceptamos todas las tarjetas que no existen.','Tu dinero de mentira está a salvo.']},
 {de:'nobara',x:7.1,z:1.9,lleva:{cab:'flor',cue:'panuelo'},di:['¿Leche templada o del tiempo?','Lo he visto todo. Con un ojo me basta.','Invita la casa. La casa no paga.']}];
let M,V={},t=0,W=390,A=844,esc=1,yo,gente=[],quien={de:'isa'},cam={x:0,z:22},palo=null,dedo=null,meta=null,cerca=null,avisa=()=>{},habla=()=>{},vibra=0,quieta=false,paseo=0;

/* ---------- Caminos ---------- */
const libre=(x,z,r=RADIO)=>Math.abs(x)<=LX&&z>=Z0&&z<=Z1&&!CHOQUE.some(([a,b,c,d])=>x>a-r&&x<c+r&&z>b-r&&z<d+r);
const CEL=.4,NX=49,NZ=64,aX=i=>-9.6+i*CEL,aZ=j=>.8+j*CEL;let malla;
const recto=(a,b)=>{const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.12);for(let i=1;i<=n;i++)if(!libre(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,RADIO-.02))return false;return true};
const celda=p=>{let m=1e9,k=-1;const ci=Math.round((p.x+9.6)/CEL),cj=Math.round((p.z-.8)/CEL);for(let r=0;r<16&&k<0;r++)for(let j=Math.max(0,cj-r);j<=Math.min(NZ-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(NX-1,ci+r);i++)if(malla[j*NX+i]){const d=Math.hypot(aX(i)-p.x,aZ(j)-p.z);if(d<m){m=d;k=j*NX+i}}return k};
// A* sobre la malla y luego se quitan las esquinas que sobran
const camino=(a,b)=>{const q0=libre(b.x,b.z);if(q0&&recto(a,b))return[b];const s=celda(a),e=celda(b);if(s<0||e<0)return[];
 const g=new Float32Array(NX*NZ).fill(1e9),de=new Int32Array(NX*NZ).fill(-1),ab=[s],f=new Float32Array(NX*NZ),h=k=>Math.hypot(k%NX-e%NX,(k/NX|0)-(e/NX|0));g[s]=0;f[s]=h(s);const ya=new Uint8Array(NX*NZ);
 while(ab.length){let mi=0;for(let i=1;i<ab.length;i++)if(f[ab[i]]<f[ab[mi]])mi=i;const k=ab.splice(mi,1)[0];if(k===e)break;if(ya[k])continue;ya[k]=1;const i=k%NX,j=k/NX|0;
  for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){const I=i+di,J=j+dj,n=J*NX+I;if((!di&&!dj)||I<0||J<0||I>=NX||J>=NZ||!malla[n]||ya[n]||(di&&dj&&(!malla[j*NX+I]||!malla[J*NX+i])))continue;const c=g[k]+Math.hypot(di,dj);if(c<g[n]){g[n]=c;f[n]=c+h(n);de[n]=k;ab.push(n)}}}
 if(e!==s&&de[e]<0)return[];const p=q0?[b]:[];for(let k=e;k!==s&&k>=0;k=de[k])p.unshift({x:aX(k%NX),z:aZ(k/NX|0)});
 const r=[];let o=a;for(let i=0;i<p.length;){let j=p.length-1;while(j>i&&!recto(o,p[j]))j--;r.push(p[j]);o=p[j];i=j+1}return r};

/* ---------- Gatos ---------- */
const enX=x=>M.x0+x*M.u,enY=z=>M.y0+z*M.sf*M.u;
const texturas=g=>{const s=nitida(Gatos.hoja(g)).source,o={};Gatos.VISTAS.forEach((v,j)=>o[v]=Array.from({length:Gatos.COLS},(_,i)=>new PIXI.Texture({source:s,frame:new PIXI.Rectangle(i*Gatos.W,j*Gatos.H,Gatos.W,Gatos.H)})));o.source=s;return o};
const crea=(g,x,z)=>{const c=new PIXI.Container(),s=new PIXI.Graphics().ellipse(0,0,19,8).fill({color:0x0a0418,alpha:.45}),q=new PIXI.Sprite();q.anchor.set(.5,51/54);c.addChild(s,q);V.cosas.addChild(c);const a={c,q,s,x,z,v:'f',and:0,ciego:azar(1,4),feliz:0,salto:9,ruta:[],vel:0,fase:azar(0,6),ras:0};viste(a,g);return a};
const viste=(a,g)=>{const v=a.tex;a.g=g;a.tex=texturas(g);a.tam=1.72*(Gatos.raza(g).tam||1);a.q.texture=a.tex[a.v][0];if(v)v.source.destroy()};
const mueve=(a,vx,vz,dt)=>{const x=a.x+vx*dt,z=a.z+vz*dt;let m=0;if(libre(x,a.z)){m+=Math.abs(x-a.x);a.x=x}if(libre(a.x,z)){m+=Math.abs(z-a.z);a.z=z}
 // si roza una esquina, resbala por el lado
 if(m<1e-4&&(vx||vz)){for(const k of[1,-1]){const X=a.x+k*Math.abs(vz)*dt*.7,Z=a.z+k*Math.abs(vx)*dt*.7;if(vz&&libre(X,a.z)&&libre(X+k*.25,a.z+Math.sign(vz)*.2)){a.x=X;m=1;break}if(vx&&libre(a.x,Z)&&libre(a.x+Math.sign(vx)*.2,Z+k*.25)){a.z=Z;m=1;break}}}
 if(Math.abs(vx)>Math.abs(vz)*1.15)a.v=vx>0?'d':'i';else if(vz)a.v=vz>0?'f':'e';return m>1e-5};
const sigue=(a,vel,dt)=>{const p=a.ruta[0];if(!p)return false;const dx=p.x-a.x,dz=p.z-a.z,d=Math.hypot(dx,dz);if(d<=vel*dt+.02){a.x=p.x;a.z=p.z;a.ruta.shift();return true}const m=mueve(a,dx/d*vel,dz/d*vel,dt);if(!m){a.ruta=[];a.atasco=1}return m};
const posa=(a,anda,dt,vel=0)=>{const c=suave.matches;a.vel+=((anda?1:0)-a.vel)*Math.min(1,dt*12);if(anda){const n=a.and;a.and+=dt*vel*1.55;if(a===yo&&Math.floor(n*2)!==Math.floor(a.and*2))Sonido.paso(Math.floor(a.and*2)%2)}
 a.ciego-=dt;if(a.ciego<-.13)a.ciego=azar(2,5);a.feliz=Math.max(0,a.feliz-dt);a.salto+=dt;
 const i=anda?Math.floor(a.and*4)%4:a.feliz>0?7:a.ciego<0?6:c?0:[4,0,5,0][Math.floor((t*1.7+a.fase)%4)];a.q.texture=a.tex[a.v][i];
 const k=a.salto,b=c||k>.5?0:Math.sin(k/.5*Math.PI),ap=c||k>.8?0:Math.sin(k*17)*Math.exp(-k*6)*.13,bo=anda&&!c?Math.abs(Math.sin(a.and*Math.PI*2))*.035:c?0:Math.sin(t*2.3+a.fase)*.012;
 a.q.scale.set(a.tam*(1+ap-bo),a.tam*(1-ap+bo));a.q.y=-b*20;a.s.scale.set((a.tam/1.72)*(1-b*.3));a.c.position.set(enX(a.x),enY(a.z));a.c.zIndex=a.z};

/* ---------- Escena ---------- */
async function montar(o){
 avisa=o.avisa;habla=o.habla;M=await(await fetch('img/sala/medidas.json')).json();const T=await Escenario.cargar('img/sala/',['suelo','muebles']);
 malla=new Uint8Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)malla[j*NX+i]=libre(aX(i),aZ(j))?1:0;
 const nodo=V.nodo=new PIXI.Container(),w=V.mundo=new PIXI.Container();nodo.addChild(w);pon(T.suelo,0,0,M.w,M.h,w);
 V.bajo=new PIXI.Container();w.addChild(V.bajo);V.cosas=new PIXI.Container();V.cosas.sortableChildren=true;w.addChild(V.cosas);V.mueble={};
 for(const m of M.muebles){const s=pon(new PIXI.Texture({source:T.muebles.source,frame:new PIXI.Rectangle(...m.p,m.c[2]*2,m.c[3]*2)}),...m.c,V.cosas);s.zIndex=m.z;V.mueble[m.n]=s}
 V.luces=new PIXI.Container();w.addChild(V.luces);const g=(c,x,z,y,a,b,al)=>{const s=pon(luz(c),enX(x),enY(z)-y*M.cf*M.u,a,b,V.luces,{c:1,add:1,a:al});return{s,al,f:azar(0,6)}};
 V.farol=[[-1.9,6.6],[1.9,6.6],[-1.9,17],[1.9,17]].flatMap(([x,z])=>[g('255,214,150',x,z,2.55,110,110,.6),g('255,170,90',x,z+.3,0,230,150,.2)]);
 V.pant=[[-8.1,'255,190,110'],[-5.7,'255,190,110'],[-3.1,'255,110,110'],[3.1,'130,120,255']].map(([x,c])=>g(c,x,1.75,1.5,130,120,.38));
 V.neon=[g('255,80,150',0,0,3.75,360,120,.5),g('80,220,240',7.4,.3,2.3,230,120,.28),g('190,130,255',-6.2,17.9,1.6,260,190,.22),g('255,200,120',6.2,20.3,1.5,330,190,.22),g('255,200,120',0,11.6,1.6,200,200,.28)];
 V.polvo=Array.from({length:suave.matches?0:46},()=>{const s=new PIXI.Graphics().rect(-1,-1,2,2).fill([0xffd080,0xff80b0,0xffe9c0][Math.random()*3|0]);V.luces.addChild(s);return{s,x:azar(40,M.w-40),y:azar(150,M.h),v:azar(3,11),f:azar(0,6),b:azar(.2,.7)}});
 V.chispa=[];V.ras={};
 // marca del sitio al que vas y flecha del lugar cercano
 V.marca=new PIXI.Graphics();for(let i=0;i<8;i++){const a=i/8*6.283;V.marca.rect(Math.cos(a)*17-2,Math.sin(a)*12-2,4,4).fill(0xffd23f)}V.marca.visible=false;V.bajo.addChild(V.marca);
 V.flecha=new PIXI.Graphics();[[-10,0,20],[-8,2,16],[-6,4,12],[-4,6,8],[-2,8,4]].forEach(([x,y,a])=>V.flecha.rect(x-2,y-2,a+4,6).fill(0x0b0722));[[-10,0,20],[-8,2,16],[-6,4,12],[-4,6,8],[-2,8,4]].forEach(([x,y,a])=>V.flecha.rect(x,y,a,2).fill(0xffd23f));V.flecha.visible=false;V.luces.addChild(V.flecha);
 V.palo=new PIXI.Container();V.palo.visible=false;nodo.addChild(V.palo);V.palo.addChild(new PIXI.Graphics().circle(0,0,46).fill({color:0x1c1244,alpha:.55}).stroke({width:4,color:0x8a74e0,alpha:.9}));V.bola=new PIXI.Graphics().circle(0,0,21).fill(0xffd23f).stroke({width:4,color:0x0b0722});V.palo.addChild(V.bola);
 yo=crea(quien,0,24.6);personal();
 for(let i=0;i<3;i++){const p=[[-7,8],[4,8],[-3.2,21.500]][i],a=crea(cliente(i),...p);a.cliente=1;a.espera=azar(1,5);a.di=['Una más y me voy.','Hoy tengo el bigote caliente.','¿Has visto qué moqueta?','He venido por la leche gratis.','Mi sistema no falla. Fallo yo.','Voy ganando. En espíritu.'];gente.push(a)}
 Escenario.alta('sala',{nodo,paso,encuadre});
 const n=nodo;n.eventMode='static';n.hitArea={contains:()=>true};
 n.on('pointerdown',e=>{if(quieta||dedo)return;dedo={id:e.pointerId,x:e.global.x,y:e.global.y,t:performance.now()}});
 n.on('globalpointermove',e=>{if(!dedo||e.pointerId!==dedo.id)return;const dx=e.global.x-dedo.x,dy=e.global.y-dedo.y,d=Math.hypot(dx,dy);if(!palo&&d<12)return;if(!palo){palo={x:0,y:0};yo.ruta=[];meta=null;V.marca.visible=false;V.palo.position.set(dedo.x,dedo.y);V.palo.visible=true}
  const k=Math.min(1,d/46);palo.x=dx/d*k;palo.y=dy/d*k;V.bola.position.set(palo.x*46,palo.y*46);if(d>70){dedo.x+=dx/d*(d-70);dedo.y+=dy/d*(d-70);V.palo.position.set(dedo.x,dedo.y)}});
 const suelta=e=>{if(!dedo||e.pointerId!==dedo.id)return;const era=palo;dedo=palo=null;V.palo.visible=false;if(!era&&!quieta)toca(e.global.x,e.global.y)};n.on('pointerup',suelta);n.on('pointerupoutside',suelta);n.on('pointercancel',()=>sueltaTodo());
}
const sueltaTodo=()=>{dedo=palo=null;if(V.palo)V.palo.visible=false;teclas.clear()};
const cliente=i=>({de:'mio',pelo:['#6a8ad8','#8a8fb0','#7a4a30'][i],marca:['calcetines','manchas','rayas'][i],ojos:Gatos.OJOS[i][0],lleva:[{cab:'gorra',cue:'cascabel'},{cara:'redondas',cue:'bufanda'},{cab:'cordobes',cue:'corbata'}][i]});
// Si eliges a alguien del personal, Isa le cubre el turno
const personal=()=>{for(const p of PERSONAL){const g=quien.de===p.de?{de:'isa',lleva:{cue:p.lleva.cue||'pajarita',cue2:p.lleva.cue2}}:{de:p.de,lleva:p.lleva};if(!p.a){p.a=crea(g,p.x,p.z);p.a.di=p.di;gente.push(p.a)}else if(p.a.g.de!==g.de)viste(p.a,g);p.a.di=quien.de===p.de?[`Hoy cubro yo a ${Gatos.RAZA[p.de].n}.`,...p.di.slice(1)]:p.di}};
const encuadre=(w,h)=>{W=w;A=h;esc=Math.max(Math.min(w/355,h/600),w/(M.w-24),h/(M.h-60));paso(0)};
const dondeCam=()=>{const vw=W/esc,vh=A/esc,x=lim(enX(cam.x)-vw/2,12,M.w-vw-12),y=lim(enY(cam.z)-42-vh*.52,-50,Math.max(-50,M.h-vh+70));return[x,y]};
function toca(gx,gy){const[cx,cy]=dondeCam(),x=gx/esc+cx,y=gy/esc+cy;
 if(Math.hypot(x-enX(yo.x),y-enY(yo.z)+38)<30){acaricia(yo);return}
 const g=gente.filter(a=>Math.hypot(x-enX(a.x),y-enY(a.z)+38)<32).sort((a,b)=>b.z-a.z)[0];
 const l=LUGAR.find(l=>l.m?.some(n=>{const s=M.muebles.find(m=>m.n===n).c;return x>s[0]&&x<s[0]+s[2]&&y>s[1]&&y<s[1]+s[3]})||l.caja&&x>enX(l.caja[0])&&x<enX(l.caja[2])&&y>enY(l.caja[1])-l.alto*M.cf*M.u&&y<enY(l.caja[3]));
 if(g&&(g.cliente||!l)){acaricia(g);dice(g);return}
 if(g)dice(g);
 if(l)return ve(l);
 const p={x:lim((x-M.x0)/M.u,-LX,LX),z:lim((y-M.y0)/M.sf/M.u,Z0,Z1)};meta=null;yo.ruta=camino(yo,p);const f=yo.ruta.at(-1);if(f){V.marca.position.set(enX(f.x),enY(f.z));V.marca.visible=true;V.marca.t=0;Sonido.marimba(659)}}
const ve=l=>{if(quieta)return;Sonido.marimba(784);meta=l;yo.ruta=camino(yo,l);V.marca.position.set(enX(l.x),enY(l.z));V.marca.visible=true;V.marca.t=0;if(!yo.ruta.length||Math.hypot(yo.x-l.x,yo.z-l.z)<.05)llega()};
const llega=()=>{const l=meta;meta=null;V.marca.visible=false;yo.ruta=[];if(l){yo.v=l.mira;avisa('abre',l)}};
const acaricia=a=>{a.feliz=1.4;a.salto=0;Sonido.miau(['lumiere','nami'].includes(a.g.de)||a.cliente);if(Math.random()<.5)Sonido.ronroneo(0,.45);chispas(enX(a.x),enY(a.z)-50,9,a.z);vibrar(18)};
const vibrar=p=>avisa('vibra',p);
const dice=(a,txt)=>{habla(txt||a.di[a.n=((a.n??-1)+1)%a.di.length],()=>donde(a))};
const donde=a=>{const[cx,cy]=dondeCam();return[(enX(a.x)-cx)*esc,(enY(a.z)-88*a.tam/1.72-cy)*esc]};
const chispas=(x,y,n,z)=>{if(suave.matches)return;for(let i=0;i<n;i++){const s=new PIXI.Graphics().rect(-2,-2,4,4).fill(i%2?0xffd23f:0xff8fb4);V.cosas.addChild(s);s.zIndex=z+1;const a=azar(-2.8,-.35),v=azar(50,130);V.chispa.push({s,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:260,t:0,d:azar(.45,.85)})}};
const rastro=dt=>{const n=quien.lleva?.ras;if(!n)return;yo.ras-=dt;if(yo.ras>0)return;yo.ras=n==='huellas'?.2:.13;const r=Gatos.ROPA[n],c=r.c[Math.random()*r.c.length|0],x=V.ras[n+c]??=nitida(Gatos.dibujo(n,c)),s=new PIXI.Sprite(x);s.anchor.set(.5);s.scale.set(1.700);const h=n==='huellas';yo.lado=!yo.lado;(h?V.bajo:V.cosas).addChild(s);s.zIndex=yo.z-.1;
 V.chispa.push({s,x:enX(yo.x)+(h?(yo.lado?7:-7):azar(-14,14)),y:enY(yo.z)-(h?0:azar(8,50)),vx:h?0:azar(-9,9),vy:h?0:azar(-34,-12),g:0,t:0,d:h?1.6:1.1})};
const teclas=new Set(),TEC={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
addEventListener('keydown',e=>{if(TEC[e.code]&&Escenario.viva==='sala'&&!quieta&&!/INPUT/.test(e.target.tagName)){teclas.add(e.code);e.preventDefault()}});addEventListener('keyup',e=>teclas.delete(e.code));addEventListener('blur',()=>sueltaTodo());

function paso(dt){t+=dt;const q=suave.matches;
 let vx=0,vz=0,anda=false,vel=4.6;if(palo){vx=palo.x;vz=palo.y}else for(const k of teclas){vx+=TEC[k][0];vz+=TEC[k][1]}
 const m=Math.hypot(vx,vz);
 if(m>.16&&!quieta){if(teclas.size){yo.ruta=[];meta=null;V.marca.visible=false}const s=vel*Math.min(1,m)/m;anda=mueve(yo,vx*s,vz*s/.82,dt);vel*=Math.min(1,m)}
 else if(yo.ruta.length){anda=sigue(yo,vel,dt);if(!yo.ruta.length){if(meta&&yo.atasco)yo.ruta=camino(yo,meta);yo.atasco=0;if(!yo.ruta.length)meta?llega():V.marca.visible=false}}
 posa(yo,anda,dt,vel);if(anda)rastro(dt);
 for(const a of gente){let an=false;if(a.cliente){if(a.ruta.length)an=sigue(a,1.7,dt);else if((a.espera-=dt)<0&&!q){a.espera=azar(3,9);for(let i=0;i<8;i++){const p={x:azar(-9,9),z:azar(4,24)};if(libre(p.x,p.z)){a.ruta=camino(a,p);break}}}}
  else{const d=yo.x-a.x,cer=Math.hypot(d,yo.z-a.z)<5;a.v=cer&&Math.abs(d)>1.6?(d>0?'d':'i'):'f';if(cer&&!a.vio&&Escenario.viva==='sala'&&!quieta){a.vio=1;a.salto=0}if(!cer&&Math.hypot(d,yo.z-a.z)>8)a.vio=0}
  posa(a,an,dt,1.7)}
 // lugar que tienes a mano
 const c=LUGAR.map(l=>[Math.hypot(l.x-yo.x,(l.z-yo.z)),l]).sort((a,b)=>a[0]-b[0])[0],n=c[0]<1.35?c[1]:null;if(n!==cerca){cerca=n;avisa('cerca',n)}
 V.flecha.visible=!!cerca&&!quieta;if(cerca){const f=cerca.id==='calle'?[0,25.9]:[cerca.x,cerca.z-(cerca.id==='recepcion'||cerca.id==='vestidor'?1.4:1.700)];V.flecha.position.set(enX(f[0]),enY(f[1])-cerca.alto*M.cf*M.u-22+(q?0:Math.sin(t*5)*4))}
 if(V.marca.visible){V.marca.t+=dt;V.marca.scale.set(1+(q?0:Math.sin(V.marca.t*7)*.13))}
 for(const f of V.farol)f.s.alpha=f.al*(q?1:.94+.06*Math.sin(t*2.2+f.f));V.pant.forEach((f,i)=>f.s.alpha=f.al*(q?1:.8+.2*(Math.floor(t*(3+i*.7)+f.f)%2)));V.neon.forEach((f,i)=>f.s.alpha=f.al*(q?1:i?.92+.08*Math.sin(t*1.7+f.f):(t%9<.07||(t%9>.15&&t%9<.2))?.2:.95+.05*Math.sin(t*3)));
 for(const p of V.polvo){p.y-=p.v*dt;if(p.y<130){p.y=M.h;p.x=azar(40,M.w-40)}p.s.position.set(p.x+Math.sin(t*.6+p.f)*9,p.y);p.s.alpha=p.b*(.6+.4*Math.sin(t*2+p.f))}
 V.chispa=V.chispa.filter(c=>{c.t+=dt;c.vy+=c.g*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.s.position.set(c.x,c.y);c.s.alpha=1-(c.t/c.d)**2;if(c.t<c.d)return true;c.s.destroy();return false});
 const k=dt?Math.min(1,dt*(q?20:5)):1;cam.x+=(yo.x-cam.x)*k;cam.z+=(yo.z-cam.z)*k;const[cx,cy]=dondeCam();V.mundo.scale.set(esc);V.mundo.position.set(-cx*esc,-cy*esc);avisa('cuadro')}

return{LUGAR,montar,ve,
 vestir(g){quien=g;if(yo){viste(yo,g);personal()}},
 // Entras desde la calle y das unos pasos solo
 llegar(){yo.x=0;yo.z=25.6;yo.v='e';cam={x:0,z:22.5};yo.ruta=[{x:0,z:22.3}];meta=null;for(const a of gente)a.vio=0},
 // Al volver de un juego, el gato da un salto
 volver(){yo.v='f';yo.salto=0},
 congela(v){quieta=v;if(v)sueltaTodo()},
 festeja(){if(yo){yo.feliz=1.6;yo.salto=0;chispas(enX(yo.x),enY(yo.z)-50,16,yo.z)}},
 lumiere(txt){dice(PERSONAL[2].a,txt)},dice:(de,txt)=>dice(PERSONAL.find(p=>p.de===de).a,txt),yoDonde:()=>donde(yo),
 _yo:()=>({x:yo.x,z:yo.z,v:yo.v,ruta:yo.ruta.length}),_pon(x,z,v='f'){yo.x=x;yo.z=z;yo.v=v;yo.ruta=[];cam={x,z}},_libre:libre,_camino:camino,_pantalla(x,z,y=0){const[cx,cy]=dondeCam();return[(enX(x)-cx)*esc,(enY(z)-y*M.cf*M.u-cy)*esc]}
}})();
