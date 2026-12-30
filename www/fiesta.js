/* Lo que comparten los juegos: relojes que se paran con la app, cartel de premio, lluvia de monedas y cuenta de fichas. */
window.Fiesta=(()=>{
const{azar,lim,ease,nitida,suave}=Escenario,$=i=>document.getElementById(i),cosas=[];let nodo,cara,mon=[],fl,C,W=390,A=844,temblor=0,cam={z:1,x:0,y:0};
const N=n=>Math.round(n).toLocaleString('es-ES',{useGrouping:'always'});
const montar=c=>{if(nodo)return;C=c;nodo=new PIXI.Container();nodo.eventMode='none';nodo.zIndex=9;const mo=n=>nitida(Gatos.sobre(Gatos.lienzo(15,15),()=>layer(()=>{const a=[6,4.2,2,.8][n];E(7,7,a,6,'#ffd23f');if(a>3){R(6,4,2,6,'#c8741e');px(5,5,'#fff6c0')}else R(7,2,1,10,'#c8741e')},'#7a3a08',15,15)));cara=[0,1,2,3].map(mo);fl=new PIXI.Graphics().rect(0,0,4000,4000).fill(0xffffff);fl.alpha=0;nodo.addChild(fl);Escenario.app.stage.sortableChildren=true;Escenario.app.stage.addChild(nodo);Escenario.siempre(paso)};
// f(k) de 0 a 1; la promesa se cumple al acabar
const tween=(seg,f,cu=ease,esp=0)=>new Promise(r=>{if(suave.matches){seg=Math.min(seg,.01);esp=Math.min(esp,.05)}cosas.push({t:-esp,seg,f,cu,r})}),espera=ms=>new Promise(r=>cosas.push({t:0,seg:ms/1000,f(){},cu:k=>k,r}));
const REB=k=>{const u=k-1;return 1+2.7*u*u*u+1.7*u*u},SAL=k=>1-(1-k)**3;
const cartel=(a,b='',n=0,y)=>{const e=$('fCartel');e.className='cartel '+(a?'v n'+n:'');if(a){e.style.top=(y??A*.3)+'px';e.firstElementChild.innerHTML=[...a].map((h,i)=>`<i style="--i:${i}">${h===' '?'&nbsp;':h}</i>`).join('');e.lastElementChild.textContent=b}};
const monedas=(n,x=W/2,y=A*.6,o={})=>{if(suave.matches)return;for(let i=0;i<n;i++)mon.push({e:i*(n>40?.025:.035),x:x+azar(-40,40),y,vx:azar(-210,210),vy:azar(-700,-280)*(o.f||1),r:azar(0,9),v:azar(7,15),k:azar(1.4,2.3),s:null})};
// Acerca la cámara a un punto; con z=1 vuelve a su sitio
const camara=(z,seg=.6,x=cam.x,y=cam.y)=>{const a={...cam};return tween(seg,k=>{cam={z:a.z+(z-a.z)*k,x:a.z===1?x:a.x+(x-a.x)*k,y:a.z===1?y:a.y+(y-a.y)*k}})};
const cuenta=async(desde,hasta,seg,f=v=>C.fichas(v))=>{let u=-1;await tween(seg,k=>{const p=Math.floor(k*Math.min(26,seg*14));if(p!==u){u=p;Sonido.cuenta(k)}f(Math.round(desde+(hasta-desde)*k))});f(hasta)};
// Al compás de la fanfarria: un golpe por nota y el último, largo
const PULSO=[[25,60,40],[25,60,25,60,25,60,70],[30,55,30,55,30,55,30,55,30,55,60,40,220],[30,55,30,55,30,55,30,55,30,55,30,55,30,55,30,55,30,55,60,40,60,40,380]];
// Celebra un premio de x veces la apuesta. Lo que no supera lo apostado no se celebra
const premio=async(win,x,o={})=>{const n=x>=25?3:x>=8?2:x>=3?1:0;Sonido.premio(n);if(n>1)Musica.aparta(n>2?5:3);C.vibrar(PULSO[n]);if(n>1&&!suave.matches){fl.alpha=.7;temblor=.5}monedas([6,14,34,90][n],o.x,o.y);cartel(o.t||['¡Bien!','¡PREMIO!','¡MARRAMIAU!','PREMIAZO'][n],'',n,o.cy);const e=$('fCartel').lastElementChild;await cuenta(o.antes,o.antes+win,[.5,.9,1.6,2.8][n],v=>{e.textContent=`+${N(v-o.antes)} fichas`;o.cuenta?o.cuenta(v-o.antes):C.fichas(v)});if(n)Sonido.cascada(6)};
const paso=dt=>{const s=Escenario.app.screen;W=s.width;A=s.height;for(const c of[...cosas]){c.t+=dt;if(c.t<0)continue;const k=Math.min(1,c.t/c.seg);c.f(c.cu(k));if(k>=1){cosas.splice(cosas.indexOf(c),1);c.r()}}
 fl.alpha=Math.max(0,fl.alpha-dt*2.4);temblor=Math.max(0,temblor-dt);const q=temblor*9;const z=cam.z;Escenario.app.stage.scale.set(z);Escenario.app.stage.position.set(cam.x*(1-z)+(q?azar(-q,q):0),cam.y*(1-z)+(q?azar(-q,q):0));
 mon=mon.filter(m=>{if((m.e-=dt)>0)return true;if(!m.s){m.s=new PIXI.Sprite(cara[0]);m.s.anchor.set(.5);m.s.scale.set(m.k);nodo.addChild(m.s)}m.vy+=1150*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.r+=m.v*dt;const a=Math.abs(Math.cos(m.r));m.s.texture=cara[a>.8?0:a>.5?1:a>.2?2:3];m.s.position.set(m.x,m.y);if(m.y<A+40)return true;m.s.destroy();return false})};
// Azar sin trampas: cada resultado con la misma probabilidad
const rnd=n=>{const u=new Uint32Array(1),m=Math.floor(2**32/n)*n;do crypto.getRandomValues(u);while(u[0]>=m);return u[0]%n};
return{montar,camara,tween,espera,REB,SAL,cartel,monedas,cuenta,premio,rnd,N,destello(a=.6){if(!suave.matches)fl.alpha=a},PULSO,limpia(){cosas.length=0;cartel('')}}})();
