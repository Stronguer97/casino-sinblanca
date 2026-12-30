/* Blackjack contra Levi. Seis barajas nuevas en cada mano; Levi se planta en 17; el blackjack paga 3 a 2;
   se dobla con dos cartas y se separa una vez. La mano a medias se guarda: cerrar la app no la pierde ni la cambia. */
window.Blackjack=(()=>{
const $=i=>document.getElementById(i),{pon,luz,nitida,suave,azar,lim}=Escenario,F=Fiesta,elige=a=>a[Math.random()*a.length|0],N=F.N;
const VAL=[[10,'#2f6fe0'],[50,'#1a1230'],[100,'#a24bff'],[500,'#e8a020']],MAX=5000;
const total=c=>{let t=0,a=0;for(const x of c){const v=x%13;t+=v?Math.min(v+1,10):11;if(!v)a++}while(t>21&&a){t-=10;a--}return{t,b:a>0}},bj=c=>c.length===2&&total(c).t===21;
/* Todo el reglamento, sin pantalla: recibe el estado y lo cambia */
const paga=(m,el,sep)=>{const y=total(m.c).t,e=total(el).t;if(y>21)return 0;if(!sep&&bj(m.c))return bj(el)?m.ap:m.ap*2.5;if(bj(el))return 0;return e>21||y>e?m.ap*2:y===e?m.ap:0};
const roba=b=>b.mazo.pop(),sirveLevi=b=>{const n=[];if(b.yo.some(m=>total(m.c).t<=21&&!(b.yo.length<2&&bj(m.c))))while(total(b.el).t<17){const c=roba(b);b.el.push(c);n.push(c)}return n};
let C,S,M,V={},t=0,W=390,A=844,esc=1,ox=0,oy=0,yo=[],el=[],busy=false,ap=0,ojos='',ojosT=0,ciego=2,salto=9,irse=null,jugando=false;
const DI={hola:['¿Una partidita?','Siéntate. La silla muerde menos que yo.','Hoy me siento generoso. Mentira.'],pide:['¿Te atreves a pedir otra?','Piénsalo. O no.','Yo me plantaría. O quizá no.','Tic, tac.'],alto:['Con eso, yo no respiraría.','Uf. Qué número más feo para pedir.'],pasa:['Te has pasado. Qué lástima. Para ti.','¡Pum! Demasiado.','Avaricia, se llama eso.'],gana:['Bah. Suerte de gatito.','Habrás contado cartas.','Me tiembla un bigote.','Toma, y no presumas.'],pierde:['La casa da las gracias.','Otra vez será. O no.','No es personal. Es mi sueldo.'],igual:['Empate. Qué aburrido.','Nadie gana, nadie llora.'],bj:['¡Blackjack! Eso no se hace.','Veintiuno de mano. Me ofendes.'],mio:['Blackjack. El mío. Je.'],meP:['¿Pasado yo? Esto está mal contado.','Me he pasado. No se lo digas a nadie.']};
const di=k=>{const e=$('bGlobo');e.textContent=elige(DI[k]);e.classList.remove('v');void e.offsetWidth;e.classList.add('v')};
async function montar(c){C=c;S=c.S;M=await(await fetch('img/blackjack/medidas.json')).json();const T=await Escenario.cargar('img/blackjack/',['fondo','mesa']);
 const nodo=V.nodo=new PIXI.Container(),m=V.m=new PIXI.Container();nodo.addChild(m);m.addChild(new PIXI.Graphics().rect(-900,-900,2200,1500).fill(0x140a2c).rect(-900,600,2200,1200).fill(0x05030a));pon(T.fondo,-M.mx,-M.my,520,1000,m);
 V.cono=new PIXI.Graphics().poly([130,82,260,82,400,470,-10,470]).fill({color:0xffd890,alpha:.07});V.cono.blendMode='add';m.addChild(V.cono);
 V.som=new PIXI.Graphics().ellipse(0,0,90,16).fill({color:0x05030a,alpha:.5});V.som.position.set(195,432);m.addChild(V.som);
 V.gato=new PIXI.Sprite();V.gato.anchor.set(.5,51/54);V.gato.position.set(195,452);m.addChild(V.gato);V.halo=pon(luz('255,216,144'),195,300,430,430,m,{c:1,add:1,a:.13});
 pon(T.mesa,-M.mx,-M.my,520,1000,m);V.pila=new PIXI.Container();V.cartas=new PIXI.Container();m.addChild(V.pila,V.cartas);
 V.polvo=Array.from({length:22},()=>{const p=new PIXI.Graphics().rect(0,0,2,2).fill(0xffe0a0);p.position.set(azar(20,370),azar(90,430));p.f=azar(0,6);m.addChild(p);return p});
 $('bFi').innerHTML=VAL.map(([v],i)=>`<button data-v="${i}" aria-label="Apostar ${v} más"><canvas></canvas><b>${v}</b></button>`).join('');$('bFi').querySelectorAll('button').forEach((b,i)=>{C.pinta(b.firstChild,Dibujos.ficha(VAL[i][1]));b.onclick=()=>sube(VAL[i][0],b)});
 $('bVa').onclick=()=>{if(!ap)return;Sonido.cascada(4);ap=0;pila();ui()};$('bGo').onclick=repartir;$('bPe').onclick=()=>juega('pedir');$('bPl').onclick=()=>juega('plantarse');$('bDo').onclick=()=>juega('doblar');$('bSe').onclick=()=>juega('separar');$('bRe').onclick=()=>{Sonido.toque();reglas()};
 V.toca=new PIXI.Container();V.toca.eventMode='static';V.toca.hitArea=new PIXI.Rectangle(100,170,190,250);m.addChild(V.toca);V.toca.on('pointertap',()=>{ojos='feliz';ojosT=1;salto=0;Sonido.miau(0);C.vibrar(18)});
 Escenario.alta('blackjack',{nodo,paso,encuadre})}
const encuadre=(w,h)=>{W=w;A=h;const st=C.margen(),ar=st.a+66,ab=st.b+($('bMan').offsetHeight||190)+14,hu=h-ar-ab;esc=Math.min(w/390,hu/505,1.9);ox=(w-390*esc)/2;oy=ar-158*esc+Math.max(0,hu-505*esc)*.55;V.m.scale.set(esc);V.m.position.set(ox,oy);etiquetas()};
const en=(x,y)=>[ox+x*esc,oy+y*esc];
const etiquetas=()=>{const pone=(e,x,y,t)=>{e.hidden=t==='';if(t==='')return;e.textContent=t;const[a,b]=en(x,y);e.style.transform=`translate(${Math.round(a)}px,${Math.round(b)}px) translate(-50%,-50%)`};const b=V.b;
 const ve=el.filter(c=>c.boca).map(c=>c.c);pone($('bEl'),70,430,ve.length?`Levi: ${total(ve).t}`:'');for(const h of[0,1]){const m=yo[h],c=m?.filter(c=>c.boca).map(c=>c.c),e=$('bT'+h);if(!c?.length){e.hidden=true;continue}const q=total(c);pone(e,yo.length<2?195:[100,290][h],672,(q.b&&q.t<21&&jugando?`${q.t-10} o `:'')+q.t);e.classList.toggle('on',jugando&&yo.length>1&&b?.i===h);e.classList.toggle('mal',q.t>21)}
 const g=$('bGlobo'),[x,y]=en(272,186);g.style.left=Math.min(W-g.offsetWidth/2-12,x)+'px';g.style.top=y+'px';$('bAp').textContent=ap?`Apuesta: ${N(ap)}`:'Pon tus fichas'};
const ui=()=>{const b=V.b,m=b?.yo[b.i];$('bMan').dataset.f=jugando?'juego':'apuesta';$('bGo').disabled=busy||!ap;$('bVa').disabled=busy||!ap;$('bFi').querySelectorAll('button').forEach(x=>x.disabled=busy);for(const i of['bPe','bPl'])$(i).disabled=busy;$('bDo').disabled=busy||!m||m.c.length!==2||S.bal<m.ap;$('bSe').disabled=busy||!m||b.yo.length>1||m.c.length!==2||Math.min(m.c[0]%13,9)!==Math.min(m.c[1]%13,9)||S.bal<m.ap;etiquetas()};
// Las fichas apostadas, apiladas sobre el tapete
const pila=(cae)=>{V.pila.removeChildren().forEach(x=>x.destroy());let r=ap*(V.b?V.b.yo.reduce((a,m)=>a+m.ap,0)/ap:1)||0,k=0;for(const[v,c]of[...VAL].reverse())while(r>=v&&k<16){r-=v;const s=new PIXI.Sprite(V['c'+c]??=nitida(Dibujos.canto(c)));s.anchor.set(.5);s.scale.set(1.7);const X=58+(k/8|0)*34,Y=566-(k%8)*9;s.position.set(X,Y);V.pila.addChild(s);k++}if(cae&&k){const s=V.pila.children.at(-1),y=s.y;F.tween(.18,q=>{if(!s.destroyed)s.y=y-70*(1-q)},x=>x*x)}};
const sube=(v,b)=>{if(busy||jugando)return;const n=Math.min(ap+v,MAX);if(n===ap||n>S.bal){Sonido.no();b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');if(S.bal<10)C.sinFichas();return}ap=n;Sonido.ficha(Math.min(16,ap/100+2));C.vibrar(12);pila(1);ui()};

/* ---------- Jugada ---------- */
const MAZO=()=>[M.mazo[0],M.mazo[1]-6,1.35,.35],donde=(h,k,n,hs)=>{const u=hs<2,s=u?n>4?2.05:2.4:1.75,p=u?Math.min(66,230/n):Math.min(44,120/n);return[(u?195:[100,290][h])+(k-(n-1)/2)*p,(u?584:592)+Math.abs(k-(n-1)/2)*3,s,(k-(n-1)/2)*.05]},dondeL=(k,n)=>[205+(k-(n-1)/2)*Math.min(76,200/n),478,1.5,(k-(n-1)/2)*.02];
const coloca=(seg=.25)=>Promise.all([...yo.flatMap((m,h)=>m.map((c,k)=>c.ve(...donde(h,k,m.length,yo.length),seg,0,0))),...el.map((c,k)=>c.ve(...dondeL(k,el.length),seg,0,0))]);
const nueva=(c,boca)=>{const o=Cartas.crea(c,V.cartas,false);o.pon(...MAZO());if(boca)o.abre=1;return o};
const da=async(c,h,boca=true)=>{const o=nueva(c,boca),m=h<0?el:yo[h];m.push(o);Sonido.carta();C.vibrar(9);coloca(.2);const k=m.length-1;await o.ve(...(h<0?dondeL(k,m.length):donde(h,k,m.length,yo.length)),.3);if(boca)await o.gira();etiquetas()};
const barre=async()=>{const v=[...yo.flat(),...el];yo=[[]];el=[];etiquetas();if(!v.length)return;Sonido.carta();await Promise.all(v.map((c,i)=>c.ve(-120,300,1.2,-1.2,.26,i*.03)));v.forEach(c=>c.fuera())};
async function repartir(){if(busy||jugando||!ap)return;if(ap>S.bal){Sonido.no();ap=0;pila();ui();return S.bal<10?C.sinFichas():0}
 busy=true;F.cartel('');const b=V.b={mazo:Cartas.mazo(6).slice(0,40),yo:[{c:[],ap,fin:0}],el:[],i:0};b.yo[0].c.push(roba(b));b.el.push(roba(b));b.yo[0].c.push(roba(b));b.el.push(roba(b));
 S.bal-=ap;S.bjAp=ap;S.bj=b;C.guarda();C.fichas(S.bal);$('bGlobo').classList.remove('v');jugando=true;ui();Sonido.ficha(6);await barre();const y=b.yo[0].c;await da(y[0],0);await da(b.el[0],-1);await da(y[1],0);await da(b.el[1],-1,false);
 if(bj(y)||bj(b.el))return acaba();busy=false;di(total(y).t>15?'alto':'pide');ui()}
async function juega(q){const b=V.b;if(busy||!jugando||!b)return;const m=b.yo[b.i];
 if(q==='plantarse'){Sonido.golpe();m.fin=1}
 else if(q==='pedir'||q==='doblar'){if(q==='doblar'){if(m.c.length!==2||S.bal<m.ap)return;S.bal-=m.ap;m.ap*=2;m.fin=1;C.fichas(S.bal);Sonido.cascada(5);pila(1)}const c=roba(b);m.c.push(c);if(total(m.c).t>=21)m.fin=1;C.guarda();busy=true;ui();await da(c,b.i);const t=total(m.c).t;if(t>21){Sonido.nada();C.vibrar([60,40,60]);yo[b.i].forEach(o=>o.q.tint=0x9a8ab0)}else if(t===21)Sonido.prenda()}
 else{if($('bSe').disabled)return;const c=m.c.pop();S.bal-=m.ap;C.fichas(S.bal);const as=m.c[0]%13===0;b.yo.push({c:[c],ap:m.ap,fin:0});m.c.push(roba(b));b.yo[1].c.push(roba(b));for(const x of b.yo)if(as||total(x.c).t===21)x.fin=1;C.guarda();busy=true;ui();Sonido.cascada(5);pila(1);yo.push([yo[0].pop()]);await coloca(.3);await da(m.c[1],0);await da(b.yo[1].c[1],1)}
 while(b.i<b.yo.length&&b.yo[b.i].fin)b.i++;C.guarda();if(b.i>=b.yo.length)return acaba();yo.forEach((x,h)=>x.forEach(o=>{if(o.q.tint!==0x9a8ab0)o.q.tint=yo.length>1&&h!==b.i?0xb8b0d0:0xffffff}));busy=false;if(total(b.yo[b.i].c).t>15&&Math.random()<.6)di('alto');ui()}
async function acaba(){const b=V.b;busy=true;ui();
 // Levi roba y se cobra ya; lo que sigue es solo enseñarlo
 const ex=sirveLevi(b),sep=b.yo.length>1,ap0=b.yo.reduce((a,m)=>a+m.ap,0),win=b.yo.reduce((a,m)=>a+paga(m,b.el,sep),0),antes=S.bal;S.bal+=win;S.wag+=ap0;S.won+=win;S.best=Math.max(S.best,win);S.chapas++;S.bj=null;C.anota('blackjack',ap0,win);C.guarda();
 yo.flat().forEach(o=>{if(o.q.tint!==0x9a8ab0)o.q.tint=0xffffff});const vivo=b.yo.some(m=>total(m.c).t<=21);await F.espera(vivo?260:120);await el[1].gira();etiquetas();for(const c of ex){await F.espera(380);await da(c,-1)}await F.espera(320);
 const e=total(b.el).t,cy=oy+290*esc;if(e>21){Sonido.nada();ojos='cerrados';ojosT=1.4}
 if(win>ap0){const nat=!sep&&bj(b.yo[0].c);ojos='';di(nat?'bj':e>21?'meP':'gana');salto=0;await F.premio(win,nat?3:win/ap0,{antes,t:nat?'¡BLACKJACK!':'¡Ganas!',cy,x:W/2,y:oy+620*esc})}
 else if(win===ap0){di('igual');Sonido.ficha(3);F.cartel('Empate','Recuperas tu apuesta',0,cy);C.fichas(S.bal)}
 else{ojos='feliz';ojosT=2;di(vivo?bj(b.el)?'mio':'pierde':'pasa');if(win){F.cartel('Casi',`Vuelven ${N(win)} fichas`,0,cy);C.fichas(S.bal)}else F.cartel(vivo?`Levi gana con ${e}`:'Te has pasado','',0,cy);Sonido.nada()}
 C.chapas(1);await F.espera(500);V.b=null;jugando=false;busy=false;if(ap>S.bal)ap=0;pila();ui();if(irse){const f=irse;irse=null;f()}}
const reglas=()=>C.ventana(`<h2 id="dt">Blackjack</h2><p>Acércate a 21 más que Levi, sin pasarte. Las figuras valen 10 y el as, 1 u 11.</p><p>Levi roba hasta llegar a 17 y ahí se planta. Se juega con seis barajas recién mezcladas en cada mano.</p><dl class="datos"><dt>Ganas</dt><dd>1 a 1</dd><dt>Blackjack de mano</dt><dd>3 a 2</dd><dt>Empate</dt><dd>Recuperas</dd></dl><p style="margin-top:14px"><b>Doblar:</b> doblas la apuesta y recibes una sola carta más.</p><p><b>Separar:</b> con dos cartas del mismo valor juegas dos manos. Los ases reciben una carta cada uno.</p><p>Jugando bien, la banca se queda cerca del 0,5 % a la larga. Cada mano da una chapa.</p><button class="px oro mid" data-x>Vale</button>`);
/* ---------- Fotogramas ---------- */
const paso=dt=>{t+=dt;ojosT-=dt;if(ojosT<0)ojos='';ciego-=dt;if(ciego<-.13)ciego=azar(2,5);salto+=dt;const q=suave.matches,i=ojos==='feliz'?7:ojos==='cerrados'||ciego<0?6:q?0:[4,0,5,0][Math.floor(t*1.6)%4];if(V.tex)V.gato.texture=V.tex[i];const r=q?0:Math.sin(t*2)*.008,j=q||salto>.45?0:Math.sin(salto/.45*Math.PI)*16;V.gato.scale.set(4.9*(1-r),4.9*(1+r));V.gato.y=452-j;V.halo.alpha=.12+.02*Math.sin(t*1.3);if(!q)for(const p of V.polvo){p.y-=dt*5;p.x+=Math.sin(t+p.f)*dt*4;p.alpha=.3+.4*Math.sin(t*1.5+p.f);if(p.y<90)p.y=430}};
const viste=()=>{const de=S.gato?.de==='levi'?'isa':'levi',l=de==='levi'?{cab:'chistera',cue:'pajarita',cue2:'chaleco'}:{cue:'pajarita',cue2:'chaleco'};if(V.de===de)return;V.de=de;const s=nitida(Gatos.hoja({de,lleva:l})).source;V.tex=Array.from({length:Gatos.COLS},(_,i)=>new PIXI.Texture({source:s,frame:new PIXI.Rectangle(i*Gatos.W,0,Gatos.W,Gatos.H)}));V.gato.texture=V.tex[0]};
return{montar,total,paga,get ocupada(){return busy},
 entrar(){viste();F.cartel('');yo.flat().concat(el).forEach(c=>c.fuera());yo=[[]];el=[];const b=S.bj;busy=false;
  if(b?.yo?.length&&b.yo[b.i]&&!(b.yo.length<2&&(bj(b.yo[0].c)||bj(b.el)))){V.b=b;ap=S.bjAp||b.yo[0].ap;jugando=true;yo=b.yo.map(m=>m.c.map(c=>{const o=Cartas.crea(c,V.cartas,true);return o}));el=b.el.map((c,i)=>Cartas.crea(c,V.cartas,!i));yo.forEach((m,h)=>m.forEach((c,k)=>c.pon(...donde(h,k,m.length,yo.length))));el.forEach((c,k)=>c.pon(...dondeL(k,el.length)));di('pide')}
  // Una mano que ya había acabado de jugarse se resuelve al volver
  else if(b?.yo?.length){V.b=b;jugando=true;busy=true;ap=S.bjAp;yo=b.yo.map(m=>m.c.map(c=>Cartas.crea(c,V.cartas,true)));el=b.el.map((c,i)=>Cartas.crea(c,V.cartas,!i));coloca(.01);setTimeout(acaba,300)}
  else{V.b=null;jugando=false;ap=lim(S.bjAp||10,0,Math.floor(S.bal/10)*10);di('hola')}pila();ui()},
 salir(f){if(busy&&jugando){irse=f;if(V.b?.yo[V.b.i]){const g=setInterval(()=>{if(!irse)return clearInterval(g);if(!busy){clearInterval(g);irse=null;f()}},60)}return}f()},para(){},
 _sirve:sirveLevi,_estado:()=>({b:V.b,busy,jugando,ap})}})();
