/* La fachada animada: capas dibujadas de antemano (ver arte/) que PixiJS mueve e ilumina. */
window.Entrada=(()=>{
const D='img/entrada/',suave=matchMedia('(prefers-reduced-motion:reduce)'),azar=(a,b)=>a+Math.random()*(b-a),lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>k*k*(3-2*k);
let app,M,V={},t=0,viva=false,abre=0,dedo=[0,0],dx=0,dy=0,fallo=false,encendido=0;
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
const luz=(tono)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${tono},1)`);q.addColorStop(.25,`rgba(${tono},.45)`);q.addColorStop(1,`rgba(${tono},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return PIXI.Texture.from(c)};
const pon=(tex,x,y,w,h,en,o={})=>{const s=new PIXI.Sprite(tex);s.anchor.set(o.c?.5:0);s.position.set(x,y);s.width=w;s.height=h;if(o.add)s.blendMode='add';s.alpha=o.a??1;en.addChild(s);return s};

async function montar(sitio){
 try{
  M=await(await fetch(D+'medidas.json')).json();
  app=new PIXI.Application();
  await app.init({preference:'webgl',backgroundColor:0x0a0820,resolution:Math.min(devicePixelRatio||1,2),autoDensity:true,antialias:false,resizeTo:sitio,autoStart:false});
  PIXI.Assets.setPreferences({preferWorkers:false});
  const T={};await Promise.all(['cielo','fachada','apagado','telon-i','telon-d','levi','lumiere'].map(async n=>{T[n]=await PIXI.Assets.load(D+n+'.webp')}));
  sitio.append(app.canvas);escena(T);
  app.renderer.on('resize',encuadre);encuadre();app.ticker.add(q=>paso(Math.min(q.deltaMS,50)/1000));
 }catch(e){fallo=true;console.warn('Fachada sin animación',e);sitio.classList.add('quieta')}
}
function escena(T){
 const cam=V.cam=new PIXI.Container();app.stage.addChild(cam);
 const A=M.ancho+M.mx*2,B=M.alto+M.my*2,calida=luz('255,190,110'),rosa=luz('255,80,150'),blanca=luz('255,244,214');
 V.cielo=pon(T.cielo,-M.mx-12,-M.my-12,A+24,B+24,cam);
 const w=V.mundo=new PIXI.Container();cam.addChild(w);
 pon(T.fachada,-M.mx,-M.my,A,B,w);
 const r=M.rotulo;V.off=pon(T.apagado,...r,w);
 V.neon=pon(rosa,r[0]+r[2]/2,r[1]+r[3]*.58,r[2]*1.35,r[3]*1.9,w,{c:1,add:1});
 V.bomb=M.bombillas.map(([x,y])=>{const o=new PIXI.Container();o.position.set(x,y);w.addChild(o);const g=pon(calida,0,0,17,17,o,{c:1,add:1});const b=new PIXI.Graphics().rect(-2,-2,4,4).fill(0xffffff);o.addChild(b);return{g,b}});
 const[px,py]=M.puerta;V.puerta=pon(calida,px,py,190,210,w,{c:1,add:1});
 V.tel=['telon-i','telon-d'].map((n,i)=>{const c=M.telon[n],s=pon(T[n],...c,w);if(i){s.anchor.set(1,0);s.x=c[0]+c[2]}return{s,x:s.x,w:c[2],k:i?1:-1,e:s.scale.x}});
 V.faro=M.faros.map(([x,y])=>pon(blanca,x,y,120,120,w,{c:1,add:1}));
 V.gato=['levi','lumiere'].map((n,i)=>{const[x,y,a,b]=M.gatos[n],src=T[n].source,cw=src.width/M.poses,tex=Array.from({length:M.poses},(_,j)=>new PIXI.Texture({source:src,frame:new PIXI.Rectangle(j*cw,0,cw,src.height)}));
  const s=new PIXI.Sprite(tex[0]);s.anchor.set(.5,1);s.position.set(x+a/2,y+b);s.width=a;s.height=b;w.addChild(s);const g={s,tex,ex:s.scale.x,ey:s.scale.y,ciego:azar(1,4),feliz:0,salto:9,fase:i*1.7,i};
  s.eventMode='static';s.on('pointertap',()=>{g.feliz=1.3;g.salto=0;Sonido.miau(i);if(Math.random()<.5)Sonido.ronroneo(0,.5);try{navigator.vibrate?.(20)}catch{}chispas(s.x,s.y-b*.6,12)});return g});
 V.polvo=Array.from({length:suave.matches?0:34},()=>{const s=new PIXI.Graphics().rect(-1,-1,2,2).fill([0xffd080,0xff80b0,0xffe9c0][Math.random()*3|0]);w.addChild(s);return{s,x:azar(0,390),y:azar(180,760),v:azar(4,14),f:azar(0,6),b:azar(.25,.85)}});
 V.chispa=[];
 V.luz=new PIXI.Graphics().rect(-400,-400,1600,1800).fill(0xffe6a8);V.luz.alpha=0;app.stage.addChild(V.luz);
}
const chispas=(x,y,n)=>{if(suave.matches)return;for(let i=0;i<n;i++){const s=new PIXI.Graphics().rect(-2,-2,4,4).fill(i%2?0xffd23f:0xff8fb4);V.mundo.addChild(s);const a=azar(-2.8,-.35),v=azar(60,150);V.chispa.push({s,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,d:azar(.45,.85)})}};
let esc=1,ox=0,oy=0;
// El edificio siempre cabe entero a lo ancho y las capas llegan a los bordes de cualquier pantalla
const encuadre=()=>{const w=app.screen.width,h=app.screen.height;esc=Math.max(Math.min(w/M.ancho,h/760),w/(M.ancho+M.mx*2-10),h/(M.alto+M.my*2-10));ox=(w-M.ancho*esc)/2;oy=(h-M.alto*esc)/2+Math.min(0,(h/esc-M.alto)*.25)*esc;oy=lim(oy,h-(M.alto+M.my-4)*esc,(M.my-4)*esc);V.luz.position.set(0,0);pinta(0)};
function paso(dt){t+=dt;pinta(dt)}
function pinta(dt){
 const q=suave.matches;
 // arranque: primero las bombillas en cadena y después el neón
 encendido+=dt;const e=q?9:encendido,nb=V.bomb.length;
 V.bomb.forEach((b,i)=>{const on=e>.25+i/nb*.8,c=q?1:e<1.5?1:((i-Math.floor(t*7))%4+4)%4<2?1:.28;b.g.alpha=on?c*.8:0;b.b.alpha=on?.35+c*.65:.12;b.b.tint=c>.5?0xfff6d8:0xffa65a});
 let n=1;if(!q){if(e<1.25)n=0;else if(e<1.9)n=[1,0,1,0,0,1,1][Math.floor((e-1.25)/.093)]??1;else{const k=t%11;if(k<.07||(k>.14&&k<.19))n=.15}}
 V.off.alpha=1-n;V.neon.alpha=n*(.3+(q?0:.05*Math.sin(t*2.1)));
 V.faro.forEach((f,i)=>f.alpha=.42+(q?0:.05*Math.sin(t*3+i*2)));
 V.puerta.alpha=.34+(q?0:.05*Math.sin(t*1.7))+abre*.6;
 V.tel.forEach(c=>{const s=q?0:Math.sin(t*1.1+c.k)*.012;c.s.scale.x=c.e*(1+s-ease(lim(abre*1.7))*.72)});
 for(const g of V.gato){g.ciego-=dt;if(g.ciego<-.13)g.ciego=azar(2,5.5);g.feliz=Math.max(0,g.feliz-dt);g.salto+=dt;
  const cola=q?0:[0,1,0,2][Math.floor((t*(g.feliz?5:1.5)+g.fase)%4)],ojos=g.feliz>0?6:g.ciego<0?3:0;g.s.texture=g.tex[ojos+cola];
  const k=g.salto,b=q||k>.55?0:Math.sin(k/.55*Math.PI),ap=q||k>.8?0:Math.sin(k*16)*Math.exp(-k*6)*.12,re=q?0:Math.sin(t*1.6+g.fase)*.006;g.s.scale.set(g.ex*(1+ap),g.ey*(1-ap+re));g.s.y=M.gatos[g.i?'lumiere':'levi'][1]+M.gatos[g.i?'lumiere':'levi'][3]-b*16}
 for(const p of V.polvo){p.y-=p.v*dt;if(p.y<170){p.y=770;p.x=azar(0,390)}p.s.position.set(p.x+Math.sin(t*.6+p.f)*9,p.y);p.s.alpha=p.b*(.6+.4*Math.sin(t*2+p.f))*lim((770-p.y)/60)*lim((p.y-170)/80)}
 V.chispa=V.chispa.filter(c=>{c.t+=dt;c.vy+=260*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.s.position.set(c.x,c.y);c.s.alpha=1-c.t/c.d;if(c.t<c.d)return true;c.s.destroy();return false});
 // cámara: deriva suave, sigue un poco al dedo y al entrar cruza la puerta
 dx+=(dedo[0]-dx)*Math.min(1,dt*4);dy+=(dedo[1]-dy)*Math.min(1,dt*4);
 const sx=q?0:Math.sin(t*.35)*1.6+dx*3,sy=q?0:Math.cos(t*.28)*1+dy*2;V.cielo.position.set(-M.mx-12+sx*1.8,-M.my-12+sy*1.8);
 const z=q?0:abre**2.6,k=1+z*6.5,[px,py]=M.puerta;V.cam.scale.set(esc*k);
 const X=ox+px*esc,Y=oy+py*esc,W=app.screen.width/2,H=app.screen.height/2,m=ease(abre);V.cam.position.set((q?X:X+(W-X)*m)-(px+sx*(1-abre))*esc*k,(q?Y:Y+(H-Y)*m)-(py+sy*(1-abre))*esc*k);
 V.luz.alpha=lim((abre-.62)/.38);
}
addEventListener('pointermove',e=>{if(viva)dedo=[-(e.clientX/innerWidth*2-1),-(e.clientY/innerHeight*2-1)]},{passive:true});
return{
 montar,
 // Muestra la fachada. Con sonido solo si el sistema ya lo permite.
 mostrar(){viva=true;abre=0;encendido=0;if(!app||fallo)return;pinta(0);app.start();if(!suave.matches){for(let i=0;i<8;i++)Sonido.bombilla(0,.25+i*.1);Sonido.encender(0,1.27)}},
 parar(){viva=false;if(app&&!fallo)app.stop()},
 async cruzar(){if(!app||fallo||!V.cam){await pausa(150);return}const T=suave.matches?260:1050;chispas(...M.puerta,16);await new Promise(r=>{const i=performance.now(),f=()=>{abre=lim((performance.now()-i)/T);abre<1?setTimeout(f,8):r()};f()})},
 get estado(){return{viva,abre,fallo,lista:!!V.cam,esc}},
 // Para capturas: dibuja un instante concreto
 _congela(s,a=0,dt=0){app.stop();t=s;encendido=s-dt;abre=a;pinta(dt);app.render()}
}})();
