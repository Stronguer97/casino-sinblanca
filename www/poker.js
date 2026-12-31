/* Póker (Texas Hold'em sin límite) contra tres gatos, en la sala VIP. Cada uno juega a su manera y ninguno ve cartas ajenas.
   Se entra con una cantidad de fichas y te llevas las que tengas al levantarte. La mano a medias se guarda. */
window.Poker=(()=>{
const $=i=>document.getElementById(i),{pon,luz,nitida,suave,azar,lim}=Escenario,F=Fiesta,elige=a=>a[Math.random()*a.length|0],N=F.N;

/* ---------- Reglas, sin pantalla ---------- */
const val=c=>(c%13+12)%13,B=13; // el as vale 12
const BASE=B**5,MANO=['Carta alta','Pareja','Dobles parejas','Trío','Escalera','Color','Full','Póker','Escalera de color'];
const escalera=m=>{for(let h=12;h>=3;h--){let ok=1;for(let i=0;i<5&&ok;i++)if(!(m>>(h-i<0?12:h-i)&1))ok=0;if(ok)return h}return-1};
// Valor de la mejor mano de cinco entre las cartas dadas: cuanto más alto, mejor
const fuerza=cs=>{const n=new Array(13).fill(0),p=[0,0,0,0],mp=[0,0,0,0];let m=0;for(const c of cs){const v=val(c),q=c/13|0;n[v]++;m|=1<<v;p[q]++;mp[q]|=1<<v}
 const f=p.findIndex(x=>x>4),pack=(k,l)=>{let r=k;for(let i=0;i<5;i++)r=r*B+(l[i]||0);return r},altas=(x,k)=>{const r=[];for(let v=12;v>=0&&r.length<k;v--)if(x>>v&1)r.push(v);return r};
 if(f>=0){const e=escalera(mp[f]);if(e>=0)return pack(8,[e])}
 const g=k=>{const r=[];for(let v=12;v>=0;v--)if(n[v]===k)r.push(v);return r},q=g(4),t=g(3),d=g(2);
 if(q.length)return pack(7,[q[0],altas(m&~(1<<q[0]),1)[0]]);if(t.length&&(t.length>1||d.length))return pack(6,[t[0],Math.max(t[1]??-1,d[0]??-1)]);if(f>=0)return pack(5,altas(mp[f],5));
 const e=escalera(m);if(e>=0)return pack(4,[e]);if(t.length)return pack(3,[t[0],...altas(m&~(1<<t[0]),2)]);if(d.length>1)return pack(2,[d[0],d[1],altas(m&~(1<<d[0])&~(1<<d[1]),1)[0]]);if(d.length)return pack(1,[d[0],...altas(m&~(1<<d[0]),3)]);return pack(0,altas(m,5))};
const nombre=f=>{const k=f/BASE|0;return k===8&&Math.floor(f/B**4)%B===12?'Escalera real':MANO[k]};
// Las cinco cartas que forman la mano
const mejores=cs=>{let b=-1,r=cs;if(cs.length<=5)return cs;for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++){const s=cs.filter((_,k)=>k!==i&&k!==j),f=fuerza(s);if(f>b){b=f;r=s}}return r};
const vivos=b=>b.j.filter(p=>!p.fuera),bote=b=>b.j.reduce((a,p)=>a+p.tot,0),sig=(b,i)=>{for(let k=1;k<=4;k++){const n=(i+k)%4;if(!b.j[n].fuera&&b.j[n].st>0)return n}return-1};
const pone=(p,n)=>{n=Math.min(n,p.st);p.st-=n;p.ap+=n;p.tot+=n;return n};
const reparte=(st,boton,cg,mazo)=>{const b={mazo,com:[],cg,min:cg,max:cg,calle:0,subs:0,j:st.map(s=>({c:[],st:s,ap:0,tot:0,fuera:!s,vacio:!s,ya:0}))},hay=b.j.filter(p=>!p.vacio).length;b.boton=boton;while(b.j[b.boton].vacio)b.boton=(b.boton+1)%4;
 for(let k=0;k<2;k++)for(const p of b.j)if(!p.vacio)p.c.push(mazo.pop());const cp=hay===2?b.boton:sig(b,b.boton),gr=sig(b,cp);b.cp=cp;b.gr=gr;pone(b.j[cp],cg/2);pone(b.j[gr],cg);b.turno=sig(b,gr);if(b.turno<0)b.turno=gr;return b};
const debe=(b,i)=>Math.min(b.max-b.j[i].ap,b.j[i].st),topeSube=(b,i)=>b.j[i].ap+b.j[i].st;
// q: 'no' se retira, 'va' pasa o iguala, 'sube' hasta n
const actua=(b,q,n)=>{const i=b.turno,p=b.j[i];p.ya=1;let que;if(q==='no'){p.fuera=1;que='No voy'}else if(q==='sube'&&topeSube(b,i)>b.max){n=Math.round(Math.min(topeSube(b,i),Math.max(n,b.max+b.min)));const s=n-b.max,nada=b.max===0;if(s>=b.min){b.min=s;for(const o of b.j)if(o!==p)o.ya=0}else for(const o of b.j)if(o!==p&&o.ap<n)o.ya=0;b.max=n;pone(p,n-p.ap);b.subs++;que=p.st?nada?`Apuesto ${N(n)}`:`Subo a ${N(n)}`:'¡Todo!'}else{const d=debe(b,i);pone(p,d);que=d?p.st?'Voy':'¡Todo!':'Paso'}
 p.que=que;b.turno=-1;if(vivos(b).length<2)return que;for(let k=1;k<=4;k++){const o=b.j[(i+k)%4];if(!o.fuera&&o.st>0&&(!o.ya||o.ap<b.max)){const s=vivos(b).filter(x=>x.st>0);if(s.length===1&&o.ap>=b.max)break;b.turno=(i+k)%4;break}}return que};
// Pasa a la calle siguiente. Devuelve las cartas nuevas
const calle=b=>{for(const p of b.j){p.ap=0;p.ya=0;p.que=''}b.max=0;b.min=b.cg;b.subs=0;b.calle++;const n=b.calle===1?3:1,r=[];for(let k=0;k<n;k++)r.push(b.mazo.pop());b.com.push(...r);b.turno=vivos(b).filter(p=>p.st>0).length>1?sig(b,b.boton):-1;return r};
// Reparte el bote, con botes laterales si alguien fue con menos
const cobra=b=>{const g=b.j.map(()=>0),v=vivos(b),f=b.j.map(p=>p.fuera?-1:v.length<2?0:fuerza([...p.c,...b.com])),niv=[...new Set(b.j.map(p=>p.tot).filter(Boolean))].sort((x,y)=>x-y);let a=0;for(const n of niv){const m=b.j.reduce((s,p)=>s+Math.max(0,Math.min(p.tot,n)-a),0),en=b.j.map((p,i)=>i).filter(i=>!b.j[i].fuera&&b.j[i].tot>=n);const q=en.length?en:b.j.map((p,i)=>i).filter(i=>!b.j[i].fuera),top=Math.max(...q.map(i=>f[i])),w=q.filter(i=>f[i]===top);const c=m/w.length|0;w.forEach((i,k)=>g[i]+=c+(k<m-c*w.length?1:0));a=n}b.j.forEach((p,i)=>p.st+=g[i]);return{g,f}};
/* Cómo juega cada gato. Calcula sus opciones contra manos al azar, sin mirar las tuyas */
const GATO={nobara:{farol:.1,miedo:.02,garra:.55},levi:{farol:.34,miedo:-.04,garra:.7},lumiere:{farol:.03,miedo:.09,garra:.4}},QUIEN=['tu','nobara','levi','lumiere'];
const opciones=(b,i,n=110)=>{const mio=b.j[i].c,no=new Set([...mio,...b.com]),m=[];for(let c=0;c<52;c++)if(!no.has(c))m.push(c);const riv=vivos(b).length-1;let g=0;for(let k=0;k<n;k++){const u=riv*2+5-b.com.length;for(let a=0;a<u;a++){const z=a+Math.random()*(m.length-a)|0;[m[a],m[z]]=[m[z],m[a]]}const com=[...b.com,...m.slice(riv*2,u)],f=fuerza([...mio,...com]);let w=1;for(let q=0;q<riv;q++){const o=fuerza([m[q*2],m[q*2+1],...com]);if(o>f){w=0;break}if(o===f)w=.5}g+=w}return g/n};
const piensa=(b,i)=>{const p=GATO[QUIEN[i]],d=debe(b,i),t=bote(b),riv=vivos(b).length-1,e=opciones(b,i)-p.miedo+azar(-.04,.04),justo=1/(riv+1),sube=k=>['sube',Math.round((b.max+Math.max(b.min,t*k))/(b.cg/2))*(b.cg/2)],loco=Math.random()<p.farol*(b.subs?.25:.6)&&b.j[i].st>b.cg*4;
 if(!d){if(e>justo+.16&&Math.random()<p.garra+.2)return sube(e>.75?azar(.6,1):azar(.4,.7));return loco?sube(azar(.45,.8)):['va']}
 const pr=d/(t+d),caro=d/(d+b.j[i].st);if(b.subs<3&&e>Math.max(.5,justo+.22)&&Math.random()<p.garra)return sube(e>.8?azar(.7,1.2):azar(.5,.8));if(e>pr+.03+caro*.12||(d<=b.cg&&b.calle===0&&e>justo*.72))return['va'];return loco&&caro<.3&&b.subs<2?sube(azar(.6,.9)):['no']};

/* ---------- Mesa ---------- */
const ENT=[200,1000,5000,25000],X=[195,74,195,316],DI={gana:['Gracias. Lo guardaré junto a las otras.','Se veía venir. Yo, al menos.','Ha sido un placer desplumaros.'],levi:['Yo nunca voy de farol. Casi nunca.','Mírame a los ojos. No, a esos no.','¿Seguro que quieres ver esto?'],lumiere:['Uy, no sé, no sé…','Yo solo juego cuando tengo algo.','¡Qué nervios! Digo… nada.'],nobara:['Con un ojo me basta para verte la mano.','He hecho cuentas. No te van a gustar.','Mmm. Interesante.'],bien:['Buah. Bien jugado.','Eso ha dolido.','Te lo dejo pasar por esta vez.']};
let C,S,M,V={},t=0,W=390,A=844,esc=1,ox=0,oy=0,b=null,man=[[],[],[],[]],com=[],vez=0,fase='mesa',sube=0,espera_=null,fin=null,gT=0;
const yoSoy=k=>S.gato?.de===k,cual=i=>yoSoy(QUIEN[i])?'isa':QUIEN[i],nom=i=>i?Gatos.RAZA[cual(i)].n:'Tú';
const di=(i,x)=>{const e=$('kGlobo');e.textContent=x;const[a,y]=en(X[i],238);const w=e.offsetWidth;const l=lim(a-w/2,12,W-w-12);e.style.left=l+'px';e.style.top=Math.max(C.margen().a+66,y-e.offsetHeight-12)+'px';e.style.setProperty('--dx',lim(a-l-w/2,16-w/2,w/2-16)+'px');e.classList.remove('v');void e.offsetWidth;e.classList.add('v');clearTimeout(gT);gT=setTimeout(()=>e.classList.remove('v'),2600)};
async function montar(c){C=c;S=c.S;M=await(await fetch('img/poker/medidas.json')).json();const T=await Escenario.cargar('img/poker/',['fondo','mesa','fieltro']);V.luz=T.fieltro.source.resource;
 const nodo=V.nodo=new PIXI.Container(),m=V.m=new PIXI.Container();nodo.addChild(m);m.addChild(new PIXI.Graphics().rect(-900,-900,2200,1500).fill(0x0a1c20).rect(-900,600,2200,1200).fill(0x05030a));pon(T.fondo,-M.mx,-M.my,520,1000,m);
 V.cono=new PIXI.Graphics().poly([130,82,260,82,420,470,-30,470]).fill({color:0xffd890,alpha:.08});V.cono.blendMode='add';m.addChild(V.cono);V.g=[null];
 for(const i of[2,1,3]){const s=new PIXI.Graphics().ellipse(0,0,56,11).fill({color:0x05030a,alpha:.5});s.position.set(X[i],436);const q=new PIXI.Sprite();q.anchor.set(.5,51/54);q.position.set(X[i],i===2?442:448);m.addChild(s,q);V.g[i]={q,s,salto:9,ojos:'',oT:0,ciego:azar(1,4),f:azar(0,6)}}
 pon(T.mesa,-M.mx,-M.my,520,1000,m);V.fel=pon(T.fieltro,-M.mx,-M.my,520,1000,m);V.can={};estilo('tap');$('kEs').onclick=()=>{Sonido.toque();Tienda.abre('tap')};V.halo=pon(luz('255,216,144'),195,300,480,480,m,{c:1,add:1,a:.13});V.pila=new PIXI.Container();V.boton=new PIXI.Sprite(nitida(Gatos.sobre(Gatos.lienzo(17,17),()=>layer(()=>{E(8,8,7,7,'#fff');E(8,8,5.5,5.5,'#ffe9a8');E(8,9,2.5,2,'#8a4a10');for(const x of[4,7,10])E(x+.5,6-(x===7?1:0),1.2,1.3,'#8a4a10')},'#0b0722',17,17))));V.boton.anchor.set(.5);V.boton.scale.set(1.5);V.cartas=new PIXI.Container();m.addChild(V.pila,V.boton,V.cartas);
 V.toca=[1,2,3].map(i=>{const z=new PIXI.Container();z.eventMode='static';z.hitArea=new PIXI.Rectangle(X[i]-55,290,110,130);z.on('pointertap',()=>{const g=V.g[i];g.salto=0;g.ojos='feliz';g.oT=1;Sonido.miau(i!==2);C.vibrar(18);di(i,elige(DI[QUIEN[i]]))});m.addChild(z);return z});
 for(const[i,q]of[['kNo','no'],['kVa','va'],['kSu','sube']])$(i).onclick=()=>espera_?.(q);
 $('kBar').oninput=()=>{sube=+$('kBar').value*paso_();const mx=topeSube(b,0);if($('kBar').value===$('kBar').max)sube=mx;Sonido.ficha(16*sube/mx);txtSube()};
 for(const[i,k]of[['kMe',.5],['kBo',1],['kTo',9]])$(i).onclick=()=>{if(!b)return;Sonido.toque();const d=debe(b,0),q=k>2?topeSube(b,0):b.max+(bote(b)+d)*k;fijaSube(q)};
 $('kOtra').onclick=()=>{Sonido.toque();mano()};$('kSal').onclick=()=>{Sonido.toque();levanta();elegir()};$('kRe').onclick=()=>{Sonido.toque();reglas()};
 Escenario.alta('poker',{nodo,paso,encuadre})}
const estilo=q=>{if(q==='tap')Escenario.fieltro(V.fel,V.luz,M.tap);if(q==='fic'){V.can={};pila()}};
const encuadre=(w,h)=>{W=w;A=h;const st=C.margen(),ar=st.a+66,ab=st.b+($('kMan').offsetHeight||200)+12,hu=h-ar-ab;esc=Math.min(w/390,hu/490,1.9);ox=(w-390*esc)/2;oy=ar-186*esc+Math.max(0,hu-490*esc)*.5;V.m.scale.set(esc);V.m.position.set(ox,oy);rot()};
const en=(x,y)=>[ox+x*esc,oy+y*esc];
// Rótulos: quién es, qué hace y cuánto le queda
const rot=()=>{for(let i=1;i<4;i++){const e=$('kJ'+i),p=b?.j[i],s=p?p.st:S.pk?.st?.[i],f=S.pk&&!s&&!(p&&!p.vacio);e.hidden=false;e.classList.toggle('fuera',!!(p?.fuera||f));e.classList.toggle('on',b?.turno===i);e.innerHTML=`<b>${nom(i)}</b><span>${S.pk?f?'Sin fichas':N(s):'&nbsp;'}</span>`;const[x,y]=en(X[i],272);e.style.left=x+'px';e.style.top=y+'px';const q=$('kQ'+i);q.textContent=p?.que&&!p.vacio?p.que:'';q.hidden=!q.textContent;const[u,v]=en(X[i],419);q.style.left=u+'px';q.style.top=v+'px'}
 const po=$('kBote'),n=b?bote(b):0;po.hidden=!n;po.innerHTML=`<small>Bote</small>${N(n)}`;{const[x,y]=en(52,632);po.style.left=x+'px';po.style.top=y+'px'}
 const yo=$('kYo');yo.hidden=!S.pk;if(S.pk){const p=b?.j[0];yo.innerHTML=`<small>Tienes</small>${N(p?p.st:S.pk.st[0])}`;const[x,y]=en(338,632);yo.style.left=x+'px';yo.style.top=y+'px'}
 const t0=b?.j[0],mo=$('kMano');mo.textContent=t0&&!t0.fuera&&man[0].length>1&&man[0][0].boca?nombre(fuerza([...t0.c,...b.com.slice(0,com.length)])):'';mo.hidden=!mo.textContent;const[mx,my]=en(195,568);mo.style.left=mx+'px';mo.style.top=my+'px'};
const FI=[[1000,'#e8a020'],[500,'#a24bff'],[100,'#1a1230'],[50,'#2f6fe0'],[10,'#e8305a'],[1,'#2fb87a']];
const pila=()=>{V.pila.removeChildren().forEach(x=>x.destroy());let r=b?bote(b):0,k=0;for(const[v,c]of FI)while(r>=v&&k<15){r-=v;const s=new PIXI.Sprite(V.can[c]??=nitida(Dibujos.canto(c)));s.anchor.set(.5);s.scale.set(1.15);s.position.set(34+(k/5|0)*34,604-(k%5)*6);V.pila.addChild(s);k++}
 const i=b?b.boton:S.pk?.boton??0;V.boton.visible=!!S.pk;V.boton.position.set(...[[262,574],[112,470],[232,464],[280,470]][i])};
const ver=()=>{rot();pila()};
const DON=(i,k)=>i?[X[i]-17+k*34,454,.72,(k-.5)*.12]:[158+k*74,634,1.55,(k-.5)*.07],DC=k=>[51+k*72,522,1.45,0];
const limpia=()=>{for(const c of[...man.flat(),...com])c.fuera();man=[[],[],[],[]];com=[]};
const barre=async()=>{const v=[...man.flat(),...com];man=[[],[],[],[]];com=[];if(!v.length)return;Sonido.carta();await Promise.all(v.map((c,i)=>c.ve(-120,300,1,-1.2,.24,i*.015)));v.forEach(c=>c.fuera())};
const modo=f=>{fase=f;$('kMan').dataset.f=f;const e=$('kMan').offsetHeight;if(e!==modo.h){modo.h=e;encuadre(W,A)}};
const paso_=()=>b.cg/2,txtSube=()=>{const mx=topeSube(b,0);$('kSu').textContent=sube>=mx?`Todo: ${N(mx)}`:b.max?`Subir a ${N(sube)}`:`Apostar ${N(sube)}`};
const fijaSube=v=>{const mn=b.max+b.min,mx=topeSube(b,0),q=paso_();sube=Math.max(Math.min(mn,mx),Math.min(mx,Math.round(v/q)*q));$('kBar').min=Math.ceil(Math.min(mn,mx)/q);$('kBar').max=Math.ceil(mx/q);$('kBar').value=Math.ceil(sube/q);txtSube()};
const pregunta=()=>new Promise(r=>{const d=debe(b,0),mx=topeSube(b,0),puede=mx>b.max&&vivos(b).some(p=>p!==b.j[0]&&p.st>0);$('kVa').textContent=d?`Igualar ${N(d)}`:'Pasar';$('kNo').disabled=!d;for(const i of['kSu','kBar','kMe','kBo','kTo'])$(i).disabled=!puede;if(puede)fijaSube(b.max+b.min);else $('kSu').textContent='Subir';modo('juego');Sonido.marimba(784);C.vibrar(14);espera_=q=>{espera_=null;r(q)}});
const guarda=()=>{S.pk.b=b;C.guarda()};
const apuesta=async i=>{const p=b.j[i];ver();if(!p.que)return;if(p.que==='No voy'){Sonido.carta();await Promise.all(man[i].map(c=>i?c.ve(195,470,.5,1,.2):c.ve(195,760,1.2,.5,.25)));man[i].forEach(c=>c.fuera());man[i]=[]}else if(p.que==='Paso')Sonido.golpe();else if(p.que==='¡Todo!'){Sonido.cascada(12);C.vibrar([30,40,60]);V.g[i]&&(V.g[i].salto=0)}else Sonido.cascada(p.que==='Voy'?3:6)};
async function mano(){const k=S.pk;if(!k||k.b)return;const id=++vez;modo('espera');F.cartel('');await barre();if(id!==vez)return;k.boton=((k.boton??3)+1)%4;b=reparte(k.st,k.boton,k.ent/50,Cartas.mazo());k.boton=b.boton;k.manos=(k.manos||0)+1;guarda();ver();Sonido.ficha(5);
 for(let r=0;r<2;r++)for(let i=0;i<4;i++){if(!b.j[i].c.length)continue;const c=Cartas.crea(b.j[i].c[r],V.cartas,false);c.pon(195,330,.5);man[i].push(c);Sonido.carta();c.ve(...DON(i,r),.24);await F.espera(75);if(id!==vez)return}
 await F.espera(200);for(const c of man[0])await c.gira();if(id!==vez)return;rot();bucle(id)}
async function bucle(id){while(id===vez){if(vivos(b).length<2)return acaba(id);
  if(b.turno<0){if(b.calle===3)return acaba(id);await F.espera(b.j[0].fuera?220:420);if(id!==vez)return;
   // Si ya no queda nada que apostar, se enseñan las cartas y se sufre un poco
   const todo=vivos(b).filter(p=>p.st>0).length<2;if(todo&&!b.j[0].fuera)for(let i=1;i<4;i++)if(!b.j[i].fuera)for(const c of man[i])await c.gira();
   const n=calle(b);guarda();ver();for(const c of n){const o=Cartas.crea(c,V.cartas,false);com.push(o);o.pon(195,330,.5);Sonido.carta();if(todo&&b.calle>1&&!b.j[0].fuera){Sonido.latido();await F.espera(650)}await o.ve(...DC(com.length-1),.24);await o.gira();if(id!==vez)return}rot();await F.espera(180);continue}
  const i=b.turno;rot();if(i===0){const q=await pregunta();if(id!==vez)return;modo('espera');Sonido.toque();actua(b,q,sube);guarda();await apuesta(0)}
  else{modo('espera');await F.espera(b.j[0].fuera?200:azar(480,1000));if(id!==vez)return;const[q,n]=piensa(b,i);actua(b,q,n);guarda();if(q==='sube'&&!b.j[0].fuera&&Math.random()<.45)di(i,elige(DI[QUIEN[i]]));await apuesta(i)}}}
async function acaba(id){const k=S.pk,v=vivos(b),yo=b.j[0],puse=yo.tot,antes=yo.st,vist=v.length>1,{g,f}=cobra(b);b.turno=-1;
 // Se guarda antes de enseñarlo
 k.st=b.j.map(p=>p.st);k.b=null;S.wag+=puse;S.won+=g[0];S.best=Math.max(S.best,g[0]);S.chapas++;C.anota('poker',puse,g[0]);const solo=k.st.slice(1).every(s=>!s);for(let i=1;i<4;i++){const p=b.j[i];if(g[0]>puse&&!p.vacio&&p.tot>b.cg)Rivales.mesa(QUIEN[i],1);else if(g[i]>p.tot&&puse>b.cg&&g[0]<puse)Rivales.mesa(QUIEN[i],-1)}if(solo){S.pkw=(S.pkw||0)+1;S.chapas+=60}C.guarda();
 if(vist)for(let i=1;i<4;i++)if(!b.j[i].fuera){for(const c of man[i])await c.gira();await F.espera(160);if(id!==vez)return}
 const w=g.map((x,i)=>x>0?i:-1).filter(i=>i>=0),top=w.reduce((a,i)=>f[i]>f[a]?i:a,w[0]);if(vist){const m=new Set(mejores([...b.j[top].c,...b.com]));for(const c of[...com,...man.flat()])c.q.tint=m.has(c.c)?0xffffff:0x7a7090;for(const c of[...com,...man[top]])if(m.has(c.c))c.ve(c.n.x,c.n.y-7,c.n.scale.y*1.05,c.n.rotation,.2,0,0);b.j.forEach((p,i)=>p.que=!p.fuera&&i?nombre(f[i]):'')}else b.j.forEach(p=>p.que='');rot();$('kYo').innerHTML=`<small>Tienes</small>${N(antes)}`;
 const cy=oy+330*esc,mia=g[0]>puse;if(mia){const neto=g[0]-puse,x=neto/Math.max(b.cg*5,1);for(let i=1;i<4;i++)if(!b.j[i].vacio){V.g[i].ojos='cerrados';V.g[i].oT=1.8}const h=vist?f[0]/BASE|0:0;Sonido.cascada(8);const e=$('kYo');await F.premio(g[0],h>=6?26:Math.max(1,x*2.4),{antes:S.bal,t:solo?'¡MESA LIMPIA!':vist?`¡${nombre(f[0])}!`:'¡Todo tuyo!',cy,x:W/2,y:oy+560*esc,cuenta:q=>e.innerHTML=`<small>Tienes</small>${N(antes+q)}`});if(id!==vez)return;if(!solo&&w.length===1)di(elige([1,2,3].filter(i=>!b.j[i].vacio)),elige(DI.bien))}
 else{const i=top,z=V.g[i];if(z){z.salto=0;z.ojos='feliz';z.oT=2.2}F.cartel(w.length>1&&w.includes(0)?'Bote repartido':`Gana ${nom(i)}`,vist?nombre(f[i]):'Nadie más va',0,oy+600*esc);if(puse>b.cg&&!w.includes(0))Sonido.nada();else Sonido.ficha(4);if(Math.random()<.4&&i)di(i,elige(DI.gana));await F.espera(500)}
 if(id!==vez)return;C.chapas(solo?61:1);const roto=k.st[0]<1;b=null;ver();await F.espera(vist?700:300);if(id!==vez)return;
 if(roto||solo){const n=k.st[0];levanta();C.ventana(roto?`<h2 id="dt">Te han desplumado</h2>${C.habla(cual(top||2),'Ha sido un honor. Vuelve cuando quieras. Con fichas.')}<button class="px oro mid" data-x>Volveré</button>`:`<h2 id="dt">¡Mesa limpia!</h2>${C.habla(cual(2),'No queda ni una ficha a este lado. Enhorabuena. Lo digo entre dientes.')}<p style="text-align:center"><b>Te llevas ${N(n)} fichas y 60 chapas</b></p><button class="px oro mid" data-x>¡Bien!</button>`);C.retratos();if(solo)F.monedas(90);await barre();elegir()}
 else modo('fin')}
const levanta=()=>{const k=S.pk;if(!k)return;const n=k.st[0];S.pk=null;b=null;vez++;espera_=null;S.bal+=n;C.guarda();C.fichas(S.bal);if(n)Sonido.cascada(10);limpia();ver()};
const elegir=()=>{F.cartel('');ver();$('kEnt').innerHTML=ENT.filter(n=>n<=Carne.tope('poker')).slice(-3).map((n,i)=>`<button class="px ${i===1?'oro':''}" data-en="${n}"${S.bal<n?' disabled':''}>${N(n)}<small>Ciegas ${N(n/100)} y ${N(n/50)}</small></button>`).join('');$('kEnt').querySelectorAll('button').forEach(x=>x.onclick=()=>{const n=+x.dataset.en;if(S.bal<n)return;S.bal-=n;S.pk={ent:n,st:[n,n,n,n],boton:Math.random()*4|0,b:null};C.guarda();C.fichas(S.bal);Sonido.cascada(12);C.vibrar([15,30,15,30,40]);mano()});modo('mesa');$('kPobre').textContent=S.bal<ENT[0]?`Para sentarte hacen falta ${N(ENT[0])} fichas`:'¿Con cuántas fichas te sientas?'};
const reglas=()=>C.ventana(`<h2 id="dt">Póker</h2><p>Tienes dos cartas tapadas y en la mesa salen hasta cinco para todos. Gana la mejor mano de cinco, o quien se quede sin rivales.</p><p>En cada turno puedes pasar, igualar, subir o retirarte. Dos jugadores ponen las ciegas antes de repartir, y el puesto rota.</p><h3>De mejor a peor</h3><ol class="manos">${[['Escalera de color','Cinco seguidas del mismo palo'],['Póker','Cuatro iguales'],['Full','Trío y pareja'],['Color','Cinco del mismo palo'],['Escalera','Cinco seguidas'],['Trío','Tres iguales'],['Dobles parejas','Dos y dos'],['Pareja','Dos iguales'],['Carta alta','Lo que haya']].map(([a,x])=>`<li><b>${a}</b><span>${x}</span></li>`).join('')}</ol><p style="margin-top:14px">La baraja se mezcla entera en cada mano. Cada gato juega a su manera. Obsérvalos: uno va mucho de farol y otro casi nunca. Ninguno ve tus cartas y la casa no se queda nada.</p><p>Al levantarte te llevas tus fichas. Si dejas a los tres sin nada, la mesa es tuya. Cada mano da una chapa.</p><button class="px oro mid" data-x>Vale</button>`);
/* ---------- Fotogramas ---------- */
const paso=dt=>{t+=dt;const q=suave.matches;for(let i=1;i<4;i++){const g=V.g[i];g.oT-=dt;if(g.oT<0)g.ojos='';g.ciego-=dt;if(g.ciego<-.13)g.ciego=azar(2,5);g.salto+=dt;const piensa=b?.turno===i,k=g.ojos==='feliz'?7:g.ojos==='cerrados'||g.ciego<0?6:q?0:[4,0,5,0][Math.floor(t*(piensa?4:1.6)+g.f)%4];if(g.tex)g.q.texture=g.tex[k];const r=q?0:Math.sin(t*2+g.f)*.008,j=q||g.salto>.45?0:Math.sin(g.salto/.45*Math.PI)*14;const z=i===2?2.75:2.6;g.q.scale.set(z*(1-r),z*(1+r));g.q.y=(i===2?442:448)-j;const f=S.pk&&(b?b.j[i].vacio:!S.pk.st[i]);g.q.tint=f?0x4a4468:b?.j[i].fuera?0x9a90b8:0xffffff}V.halo.alpha=.12+.02*Math.sin(t*1.3);if(b?.turno===0)V.pila.alpha=1};
const viste=()=>{const L={nobara:{cab:'flor',cue:'perlas'},levi:{cab:'chistera',cue:'pajarita'},lumiere:{cue2:'capa',cara:'monoculo'},isa:{cue:'pajarita',cab:'gangster'}};for(let i=1;i<4;i++){const de=cual(i),g=V.g[i];if(g.de===de)continue;g.de=de;const s=nitida(Gatos.hoja({de,lleva:L[de]})).source;g.tex=Array.from({length:Gatos.COLS},(_,k)=>new PIXI.Texture({source:s,frame:new PIXI.Rectangle(k*Gatos.W,0,Gatos.W,Gatos.H)}));g.q.texture=g.tex[0]}};
const carga=c=>{const k=c.S.pk;if(k&&!(Array.isArray(k.st)&&k.st.length===4&&k.st.every(Number.isFinite)&&k.ent))c.S.pk=null;
 // Si la app se cerró entre manos, las fichas de la mesa vuelven al bolsillo
 else if(k&&!k.b){c.S.bal+=k.st[0];c.S.pk=null}c.S.pkw??=0};
return{montar,estilo,carga,get ocupada(){return false},
 entrar(){viste();vez++;espera_=null;limpia();F.cartel('');const k=S.pk;b=k?.b||null;
  if(b){// Se sigue la mano donde se dejó
   man=b.j.map((p,i)=>p.fuera?[]:p.c.map((c,n)=>{const o=Cartas.crea(c,V.cartas,!i);o.pon(...DON(i,n));return o}));com=b.com.map((c,n)=>{const o=Cartas.crea(c,V.cartas,true);o.pon(...DC(n));return o});modo('espera');ver();const id=vez;setTimeout(()=>id===vez&&bucle(id),500)}
  else if(k){ver();modo('fin')}else{elegir();di(2,'Siéntate. Aquí no miramos el reloj.')}},
 // Entre manos te llevas tus fichas; a media mano la mesa te espera
 salir(f){vez++;espera_=null;$('kGlobo').classList.remove('v');if(S.pk&&!S.pk.b)levanta();f()},para(){},
 _:{fuerza,nombre,mejores,reparte,actua,calle,cobra,vivos,bote,piensa,opciones,debe,topeSube},_estado:()=>({b,fase,vez})}})();
