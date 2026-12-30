/* Neón: cinco rodillos, 243 formas de ganar y tiradas gratis con multiplicador que sube. */
window.Neon=(()=>{
/* ---------- Reglas ----------
   Cada rodillo tiene 24 posiciones y enseña tres casillas. Paga el mismo dibujo en tres, cuatro o cinco rodillos seguidos
   desde la izquierda, en cualquier altura; las formas se multiplican. 0 es comodín y 1, el rayo.
   PAY va por cada veinteava parte de la apuesta. Tres rayos dan GRATIS tiradas; ahí cada premio sube el multiplicador en uno
   y los rayos no cuentan. Devuelve el 96,0 % (calculado recorriendo las 24^5 paradas). */
const T=[[6,3,7,4,8,5,2,6,7,8,1,3,4,5,6,7,8,2,3,4,5,6,7,8],[6,7,4,8,5,2,3,6,7,8,0,1,4,5,6,7,8,2,3,4,5,6,7,8],[3,7,4,8,5,6,2,7,8,0,1,3,4,5,6,7,8,2,3,4,5,6,7,8],[6,3,4,8,5,7,2,6,8,0,1,3,4,5,7,6,8,2,3,4,5,7,6,8],[6,3,7,4,8,5,2,6,7,8,1,3,4,5,6,7,8,2,3,4,5,6,7,8]];
const L=24,PAY={2:[12,60,400],3:[8,30,120],4:[6,20,75],5:[5,15,50],6:[2,8,30],7:[2,7,25],8:[2,6,20]},PARTE=20,GRATIS=8,BETS=[20,40,100,200,500],mod=(a,b)=>((a%b)+b)%b;
const ve=st=>st.map((p,r)=>[0,1,2].map(f=>T[r][mod(p+f,L)]));
// Devuelve lo que paga (en veinteavas de la apuesta), los rayos y las casillas que brillan
const juzga=st=>{const v=ve(st),cas=[];let m=0;for(let s=2;s<9;s++){let w=1,k=0;while(k<5){const n=v[k].filter(x=>x===s||!x).length;if(!n)break;w*=n;k++}if(k>2){m+=w*PAY[s][k-3];for(let r=0;r<k;r++)v[r].forEach((x,f)=>{if(x===s||!x)cas.push(r+','+f)})}}const ray=v.flatMap((c,r)=>c.flatMap((x,f)=>x===1?[r+','+f]:[]));return{m,cas,ray}};

const{luz,pon,suave,azar}=Escenario,$=i=>document.getElementById(i),F=Fiesta,N=F.N,elige=a=>a[Math.random()*a.length|0];
let C,S,M,V={},R_,t=0,W=390,A=844,esc=1,busy=false,auto=false,irse=null,fiesta=0,tens=0,lat=0;
const di=m=>$('nMsg').textContent=m;
async function montar(c){C=c;M=await(await fetch('img/neon/medidas.json')).json();const X=await Escenario.cargar('img/neon/',['fondo','maquina','marco']);const nodo=V.nodo=new PIXI.Container();V.tapa=new PIXI.Graphics();nodo.addChild(V.tapa);V.fondo=pon(X.fondo,0,0,520,1000,nodo);V.halo=pon(luz('255,60,170'),0,0,700,700,nodo,{c:1,add:1,a:.2});V.halo2=pon(luz('70,230,255'),0,0,700,500,nodo,{c:1,add:1,a:0});const w=V.maq=new PIXI.Container();nodo.addChild(w);pon(X.maquina,-M.mx,-M.my,520,1000,w);
 R_=Rodillos.crea({en:w,cajas:M.rodillos,filas:3,tiras:T,dib:Dibujos.NEON.map(Dibujos.neon),fondo:0x120a34,sombra:0x05030f,esc:1.72,fuerza:1.1,para:i=>{Sonido.parada(i%3);C.vibrar(13);if(V.st?.[i]!==undefined&&ve(V.st)[i].includes(1)){Sonido.encender();Sonido.marimba(880+i*110,.04)}}});
 pon(X.marco,...M.capas.marco,w);V.bomb=M.bombillas.map(([x,y],i)=>pon(luz(i%2?'80,230,255':'255,90,180'),x,y,26,26,w,{c:1,add:1}));
 $('nMenos').onclick=()=>apuesta(-1);$('nMas').onclick=()=>apuesta(1);$('nGo').onclick=()=>auto?ponAuto(false):busy?R_.corre():tira();$('nAuto').onclick=()=>{Sonido.toque();ponAuto(!auto);if(auto&&!busy)tira()};$('nPre').onclick=()=>{Sonido.toque();premios()};
 addEventListener('keydown',e=>{if(Escenario.viva!=='neon'||C.abierta()||e.repeat||e.code!=='Space'||e.target.tagName==='BUTTON')return;e.preventDefault();$('nGo').click()});
 Escenario.alta('neon',{nodo,paso,encuadre})}
const encuadre=(w,h)=>{W=w;A=h;const st=C.margen(),ar=st.a+74,ab=st.b+($('nMandos').offsetHeight||190)+12,al=M.abajo-M.arriba+12,hueco=h-ar-ab;esc=Math.min(w/336,hueco/al,1.8);const oy=ar+(hueco-al*esc)*.5-(M.arriba-6)*esc;V.maq.scale.set(esc);V.maq.position.set((w-390*esc)/2,oy);const e=Math.max(esc,w/515,h/1000);V.fondo.width=520*e;V.fondo.height=1000*e;V.fondo.position.set(w/2-260*e,Math.max(h-1000*e,Math.min(0,oy+M.abajo*esc-(M.abajo+M.my)*e)));V.tapa.clear().rect(0,0,w,h).fill(0x0a0428);V.halo.position.set(w/2,oy+420*esc);V.halo2.position.set(w/2,oy+420*esc);V.f=[w/2,oy+520*esc];$('nGra').style.top=oy+M.panel[1]*esc+'px'};
const pinta=()=>{const p=S.neon,g=p.q>0;$('nAp').textContent=N(p.ap);$('nMenos').disabled=busy||auto||g||p.ap===BETS[0];$('nMas').disabled=busy||auto||g||p.ap===BETS.at(-1);$('nGo').textContent=auto?'Basta':busy?'Parar':g?'Gratis':'Girar';$('nGo').classList.toggle('para',busy||auto);$('nAuto').setAttribute('aria-pressed',auto);const e=$('nGra');e.hidden=!g&&!V.gr;if(g||V.gr)e.innerHTML=`<b>×${p.m}</b> ${p.q===1?'Queda 1':`Quedan ${p.q}`}`};
const apuesta=d=>{if(busy||S.neon.q)return;const p=S.neon,i=BETS.indexOf(p.ap)+d;p.ap=BETS[Math.max(0,Math.min(BETS.length-1,i))];Sonido.ficha(i*3);C.guarda();di(S.bal<p.ap?'No te llega para esa apuesta':'');pinta()};
const ponAuto=v=>{auto=v;pinta()};
const NADA=['Parpadea y nada','Se ha fundido la suerte','Zzzt','Un gato cruza la carretera','Casi alumbra','Otra vuelta de tubo'];
async function rueda(st){V.st=st;R_.marca();let r=0;const v=ve(st);tens=0;const ps=st.map((p,i)=>{const espera=v.slice(0,i).filter(c=>c.includes(1)).length>=2&&S.neon.q<GRATIS&&!V.gr;if(espera)r+=.9;return R_.gira(i,p,.75+i*.3+r,2+i+(r?3:0))});ps.forEach((p,i)=>p.then(()=>{if(!V.gr&&i<4&&v.slice(0,i+1).filter(c=>c.includes(1)).length>=2&&!suave.matches){tens=1;lat=0;R_.tension(i+1)}}));await Promise.all(ps);tens=0;R_.tension(-1)}
// La jugada otra vez, despacio. No toca la partida
async function repite({stops:st,bet},alGanar){busy=true;const f=[W/2,V.maq.y+M.rodillos[0][1]*esc+M.rodillos[0][3]*esc/2];V.st=null;R_.marca();F.camara(1.1,1.2,...f);Sonido.palanca();const n=st.length,ps=st.map((p,i)=>R_.gira(i,p,.8+i*.35,2+i));await ps[n-2];Escenario.ritmo=.32;R_.tension(n-1);F.camara(1.35,.45,...f);await ps[n-1];R_.tension(-1);R_.marca(juzga(st).cas,true);fiesta=1;await F.espera(180);Escenario.ritmo=.5;Sonido.premio(2);C.vibrar(F.PULSO[2]);F.destello();F.monedas(40,...V.f);alGanar();F.camara(1.04,.9,...f);await F.espera(1300);Escenario.ritmo=1;await F.espera(1500);fiesta=0;busy=false;pinta()}
async function tira(){if(C.abierta()||busy||Repe.viendo)return;const p=S.neon;if(p.q)return gratis();
 if(S.bal<p.ap){ponAuto(false);Sonido.no();di(S.bal<BETS[0]?'Aquí se juega desde 20 fichas':'Baja la apuesta');if(S.bal<5)C.sinFichas();return}
 busy=true;fiesta=0;F.cartel('');di('');Sonido.encender();Sonido.pasada();C.vibrar(14);const st=T.map(()=>F.rnd(L)),j=juzga(st),win=j.m*p.ap/PARTE,antes=S.bal-p.ap,toca=j.ray.length>2;
 S.bal=antes+win;p.pos=st;if(toca)Object.assign(p,{q:GRATIS,m:1,apg:p.ap,g:0});S.wag+=p.ap;S.won+=win;S.spins++;S.best=Math.max(S.best,win);S.chapas++;C.anota('neon',p.ap,win);C.guarda();C.fichas(antes);V.tapado=1;$('nGo').textContent='Parar';$('nGo').classList.add('para');$('nMenos').disabled=$('nMas').disabled=true;
 await rueda(st);C.chapas(1);await luce(j,win,p.ap,antes);if(win/p.ap>=8&&!toca)Repe.ofrece(C.jugada({j:'neon',d:{stops:st,bet:p.ap},w:win,x:+(win/p.ap).toFixed(1)}));
 if(toca){R_.marca(j.ray,true);Sonido.premio(2);C.vibrar(F.PULSO[2]);F.destello(.5);F.cartel('¡TIRADAS GRATIS!',`${GRATIS} seguidas`,2,A*.2);V.gr=1;Musica.aparta(4);await F.espera(1900);F.cartel('');pinta();busy=false;if(irse)return vete();return gratis()}
 acaba(win/p.ap)}
const luce=async(j,win,ap,antes)=>{const x=win/ap;if(win)R_.marca(j.cas,true);if(x>1){fiesta=1;await F.premio(win,x,{antes,x:V.f[0],y:V.f[1],cy:A*.2,t:['¡Chispazo!','¡ALTO VOLTAJE!','¡CORTOCIRCUITO!','¡APAGÓN!'][x>=25?3:x>=8?2:x>=3?1:0]});await F.espera(auto||V.gr?450:120);F.cartel('');fiesta=0}else{C.fichas(S.bal);if(win){Sonido.ficha(2);di(win===ap?'Recuperas la apuesta':`Vuelven ${N(win)} de ${N(ap)}`)}else{di(elige(NADA));if(!V.gr)Sonido.nada()}await F.espera(auto||V.gr?380:60)}};
const vete=()=>{const f=irse;irse=null;ponAuto(false);V.gr=0;f()};
const acaba=x=>{busy=false;pinta();if(irse)return vete();if(auto){if(x>=25)ponAuto(false);else if(Escenario.viva==='neon'&&!C.abierta())tira();else ponAuto(false)}};
// Las gratis van solas. Cada una se guarda antes de girar: si cierras, siguen ahí al volver
async function gratis(){const p=S.neon;if(busy)return;busy=true;V.gr=1;V.halo2.on=1;
 while(p.q>0){const st=T.map(()=>F.rnd(L)),j=juzga(st),win=j.m*p.apg/PARTE*p.m,antes=S.bal,mu=p.m;p.q--;S.bal+=win;p.g+=win;p.pos=st;if(win)p.m++;S.won+=win;S.best=Math.max(S.best,win);S.est.juegos.neon.ga+=win;C.guarda();$('nGra').innerHTML=`<b>×${mu}</b> ${p.q===1?'Queda 1':`Quedan ${p.q}`}`;$('nGra').hidden=false;$('nGo').textContent='Parar';di(`Llevas ${N(p.g-win)}`);
  await rueda(st);await luce(j,win,p.apg,antes);if(win){pinta();const e=$('nGra');e.classList.remove('bum');void e.offsetWidth;e.classList.add('bum');Sonido.marimba(523*1.12**p.m)}if(irse){busy=false;V.halo2.on=0;return vete()}while((C.abierta()||document.hidden)&&p.q)await F.espera(300)}
 const g=p.g;V.halo2.on=0;F.cartel(g?'¡FIN DE FIESTA!':'Se fue la luz',g?`+${N(g)} fichas en gratis`:'Nada esta vez',g>p.apg*8?2:1,A*.2);if(g){Sonido.premio(1);Sonido.cascada(10,.3)}await F.espera(1900);F.cartel('');V.gr=0;p.m=1;p.g=0;C.guarda();acaba(g/p.apg)}
const premios=()=>{const p=S.neon,u=p.ap/PARTE;C.ventana(`<h2 id="dt">Premios</h2><p>Vale el mismo dibujo en rodillos seguidos desde la izquierda, a cualquier altura. Son 243 formas a la vez. Apostando ${N(p.ap)}, cada una paga con 3, 4 y 5:</p><div class="tubos">${Object.entries(PAY).map(([s,v])=>`<div><canvas data-tu="${Dibujos.NEON[s]}"></canvas><b>${v.map(x=>N(x*u)).join(' · ')}</b></div>`).join('')}</div>
 <div class="tubos"><div><canvas data-tu="gato"></canvas><span>El gato vale por cualquier dibujo menos el rayo.</span></div><div><canvas data-tu="rayo"></canvas><span>Tres rayos o más, estén donde estén, dan ${GRATIS} tiradas gratis. En ellas, cada premio sube el multiplicador en uno.</span></div></div>
 <p>La máquina devuelve a la larga el 96 % de lo apostado, contando las gratis, que salen una vez de cada 62. La banca siempre acaba ganando. Cada tirada da una chapa.</p>`);document.querySelectorAll('[data-tu]').forEach(c=>C.pinta(c,Dibujos.neon(c.dataset.tu)))};
function paso(dt){t+=dt;const q=suave.matches;R_.paso(dt);if(tens&&(lat-=dt)<=0){lat=.5;Sonido.latido()}
 V.bomb.forEach((b,i)=>b.alpha=q?.7:fiesta?(Math.floor(t*12)+i)%2?1:.1:R_.gira_?((i-Math.floor(t*18))%5+5)%5<2?1:.15:.35+.35*Math.sin(t*2+i*.7));
 const k=Math.min(1,dt*4);V.halo.alpha+=((.14+fiesta*.4+tens*.3)*(q||t%7>.12?1:.4)-V.halo.alpha)*k;V.halo2.alpha+=((V.halo2.on?.4+.12*Math.sin(t*5):0)-V.halo2.alpha)*k}
const carga=c=>{C=c;S=c.S;S.neon={ap:20,pos:[3,8,11,4,16],q:0,m:1,g:0,apg:20,...S.neon};if(!BETS.includes(S.neon.ap))S.neon.ap=20;if(!Array.isArray(S.neon.pos)||S.neon.pos.length!==5)S.neon.pos=[3,8,11,4,16]};
return{carga,montar,repite,tira,BETS,T,PAY,juzga,get ocupada(){return busy},
 entrar(){V.gr=0;V.st=null;R_.pon(S.neon.pos);R_.marca();fiesta=0;di(S.neon.q?`Te quedan ${S.neon.q} tiradas gratis`:'Tres rayos encienden la fiesta');pinta();encuadre(W,A)},
 salir(f){if(busy){R_.corre();irse=f;return}ponAuto(false);f()},para(){ponAuto(false)}}})();
