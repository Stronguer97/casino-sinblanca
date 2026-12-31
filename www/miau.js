/* Tragaperras Miau: la máquina es un gato y la palanca, su cola. */
window.Miau=(()=>{
/* ---------- Reglas ----------
   Cada rodillo tiene 24 posiciones y el azar elige una con la misma probabilidad.
   El símbolo 0 es comodín. PAY multiplica la apuesta de una línea (apuesta total / 5). */
const STR=[[0,5,3,7,6,1,4,5,7,2,6,3,5,7,0,4,6,1,7,5,3,2,6,4],[6,2,7,4,5,0,3,6,7,1,5,4,6,3,7,5,2,4,6,0,7,3,5,1],[7,3,6,0,5,4,7,2,5,6,1,3,7,4,5,6,0,3,7,1,4,6,5,2]];
const L=24,PAY=[250,35,25,20,12,8,6,5],LIN=[[1,1,1],[0,0,0],[2,2,2],[0,1,2],[2,1,0]],LC=[0xffe04a,0x4fe3ec,0xff7ab8,0x8affa0,0xffa04a],BETS=[5,10,25,50,100,250,500,1000,2500],tope=()=>BETS.indexOf(Carne.tope('miau'));
const mod=(a,b)=>((a%b)+b)%b;
const rnd=n=>{const u=new Uint32Array(1),m=Math.floor(2**32/n)*n;do crypto.getRandomValues(u);while(u[0]>=m);return u[0]%n};
const line=a=>{const b=a.find(x=>x);return b===undefined?PAY[0]:a.every(x=>!x||x===b)?PAY[b]:0};
const play=stops=>LIN.map((l,i)=>({i,m:line(l.map((r,c)=>STR[c][mod(stops[c]+r,L)]))})).filter(x=>x.m);

const{azar,lim,ease,luz,pon,nitida,suave}=Escenario,$=i=>document.getElementById(i);
let M,V={},t=0,W=390,A=844,esc=1,ox=0,oy=0,C,busy=false,fast=false,auto=false,irse=null,pos=[4,20,2],giros=[null,null,null],fiesta=0,tension=0,cola=0,colaV=0,tiron=null,ojos='',ojosT=0,ciego=3,mirada=[0,0],lineas=[],hot=[],dim=0,alto=62,tiempo=0;
const esperas=[],espera=ms=>new Promise(r=>esperas.push([ms/1000,r])); // relojes que se paran con la app

async function montar(casino){
 C=casino;M=await(await fetch('img/miau/medidas.json')).json();const T=await Escenario.cargar('img/miau/',['fondo','rayos','maquina','marco','patas','cola']);
 const nodo=V.nodo=new PIXI.Container();V.fondo=pon(T.fondo,0,0,520,1000,nodo,{c:1});V.rayos=pon(T.rayos,0,0,520,1000,nodo,{c:1,a:.3});V.halo=pon(luz('255,120,190'),0,0,620,620,nodo,{c:1,add:1,a:.25});
 const w=V.maq=new PIXI.Container();nodo.addChild(w);const k=M.capas,[gx,gy]=M.giro;
 V.cola=pon(T.cola,gx,gy,k.cola[2],k.cola[3],w);V.cola.anchor.set((gx-k.cola[0])/k.cola[2],(gy-k.cola[1])/k.cola[3]);
 pon(T.maquina,-M.mx,-M.my,520,1000,w);
 V.ojo=M.ojos.map(([x,y,e])=>{const o=new PIXI.Container();o.position.set(x,y);w.addChild(o);
  const pu=new PIXI.Graphics().rect(-e*2,-e*7,e*4,e*14).rect(-e*3,-e*5,e*6,e*10).fill(0x1a0c34).rect(e*.2,-e*5.500,e*2.2,e*3).fill(0xffffff);
  const pa=new PIXI.Graphics().ellipse(0,0,e*11.2,e*12.200).fill(0xffa050);
  const pf=new PIXI.Graphics();[[-7,2],[-6,0],[-5,-1.500],[-4,-2.500],[-2.500,-3.200],[-1,-3.500],[.5,-3.500],[2,-3.200],[3.500,-2.500],[5,-1.500],[6,0],[7,2]].forEach(([a,b])=>pf.rect((a-1)*e,(b-1)*e,e*2.2,e*2.6).fill(0x1a0c34));
  const pc=new PIXI.Graphics().rect(-e*8,e,e*16,e*2).fill(0x1a0c34);o.addChild(pu,pa,pf,pc);return{o,pu,pa,pf,pc,e}});
 // rodillos: textura nítida y otra movida para cuando van deprisa
 const sim=Dibujos.SLOT.map(n=>Dibujos.simbolo(n));V.tex=sim.map(nitida);
 V.mov=sim.map(s=>{const c=Gatos.lienzo(28,44),g=c.getContext('2d');g.globalAlpha=.16;for(let i=0;i<13;i++)g.drawImage(s,0,2+i);return nitida(c)});
 V.rod=M.rodillos.map((r,i)=>{const c=new PIXI.Container();c.position.set(r[0],r[1]);w.addChild(c);const mk=new PIXI.Graphics().rect(0,0,r[2],r[3]).fill(0xffffff);c.addChild(mk);c.mask=mk;c.addChild(new PIXI.Graphics().rect(0,0,r[2],r[3]).fill(0xfff3dc));
  const h=r[3]/3,s=Array.from({length:5},()=>{const o=new PIXI.Container(),ho=new PIXI.Graphics().rect(-r[2]/2,-h/2,r[2],h).fill(0xffe27a),q=new PIXI.Sprite(V.tex[0]);ho.alpha=0;q.anchor.set(.5);o.addChild(ho,q);o.x=r[2]/2;c.addChild(o);return{o,q,ho}});
  // curva del tambor: sombra arriba y abajo por escalones
  const so=new PIXI.Graphics();[[0,.5],[7,.3],[14,.15],[21,.06]].forEach(([y,a])=>so.rect(0,y,r[2],7).rect(0,r[3]-y-7,r[2],7).fill({color:0x2a0c40,alpha:a}));so.rect(0,h-.7,r[2],1.4).rect(0,h*2-.7,r[2],1.4).fill({color:0x2a0c40,alpha:.1});c.addChild(so);
  const ve=new PIXI.Graphics().rect(0,0,r[2],r[3]).fill(0x1a0c34);ve.alpha=0;c.addChild(ve);return{c,s,h,w:r[2],r,ve}});
 V.tension=pon(luz('255,220,120'),M.rodillos[2][0]+37,M.rodillos[2][1]+95,190,330,w,{c:1,add:1,a:0});
 pon(T.marco,...k.marco,w);V.linea=new PIXI.Graphics();w.addChild(V.linea);
 V.bomb=M.bombillas.map(([x,y])=>{const g=pon(luz('255,200,120'),x,y,22,22,w,{c:1,add:1}),b=new PIXI.Graphics().rect(-2.500,-2.500,5,5).fill(0xffffff);b.position.set(x,y);w.addChild(b);return{g,b}});
 V.mon=new PIXI.Container();w.addChild(V.mon);pon(T.patas,...k.patas,w);
 const mo=(n)=>nitida(Gatos.sobre(Gatos.lienzo(15,15),()=>layer(()=>{const a=[6,4.200,2,.8][n];E(7,7,a,6,'#ffd23f');if(a>3){R(6,4,2,6,'#c8741e');px(5,5,'#fff6c0')}else R(7,2,1,10,'#c8741e')},'#7a3a08',15,15)));V.cara=[0,1,2,3].map(mo);V.monedas=[];
 V.fl=new PIXI.Graphics().rect(0,0,4000,4000).fill(0xffffff);V.fl.alpha=0;V.fl.eventMode='none';nodo.addChild(V.fl);
 // la cola se toca o se baja con el dedo
 const z=V.zona=new PIXI.Container();z.eventMode='static';z.cursor='pointer';z.hitArea=new PIXI.Rectangle(gx-26,k.cola[1]-14,88,k.cola[3]+30);w.addChild(z);
 z.on('pointerdown',e=>{tiron={y:e.global.y,id:e.pointerId,k:0}});nodo.eventMode='static';nodo.hitArea={contains:()=>true};
 nodo.on('globalpointermove',e=>{mirada=[lim((e.global.x-W/2)/W*2,-1,1),lim((e.global.y-oy-283*esc)/300,-1,1)];if(tiron&&e.pointerId===tiron.id){tiron.k=lim((e.global.y-tiron.y)/(110*esc));cola=tiron.k}});
 const fin=()=>{if(!tiron)return;const k=tiron.k;tiron=null;if(k<.08||k>.45){if(k<.08)cola=.85;tira()}else Sonido.cerrar()};nodo.on('pointerup',fin);nodo.on('pointerupoutside',fin);nodo.on('pointercancel',()=>tiron=null);
 const cara=new PIXI.Container();cara.eventMode='static';cara.hitArea=new PIXI.Rectangle(80,175,230,140);w.addChild(cara);cara.on('pointertap',()=>{if(busy)return;ojos='feliz';ojosT=1.2;Sonido.miau(0);C.vibrar(18)});
 $('mMenos').onclick=()=>pasoAp(-1);$('mMas').onclick=()=>pasoAp(1);$('mGo').onclick=()=>{if(auto){pon_auto(false);return}tira()};$('mAuto').onclick=()=>{Sonido.toque();pon_auto(!auto);if(auto&&!busy)tira()};$('mPre').onclick=()=>{Sonido.toque();premios()};
 addEventListener('keydown',e=>{if(Escenario.viva!=='miau'||C.abierta()||e.repeat||e.code!=='Space'||e.target.tagName==='BUTTON')return;e.preventDefault();tira()});
 Escenario.alta('miau',{nodo,paso,encuadre});
}
const encuadre=(w,h)=>{W=w;A=h;const st=C.margen(),ar=st.a+66,ab=st.b+($('mMandos').offsetHeight||190)+14,hueco=h-ar-ab;esc=Math.min(w/390,hueco/500,1.7);ox=(w-390*esc)/2;const resto=Math.max(0,hueco-438*esc);oy=ar+Math.min(resto,70+resto*.35)-160*esc;
 V.maq.scale.set(esc);V.maq.position.set(ox,oy);const cx=w/2,cy=oy+370*esc;for(const s of[V.fondo,V.rayos]){const e=Math.max(w/470,(Math.max(cy,h-cy)*2)/900);s.position.set(cx,cy);s.width=520*e;s.height=1000*e}V.rayos.b=V.rayos.scale.x;V.halo.position.set(cx,cy);
 const ban=$('mCartel');ban.style.top=Math.max(st.a+64,oy+162*esc-112)+'px'};

/* ---------- Pantalla ---------- */
const N=n=>n.toLocaleString('es-ES',{useGrouping:'always'});
const di=(m,c='')=>{const e=$('mMsg');e.textContent=m;e.className=c};
const cartel=(a,b='',n=0)=>{const e=$('mCartel');e.className='cartel '+(a?'v n'+n:'');if(a){$('mTit').innerHTML=[...a].map((h,i)=>`<i style="--i:${i}">${h===' '?'&nbsp;':h}</i>`).join('');$('mSub').textContent=b}};
const pinta=()=>{const S=C.S;$('mAp').textContent=C.N(S.bet);$('mMenos').disabled=busy||auto||S.bet===BETS[0];$('mMas').disabled=busy||auto||BETS.indexOf(S.bet)>=tope();$('mGo').textContent=auto?'Basta':busy?'Parar':'Girar';$('mGo').classList.toggle('para',busy||auto);$('mAuto').setAttribute('aria-pressed',auto)};
const pasoAp=d=>{if(busy)return;const S=C.S;S.bet=BETS[lim(BETS.indexOf(S.bet)+d,0,tope())];Sonido.ficha(BETS.indexOf(S.bet)*3);C.guarda();pinta();if(S.bal<S.bet)di('No te llega para esa apuesta');else di('')};
const pon_auto=v=>{auto=v;pinta()};

/* ---------- Tirada ---------- */
const rueda=(i,stop,seg,vueltas)=>new Promise(done=>{const a=mod(pos[i],L);giros[i]={a,stop,dist:vueltas*L+mod(a-stop,L),seg:suave.matches?.22:seg,t:0,ult:a,done}});
const contar=(b,seg,f)=>new Promise(r=>{let n=0;V.cuenta={t:0,seg:suave.matches?.01:seg,b,f,r,n}});
const elige=a=>a[Math.random()*a.length|0];
const LOSE=['Miau. Nada.','Bostezo general','Lo ha tirado de la mesa','Te mira con desprecio','Ni caso','Se lame una pata','Casi, humano'];
async function tira(){
 if(C.abierta()||Repe.viendo)return;if(busy){fast=true;return}const S=C.S;
 if(S.bal<S.bet){pon_auto(false);Sonido.no();di(S.bal<BETS[0]?'Sin blanca':'Baja la apuesta');if(S.bal<BETS[0])C.sinFichas();return}
 busy=true;fast=false;lineas=[];hot=[];dim=0;fiesta=0;cartel('');di('');if(!tiron&&cola<.3)cola=.85;Sonido.palanca();C.vibrar(14);
 const stops=STR.map(()=>rnd(L)),hits=play(stops),win=hits.reduce((s,h)=>s+h.m,0)*S.bet/5,antes=S.bal-S.bet;
 /* El resultado se guarda ya: cerrar a mitad de tirada no cambia nada */
 S.bal=antes+win;S.wag+=S.bet;S.won+=win;S.spins++;S.best=Math.max(S.best,win);S.pos=stops;S.chapas++;C.anota('miau',S.bet,win);C.guarda();
 C.fichas(antes);pinta();ojos='';
 const pend=Math.max(...LIN.map(l=>line([STR[0][mod(stops[0]+l[0],L)],STR[1][mod(stops[1]+l[1],L)],0]))),hay=pend>=20;
 const r=[rueda(0,stops[0],.95,2),rueda(1,stops[1],1.35,3),rueda(2,stops[2],hay?2.7:1.75,hay?6:4)];
 r[1].then(()=>{if(hay&&!fast&&!suave.matches){tension=1;V.lat=0}});await Promise.all(r);tension=0;
 const x=win/S.bet;C.chapas(1);
 if(win){hits.forEach(h=>{lineas.push({l:LIN[h.i],c:LC[h.i],t:0});LIN[h.i].forEach((f,c)=>hot.push(c+','+f))});dim=1}
 if(x>1){const n=x>=25?3:x>=8?2:x>=3?1:0;fiesta=[.35,.6,1,1][n];ojos='feliz';ojosT=[1.2,1.8,3,5][n];Sonido.premio(n);if(n>1)Musica.aparta(n>2?5:3);C.vibrar(Fiesta.PULSO[n]);
  if(n>1&&!suave.matches)V.fl.alpha=.75;V.sacude=n>1?.5:0;echa([5,12,30,80][n]);
  cartel(n>2?'PREMIAZO':n>1?'¡MARRAMIAU!':n?'¡PREMIO!':elige(['¡Ronroneo!','¡Miau!']),'',n);
  await contar(win,[.45,.8,1.5,2.8][n],v=>{$('mSub').textContent=`+${N(v)} fichas`;C.fichas(antes+v)});
  C.fichas(S.bal);if(n)Sonido.cascada(6);if(n>1)Repe.ofrece(C.jugada({j:'miau',d:{stops,bet:S.bet},w:win,x:+x.toFixed(1)}));await espera(auto?[350,600,1200,2200][n]:120)}
 // Lo que devuelve menos de lo apostado no se celebra
 else{C.fichas(S.bal);if(win){Sonido.ficha(2);di(win===S.bet?'Recuperas la apuesta':`Vuelven ${N(win)} de ${N(S.bet)}`)}else{di(elige(LOSE));if(hay)Sonido.nada()}ojosT=.18;ojos='cerrados';await espera(auto?420:60)}
 busy=false;pinta();if(irse){const f=irse;irse=null;pon_auto(false);f();return}
 if(auto){if(x>=25)pon_auto(false);else if(Escenario.viva==='miau'&&!C.abierta())tira();else pon_auto(false)}
}
// La misma jugada otra vez, despacio y de cerca. No toca la partida
async function repite({stops,bet},alGanar){busy=true;fast=false;lineas=[];hot=[];dim=0;fiesta=0;ojos='';cartel('');di('');cola=.85;const hits=play(stops),n=hits.reduce((s,h)=>s+h.m,0)/5>=25?3:2,f=[ox+195*esc,oy+370*esc];Sonido.palanca();
 const r=[rueda(0,stops[0],.9,2),rueda(1,stops[1],1.4,3),rueda(2,stops[2],2.1,4)];Fiesta.camara(1.15,1.2,...f);await r[1];Escenario.ritmo=.32;tension=1;V.lat=0;Fiesta.camara(1.45,.45,...f);await r[2];tension=0;
 hits.forEach(h=>{lineas.push({l:LIN[h.i],c:LC[h.i],t:0});LIN[h.i].forEach((q,c)=>hot.push(c+','+q))});dim=1;await espera(180);Escenario.ritmo=.5;fiesta=1;ojos='feliz';ojosT=4;Sonido.premio(n);C.vibrar(Fiesta.PULSO[n]);if(!suave.matches)V.fl.alpha=.75;V.sacude=.4;echa(n>2?70:36);alGanar();
 Fiesta.camara(1.06,.9,...f);await espera(1300);Escenario.ritmo=1;await espera(1500);fiesta=0;busy=false;pinta()}
const echa=n=>{if(suave.matches)return;for(let i=0;i<n;i++)V.monedas.push({e:i*(n>40?.03:.035),x:azar(150,240),y:575,vx:azar(-190,190),vy:azar(-620,-260),r:azar(0,9),v:azar(7,15),k:azar(1.300,2.100),s:null,b:0})};
// Lo que puede salir, contado parada a parada
let odds;const cuenta=()=>{if(odds)return odds;const s=Array(8).fill(0);let a=0,g=0,m=0;for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){const h=play([i,j,k]),w=h.reduce((x,y)=>x+y.m,0)/5;if(w)a++;if(w>1)g++;if(w>=10)m++;for(const v of new Set(h.map(x=>x.m)))s[PAY.indexOf(v)]++}const T=L**3;return odds={s:s.map(x=>x/T),a:a/T,g:g/T,m:m/T}};
const premios=()=>{const S=C.S;C.ventana(`<h2 id="dt">Premios</h2><p>Tres iguales en una línea. Apostando ${S.bet} fichas, cada línea paga:</p>
 <div class="pagos">${PAY.map((p,i)=>`<div><canvas data-s="${Dibujos.SLOT[i]}" width="28" height="28"></canvas><span><b>${N(p*S.bet/5)}</b>${Dibujos.SIMBOLO[Dibujos.SLOT[i]][0]}</span></div>`).join('')}</div>
 <p>Levi vale por cualquier símbolo. Se juegan siempre las cinco líneas:</p>
 <div class="lin">${LIN.map((l,i)=>`<svg viewBox="0 0 60 60" aria-hidden="true">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${c*20+1}" y="${r*20+1}" width="18" height="18" fill="${l[c]===r?'#'+LC[i].toString(16):'#3a2c78'}"/>`).join('')).join('')}</svg>`).join('')}</div>
 ${(o=>Azar.panel(S,'miau','Probabilidad en cada tirada',[['Que caiga algún premio',Azar.uno(o.a)],['Ganar más de lo apostado',Azar.uno(o.g)],['Diez veces la apuesta o más',Azar.uno(o.m)],...o.s.map((p,i)=>[`Trío de ${i<5?Dibujos.SIMBOLO[Dibujos.SLOT[i]][0].split(',')[0]:Dibujos.SIMBOLO[Dibujos.SLOT[i]][0].toLowerCase()}`,Azar.uno(p)])],'De media, los premios suman el 94,4 % de lo apostado.'))(cuenta())}<p>Cada tirada da una chapa, ganes o pierdas.</p>
 <p>Llevas ${N(S.spins)} tiradas y tu mejor premio es de ${N(S.best)} fichas.</p>`)};

/* ---------- Fotogramas ---------- */
function paso(dt){t+=dt;const q=suave.matches;
 for(let i=esperas.length-1;i>=0;i--)if((esperas[i][0]-=dt)<=0)esperas.splice(i,1)[0][1]();
 giros.forEach((g,i)=>{if(!g)return;g.t+=dt;if(fast&&!g.corta){g.corta=1;g.seg=Math.min(g.seg,Math.max(.26,g.t+.18+i*.07))}const k=Math.min(1,g.t/g.seg),s=1.15,u=k-1,e=k<1?1+(s+1)*u**3+s*u*u:1,p=g.a-g.dist*Math.min(e,1.02);g.v=dt?Math.abs(p-pos[i])/dt:0;pos[i]=p;
  if(Math.abs(g.ult-p)>=1.500){g.ult=p;if(i===2||!giros[i+1])Sonido.tic(0,i)}
  if(k>=1){pos[i]=g.stop;giros[i]=null;V.rod[i].bote=0;Sonido.parada(i);C.vibrar(16);g.done()}});
 V.rod.forEach((r,i)=>{const p=pos[i],b=Math.floor(p),fr=p-b,g=giros[i],rap=g&&g.v>16;r.bote=(r.bote??9)+dt;const bo=q||r.bote>.35?0:Math.sin(r.bote*26)*Math.exp(-r.bote*13)*5;r.c.y=r.r[1];
  r.s.forEach((s,j)=>{const n=j-1,id=STR[i][mod(b+n,L)];s.q.texture=rap?V.mov[id]:V.tex[id];s.o.y=(n-fr+.5)*r.h+bo;const on=!g&&hot.includes(i+','+n),pu=on&&!q?1+Math.sin(t*9)*.07:1;s.q.scale.set(2.05*pu);s.q.rotation=on&&!q?Math.sin(t*7+i)*.07:0;s.q.alpha=dim&&!on?.38:1;s.ho.alpha=on?.55+.3*Math.sin(t*8):0});r.ve.alpha=tension&&i<2?.18:0});
 // tensión: la tercera tarda y late
 V.tension.alpha+=((tension?.55+.25*Math.sin(t*14):0)-V.tension.alpha)*Math.min(1,dt*8);if(tension){V.lat=(V.lat||0)-dt;if(V.lat<=0){V.lat=.52;Sonido.latido();C.vibrar(10)}}
 V.linea.clear();lineas.forEach((l,n)=>{l.t+=dt;const k=q?1:Math.min(1,l.t/.35),P=l.l.map((f,c)=>[V.rod[c].r[0]+V.rod[c].w/2,V.rod[c].r[1]+V.rod[c].h*(f+.5)+(n-(lineas.length-1)/2)*4]),y0=P[0][1]+(P[0][1]-P[1][1])*.42,y1=P[2][1]+(P[2][1]-P[1][1])*.42,pts=[[78,y0],...P,[312,y1]],xf=78+234*k;V.linea.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(b[0]<=xf)V.linea.lineTo(...b);else{V.linea.lineTo(xf,a[1]+(b[1]-a[1])*(xf-a[0])/(b[0]-a[0]));break}}V.linea.stroke({width:3.500,color:l.c,alpha:.6+.3*Math.sin(t*9+n)})});
 const gira=giros.some(Boolean);V.bomb.forEach((b,i)=>{const c=q?.8:fiesta>.5?(Math.floor(t*11)+i)%2?1:.15:gira?((i-Math.floor(t*16))%4+4)%4<2?1:.2:((i-Math.floor(t*3))%6+6)%6<4?.75:.3;b.g.alpha=c*.8;b.b.alpha=.3+c*.7;b.b.tint=i%2?0xffe9a8:0xff9ac8});
 // ojos: siguen al dedo, y a los rodillos cuando giran
 ojosT-=dt;if(ojosT<0&&ojos)ojos='';ciego-=dt;if(ciego<-.12)ciego=azar(2,5);const mi=gira?[Math.sin(t*9)*.7,1]:mirada;V.ojo.forEach(o=>{const f=ojos==='feliz',c=!f&&(ojos==='cerrados'||ciego<0);o.pa.visible=f||c;o.pf.visible=f;o.pc.visible=c;o.pu.x+=(mi[0]*o.e*3-o.pu.x)*Math.min(1,dt*9);o.pu.y+=(mi[1]*o.e*2-o.pu.y)*Math.min(1,dt*9);o.pu.scale.x+=((tension?1.500:gira?1.15:1)-o.pu.scale.x)*Math.min(1,dt*7)});
 if(!tiron){colaV+=(-cola*190-colaV*9)*dt;cola+=colaV*dt;if(q)cola=0}V.cola.rotation=cola*1.05+(q||tiron?0:Math.sin(t*1.8)*.035);
 if(V.cuenta){const c=V.cuenta;c.t+=dt;if(fast)c.t=c.seg;const k=Math.min(1,c.t/c.seg),n=Math.floor(k*Math.min(24,c.seg*13));if(n!==c.n){c.n=n;Sonido.cuenta(k)}c.f(Math.round(c.b*ease(k)));if(k>=1){V.cuenta=null;c.r()}}
 V.rayos.alpha+=((fiesta?.35+fiesta*.65:.28)-V.rayos.alpha)*Math.min(1,dt*5);if(!q){const e=V.rayos.b*(1+(fiesta?.05*Math.sin(t*8)*fiesta:.015*Math.sin(t*.9)));V.rayos.scale.set(e)}V.halo.alpha=.22+fiesta*.4;V.halo.width=V.halo.height=(560+Math.sin(t*2)*20)*esc;
 V.fl.alpha=Math.max(0,V.fl.alpha-dt*2.4);V.sacude=Math.max(0,(V.sacude||0)-dt);const sa=q?0:V.sacude*9;V.maq.position.set(ox+azar(-sa,sa),oy+azar(-sa,sa));if(!q){const re=fiesta?Math.sin(t*10)*.006*fiesta:Math.sin(t*1.5)*.0018;V.maq.scale.set(esc*(1-re),esc*(1+re))}
 V.monedas=V.monedas.filter(m=>{if((m.e-=dt)>0)return true;if(!m.s){m.s=new PIXI.Sprite(V.cara[0]);m.s.anchor.set(.5);m.s.scale.set(m.k);V.mon.addChild(m.s)}m.vy+=1050*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.r+=m.v*dt;const a=Math.abs(Math.cos(m.r));m.s.texture=V.cara[a>.8?0:a>.5?1:a>.2?2:3];m.s.position.set(m.x,m.y);if(!m.b&&m.vy>0&&m.y>586){m.b=1;m.vy*=-.38;m.y=586;if(Math.random()<.35)Sonido.monedas(1)}if(m.y<1000)return true;m.s.destroy();return false});
}
window.__slot={STR,play,L};
return{montar,tira,repite,BETS,get ocupada(){return busy},
 entrar(){const S=C.S;pos=[...S.pos];cartel('');di('Tira de la cola');lineas=[];hot=[];dim=0;fiesta=0;pinta()},
 // Salir a mitad de tirada: se acaba deprisa y luego se va
 salir(f){if(busy){fast=true;irse=f;return}pon_auto(false);f()},
 para(){pon_auto(false)},pinta,
 _pon(p){pos=p},_cola:()=>{const g=M.giro;return[ox+(M.capas.cola[0]+60)*esc,oy+(M.capas.cola[1]+40)*esc,110*esc]},_muestra(n){fiesta=1;echa(n)}
}})();
