/* Bar Paco: la máquina del bar. Una línea, avances para empujar los rodillos y doble o nada. */
window.Paco=(()=>{
/* ---------- Reglas ----------
   Tres rodillos de 20 posiciones. PAY multiplica la apuesta; una o dos cerezas por la izquierda también pagan.
   Tras una tirada sin premio, una de cada cinco veces hay avances (1, 2 o 3): cada uno baja un rodillo un paso.
   VALOR dice cuánto vale cada parada jugando bien los avances; de ahí sale el consejo de Paco. */
const T=[[0,6,5,4,7,6,3,5,2,6,4,7,5,1,6,3,7,5,4,6],[5,1,6,4,7,3,5,6,0,7,4,6,2,5,3,7,6,4,5,7],[4,6,0,5,3,6,7,2,5,4,6,1,3,5,6,7,4,2,6,5]],L=20,PAY=[200,80,40,25,15,10,8,12],DOS=3,UNA=1,CADA=5,BETS=[5,10,25,50,100,250,500,1000,2500],tope=()=>BETS.indexOf(Carne.tope('paco')),TOPE=4;
const mod=(a,b)=>((a%b)+b)%b,paga=st=>{const s=st.map((p,r)=>T[r][mod(p+1,L)]);return s[0]===s[1]&&s[1]===s[2]?PAY[s[0]]:s[0]===7?s[1]===7?DOS:UNA:0};
const VALOR=(()=>{const v=[new Float32Array(8000)],id=s=>s[0]*400+s[1]*20+s[2],cada=f=>{for(let i=0;i<8000;i++)f([i/400|0,(i/20|0)%20,i%20],i)};cada((s,i)=>v[0][i]=paga(s));for(let n=1;n<4;n++){v[n]=new Float32Array(8000);cada((s,i)=>v[n][i]=v[0][i]||Math.max(...[0,1,2].map(k=>v[n-1][id(s.map((p,j)=>j===k?mod(p-1,L):p))])))}return{de:(s,n)=>v[n][id(s)],v}})();
const consejo=(s,n)=>{const l=[0,1,2].map(k=>VALOR.de(s.map((p,j)=>j===k?mod(p-1,L):p),n-1)),m=Math.max(...l);return m?l.indexOf(m):-1};
const RTP=(()=>{let b=0,a=0;for(let i=0;i<8000;i++){const v=VALOR.v;b+=v[0][i];if(!v[0][i])a+=v[1][i]*.6+v[2][i]*.3+v[3][i]*.1}return(b+a/CADA)/8000})();

const{luz,pon,suave,azar}=Escenario,$=i=>document.getElementById(i),F=Fiesta,N=F.N,elige=a=>a[Math.random()*a.length|0];
let C,S,E_,M,V={},R_,t=0,W=390,A=844,esc=1,busy=false,fast=false,auto=false,irse=null,modo='apuesta',doble=null,fiesta=0,cT=0;
const di=m=>$('pMsg').textContent=m;
async function montar(c){C=c;M=await(await fetch('img/paco/medidas.json')).json();const X=await Escenario.cargar('img/paco/',['fondo','maquina','marco']);const nodo=V.nodo=new PIXI.Container();V.fondo=pon(X.fondo,0,0,520,1000,nodo);V.halo=pon(luz('255,190,90'),0,0,700,700,nodo,{c:1,add:1,a:.2});const w=V.maq=new PIXI.Container();nodo.addChild(w);pon(X.maquina,-M.mx,-M.my,520,1000,w);
 R_=Rodillos.crea({en:w,cajas:M.rodillos,filas:3,tiras:T,dib:Dibujos.PACO.map(Dibujos.fruta),fondo:0xfffaf0,esc:2,para:i=>{Sonido.parada(i);C.vibrar(16)}});
 V.linea=new PIXI.Graphics();w.addChild(V.linea);pon(X.marco,...M.capas.marco,w);V.bomb=M.bombillas.map(([x,y])=>{const g=pon(luz('255,210,130'),x,y,22,22,w,{c:1,add:1}),b=new PIXI.Graphics().rect(-2.5,-2.5,5,5).fill(0xffffff);b.position.set(x,y);w.addChild(b);return{g,b}});
 // la moneda del doble o nada
 V.mon=new PIXI.Container();V.mon.visible=false;nodo.addChild(V.mon);const ca=k=>{const l=Gatos.sobre(Gatos.lienzo(40,40),()=>{E(20,20,19,19,'#7a3a08');E(20,20,18,18,'#ffd23f');E(20,20,15,15,'#e8a020');E(20,20,14,14,'#ffd23f');k?cara(6,5,ISA):(E(20,20,7,6,'#c8741e'),E(12,13,3,3,'#c8741e'),E(20,10,3,3,'#c8741e'),E(28,13,3,3,'#c8741e'))});return Escenario.nitida(l)};V.lados=[ca(0),ca(1)];V.mo=new PIXI.Sprite(V.lados[1]);V.mo.anchor.set(.5);V.mon.addChild(V.mo);
 $('pMenos').onclick=()=>apuesta(-1);$('pMas').onclick=()=>apuesta(1);$('pGo').onclick=()=>auto?ponAuto(false):busy?(fast=true,R_.corre()):tira();$('pAuto').onclick=()=>{Sonido.toque();ponAuto(!auto);if(auto&&!busy)tira()};$('pPre').onclick=()=>{Sonido.toque();premios()};
 document.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>avanza(+b.dataset.pa));$('pCon').onclick=()=>modo==='avances'&&S.paco.av>0&&avanza(Math.max(0,consejo(S.paco.pos,S.paco.av)));$('pDej').onclick=()=>{if(busy)return;S.paco.av=0;C.guarda();Sonido.cerrar();di('Otra vez será');pone('apuesta')};
 $('pCob').onclick=()=>{if(busy)return;doble=null;Sonido.caja();di('Cobrado');pone('apuesta')};$('pDob').onclick=dobla;
 addEventListener('keydown',e=>{if(Escenario.viva!=='paco'||C.abierta()||e.repeat||e.code!=='Space'||e.target.tagName==='BUTTON')return;e.preventDefault();$('pGo').click()});
 Escenario.alta('paco',{nodo,paso,encuadre})}
const encuadre=(w,h)=>{W=w;A=h;const st=C.margen(),ar=st.a+70,ab=st.b+($('pMandos').offsetHeight||190)+10,al=M.abajo-M.arriba,hueco=h-ar-ab;esc=Math.min(w/330,hueco/al,1.8);const oy=ar+(hueco-al*esc)/2-M.arriba*esc,ox=(w-390*esc)/2;V.maq.scale.set(esc);V.maq.position.set(ox,oy);
 // el fondo va a la misma escala que la máquina para que la barra coincida; si no llega a los bordes, crece
 const e=Math.max(esc,w/515);V.fondo.width=520*e;V.fondo.height=1000*e;V.fondo.position.set(w/2-260*e,oy+M.abajo*esc-(M.abajo+M.my)*e);V.tapa??=(()=>{const g=new PIXI.Graphics();V.nodo.addChildAt(g,0);return g})();V.tapa.clear().rect(0,0,w,h/2).fill(0x6a4a2a).rect(0,h/2,w,h/2).fill(0x3a1420);V.halo.position.set(w/2,oy+380*esc);V.mon.position.set(w/2,oy+380*esc);V.f=[w/2,oy+437*esc]};
const pone=m=>{modo=m;$('pMandos').dataset.f=m;pinta()};
const pinta=()=>{const p=S.paco;$('pAp').textContent=C.N(p.ap);$('pMenos').disabled=busy||auto||p.ap===BETS[0];$('pMas').disabled=busy||auto||BETS.indexOf(p.ap)>=tope();$('pGo').textContent=auto?'Basta':busy?'Parar':'Girar';$('pGo').classList.toggle('para',busy||auto);$('pAuto').setAttribute('aria-pressed',auto);$('pAvi').textContent=p.av===1?'Un avance':`${p.av} avances`;if(doble)$('pDob').textContent=`Doblar ${N(doble.w)}`};
const apuesta=d=>{if(busy)return;const p=S.paco,i=BETS.indexOf(p.ap)+d;p.ap=BETS[Math.max(0,Math.min(tope(),i))];Sonido.ficha(i*3);C.guarda();di(S.bal<p.ap?'No te llega para esa apuesta':'');pinta()};
const ponAuto=v=>{auto=v;pinta()};
const NADA=['Nada, chaval','La siguiente es la buena','Paco niega con la cabeza','Casi, casi','Ponme otra','Se oye el telediario','Ni para pipas'];
// La jugada otra vez, despacio. No toca la partida
async function repite({stops:st,bet},alGanar){busy=true;const f=[W/2,V.maq.y+M.rodillos[0][1]*esc+M.rodillos[0][3]*esc/2];V.gana=0;doble=null;R_.marca();F.camara(1.1,1.2,...f);Sonido.palanca();const n=st.length,ps=st.map((p,i)=>R_.gira(i,p,.8+i*.35,2+i));await ps[n-2];Escenario.ritmo=.32;R_.tension(n-1);F.camara(1.35,.45,...f);await ps[n-1];R_.tension(-1);R_.marca(['0,1','1,1','2,1'],true);V.gana=3;fiesta=1;await F.espera(180);Escenario.ritmo=.5;Sonido.premio(2);C.vibrar(F.PULSO[2]);F.destello();F.monedas(40,...V.f);alGanar();F.camara(1.04,.9,...f);await F.espera(1300);Escenario.ritmo=1;await F.espera(1500);fiesta=0;busy=false;pinta()}
async function tira(){if(C.abierta()||busy||Repe.viendo)return;const p=S.paco;if(modo!=='apuesta')return;
 if(S.bal<p.ap){ponAuto(false);Sonido.no();di('No te llega');if(S.bal<BETS[0])C.sinFichas();return}
 busy=true;fast=false;doble=null;R_.marca();V.gana=0;fiesta=0;F.cartel('');di('');Sonido.palanca();C.vibrar(14);
 const st=T.map(()=>F.rnd(L)),m=paga(st),win=m*p.ap,antes=S.bal-p.ap,av=!m&&F.rnd(CADA)===0?(q=>q<6?1:q<9?2:3)(F.rnd(10)):0;
 // Guardado antes de animar, avances incluidos
 S.bal=antes+win;p.pos=st;p.av=av;p.apv=p.ap;S.wag+=p.ap;S.won+=win;S.spins++;S.best=Math.max(S.best,win);S.chapas++;C.anota('paco',p.ap,win);C.guarda();C.fichas(antes);pinta();
 await Promise.all([R_.gira(0,st[0],.8,2),R_.gira(1,st[1],1.2,3),R_.gira(2,st[2],1.6,4)]);C.chapas(1);
 const ap=p.ap;await cierra_(m,win,antes);if(m>=8)Repe.ofrece(C.jugada({j:'paco',d:{stops:st,bet:ap},w:win,x:m}))}
// Lo que pasa cuando los rodillos ya están quietos
async function cierra_(m,win,antes){const p=S.paco;if(m){const s=p.pos.map((x,r)=>T[r][mod(x+1,L)]),n=s[0]===s[1]&&s[1]===s[2]?3:m===DOS?2:1;R_.marca(['0,1','1,1','2,1'].slice(0,n),m>1);V.gana=m>1?n:0}
 if(m>1){fiesta=1;await F.premio(win,m,{antes,x:V.f[0],y:V.f[1],cy:A*.2,t:m>=80?'¡ESPECIAL!':0});await F.espera(auto?500:150);F.cartel('');fiesta=0}else if(m){C.fichas(S.bal);Sonido.ficha(2);di('Una cereza: recuperas la apuesta');await F.espera(auto?350:60)}
 else{C.fichas(S.bal);if(p.av){Sonido.aviso();C.vibrar([30,50,30]);di(elige(['Paco te deja empujar','Dale un golpecito','¡Avances!']))}else{di(elige(NADA));Sonido.nada();await F.espera(auto?350:60)}}
 busy=false;if(p.av)pone('avances');else if(m>1&&!auto&&!irse){doble={w:win,n:0};di('¿Cobras o doblas?');pone('doble')}else pone('apuesta');
 if(irse){const f=irse;irse=null;ponAuto(false);doble=null;f();return}
 if(auto){if(m>=25){ponAuto(false);return}if(p.av){await F.espera(420);if(auto&&!busy)avanza(Math.max(0,consejo(p.pos,p.av)))}else if(Escenario.viva==='paco'&&!C.abierta())tira();else ponAuto(false)}}
async function avanza(i){const p=S.paco;if(busy||modo!=='avances'||!p.av||C.abierta())return;busy=true;p.pos=p.pos.map((x,j)=>j===i?mod(x-1,L):x);p.av--;const m=paga(p.pos),win=m*p.apv,antes=S.bal;if(m){p.av=0;S.bal+=win;S.won+=win;S.best=Math.max(S.best,win);S.est.juegos.paco.ga+=win}C.guarda();pinta();Sonido.golpe();await R_.baja(i);await cierra_(m,win,antes)}
// Doble o nada: cara, el doble; cruz, nada. Mitad y mitad
async function dobla(){if(busy||!doble||C.abierta())return;busy=true;$('pDob').disabled=$('pCob').disabled=true;const w=doble.w,si=F.rnd(2)===1,antes=S.bal;S.bal+=si?w:-w;S.won+=si?w:-w;S.est.juegos.paco.ga+=si?w:-w;if(si)S.best=Math.max(S.best,w*2);C.guarda();di('Cara, el doble. Cruz, nada…');R_.marca();V.gana=0;V.mon.visible=true;Sonido.pasada();
 let u=0;await F.tween(1.3,k=>{const v=k*9*Math.PI+(si?Math.PI:0),c=Math.cos(v);V.mo.texture=V.lados[c<0?1:0];const z=esc*(2.6+Math.sin(k*Math.PI)*1.6);V.mo.scale.set(z*Math.max(.06,Math.abs(c)),z);V.mo.y=-Math.sin(k*Math.PI)*150*esc;if((v/Math.PI|0)!==u){u=v/Math.PI|0;Sonido.tic(u%3)}},k=>1-(1-k)**1.6);
 V.mo.texture=V.lados[si?1:0];V.mo.scale.set(esc*2.6);Sonido.parada(0);C.vibrar(40);await F.espera(250);
 if(si){doble={w:w*2,n:doble.n+1};Sonido.premio(Math.min(2,doble.n));F.monedas(14,W/2,A*.5);await F.cuenta(antes,S.bal,.6)}else{doble=null;Sonido.nada();C.fichas(S.bal)}await F.espera(350);V.mon.visible=false;busy=false;$('pDob').disabled=$('pCob').disabled=false;
 if(irse){const f=irse;irse=null;doble=null;f();return}
 if(si&&doble.n<TOPE){di(`¡Cara! Ya son ${N(doble.w)}. ¿Otra?`);pone('doble')}else{di(si?'¡Cara! Paco se planta aquí':'Cruz. Paco se encoge de hombros');doble=null;pone('apuesta')}}
const odds=()=>{const s=PAY.map(()=>0);let d=0,u=0;for(let i=0;i<8000;i++){const st=[i/400|0,(i/20|0)%20,i%20],m=paga(st);if(m===UNA)u++;else if(m===DOS)d++;else if(m)s[T[0][mod(st[0]+1,L)]]++}return{s:s.map(x=>x/8000),d:d/8000,u:u/8000}};
const premios=()=>{const p=S.paco;C.ventana(`<h2 id="dt">Premios</h2><p>Solo cuenta la línea del centro. Apostando ${p.ap} fichas, tres iguales pagan:</p><div class="pagos">${PAY.map((x,i)=>`<div><canvas data-fr="${Dibujos.PACO[i]}"></canvas><span><b>${N(x*p.ap)}</b>${Dibujos.FRUTA[Dibujos.PACO[i]][0]}</span></div>`).join('')}</div>
 <p>Dos cerezas por la izquierda pagan ${N(DOS*p.ap)}, y una te devuelve la apuesta.</p><h3>Avances</h3><p>Una de cada cinco veces que no hay premio, Paco te deja empujar: cada avance baja un rodillo un paso. Se acaban con el primer premio. Si dudas, pregúntale a Paco: siempre elige la mejor jugada.</p><h3>Doble o nada</h3><p>Tras un premio puedes jugártelo a cara o cruz hasta ${TOPE} veces. Es mitad y mitad, sin trampa.</p>
 ${(o=>Azar.panel(S,'paco','Probabilidad en cada tirada',[...o.s.map((x,i)=>[`Trío de ${i===1?'BAR':Dibujos.FRUTA[Dibujos.PACO[i]][0].toLowerCase()}`,Azar.uno(x)]),['Dos cerezas',Azar.uno(o.d)],['Una cereza',Azar.uno(o.u)]],`Sin contar los avances. Usándolos bien, los premios suman de media el ${Azar.pc(RTP)} de lo apostado.`))(odds())}<p>Cada tirada da una chapa.</p>`);document.querySelectorAll('[data-fr]').forEach(c=>C.pinta(c,Dibujos.fruta(c.dataset.fr)))};
function paso(dt){t+=dt;const q=suave.matches;R_.paso(dt);V.bomb.forEach((b,i)=>{const c=q?.8:fiesta?(Math.floor(t*11)+i)%2?1:.15:R_.gira_?((i-Math.floor(t*16))%4+4)%4<2?1:.2:((i+Math.floor(t*2.5))%2)?.85:.3;b.g.alpha=c*.8;b.b.alpha=.3+c*.7;b.b.tint=i%2?0xffe9a8:0xffb060});V.halo.alpha=.16+fiesta*.35;
 V.linea.clear();if(V.gana){const a=R_.centro(0,1),b=R_.centro(V.gana-1,1);V.linea.moveTo(a[0]-34,a[1]).lineTo(b[0]+34,b[1]).stroke({width:3.5,color:0xe8305a,alpha:.55+.35*Math.sin(t*9)})}
 // mientras hay avances, el rodillo que mejor pinta no se chiva: solo laten los tres
 R_.rod.forEach((r,i)=>r.c.y=r.r[1]+(modo==='avances'&&!busy&&!q?Math.sin(t*5+i)*1.2:0))}
const carga=c=>{C=c;S=c.S;S.paco={ap:10,pos:[7,3,1],av:0,apv:10,...S.paco};if(!BETS.includes(S.paco.ap))S.paco.ap=10;if(!Array.isArray(S.paco.pos)||S.paco.pos.length!==3)S.paco.pos=[7,3,1]};
return{carga,montar,repite,tira,BETS,RTP,T,paga,consejo,VALOR,get ocupada(){return busy},
 entrar(){R_.pon(S.paco.pos);R_.marca();V.gana=0;fiesta=0;doble=null;di(S.paco.av?'Te quedan avances':'Una de la casa, y a jugar');pone(S.paco.av?'avances':'apuesta');encuadre(W,A)},
 salir(f){if(busy){fast=true;R_.corre();irse=f;return}ponAuto(false);doble=null;f()},para(){ponAuto(false)},_modo:()=>modo}})();
