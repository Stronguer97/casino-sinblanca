/* Partida guardada, marcadores, ventanas y paso entre la entrada, la sala y los juegos. */
window.Casino=(()=>{
const $=i=>document.getElementById(i),root=document.documentElement,D=$('dlg');
const N=n=>Math.round(n).toLocaleString('es-ES',{useGrouping:'always'}),hoy=()=>new Date().toLocaleDateString('sv');
// La moneda de la vida real del juego
const MONEDA={uno:'bigote',n:'bigotes'},BI=n=>`${N(n)} ${Math.abs(n)===1?MONEDA.uno:MONEDA.n}`;
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),pausa=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Partida ----------
   bal son las fichas (10 por bigote); chapas, lo que se gana jugando; dep, los bigotes cambiados en recepción. */
let recarga=false;const KEY='sinblanca1',nueva=()=>({bal:200,bet:10,snd:true,wag:0,won:0,dep:0,spins:0,best:0,pos:[4,20,2],chapas:0,tiene:[],gato:null,vol:{mus:.5,fx:.8,vib:true},card:{name:'Don Sin Blanca',banco:'Banco Miau',col:'#0d4b54',col2:'#1a6b42',pat:'huellas',tinta:'#ffffff',pic:'levi',chip:'#ffd23f'},sec:{caricias:0,sotano:false,rota:'',suenos:[]},ratones:0,est:{juegos:{},racha:0,mejor:0,seca:0,peor:0,top:[],dia:'',dias:0,seguidos:0}});
const S=nueva(),guarda=()=>{if(recarga)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const carga=d=>{let g={};try{g=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}if(d&&d.bal!==undefined)g=d;
 // Partidas de antes de la sala: las tiradas ya hechas también dan chapas y la tarjeta conserva nombre, color y dibujo
 if(g.chapas===undefined&&g.spins)g.chapas=Math.min(g.spins,500);
 const v=g.card?.pic?.match?.(/^(gatos|bar)(\d)$/);if(v){g.card.pic=v[1]==='gatos'?['levi','nobara','lumiere','isa','nami'][v[2]]||'levi':{0:'siete',3:'corazon',7:'cerezas'}[v[2]]||'siete';g.card.pat='liso'}
 const n=nueva();Object.assign(S,n,g,{vol:{...n.vol,...g.vol},card:{...n.card,...g.card}});delete S.t;for(const k of['sec','est'])S[k]={...n[k],...g[k]};
 for(const k in n)if(typeof n[k]==='number'&&!Number.isFinite(S[k]))S[k]=n[k];
 // Las tiradas de antes del resumen también cuentan
 if(!g.est&&S.spins)S.est.juegos.miau={n:S.spins,ap:S.wag,ga:S.won};
 // Número inventado: ninguna tarjeta real empieza por 0
 if(!/^0\d{15}$/.test(S.card.num||''))S.card.num='0'+Array.from({length:15},()=>Math.random()*10|0).join('');
 if(S.est.dia!==hoy()){const ayer=new Date(Date.now()-864e5).toLocaleDateString('sv');S.est.seguidos=S.est.dia===ayer?S.est.seguidos+1:1;S.est.dias++;S.est.dia=hoy()}if(!Miau.BETS.includes(S.bet))S.bet=10;if(!Array.isArray(S.tiene))S.tiene=[]};

// Cada jugada de cualquier juego pasa por aquí
const JUEGO={miau:'Miau'};
const anota=(j,ap,ga)=>{const e=S.est,q=e.juegos[j]??={n:0,ap:0,ga:0};q.n++;q.ap+=ap;q.ga+=ga;if(ga>ap){e.racha++;e.seca=0;e.mejor=Math.max(e.mejor,e.racha)}else{e.racha=0;e.seca++;e.peor=Math.max(e.peor,e.seca)}
 if(ga>ap){e.top.push({j,w:ga,x:+(ga/ap).toFixed(1),f:hoy()});e.top.sort((a,b)=>b.w-a.w);e.top.length=Math.min(3,e.top.length)}};

/* ---------- Marcadores ---------- */
const pinta=(c,o)=>{c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);return c};
const bum=e=>{e.classList.remove('bum');void e.offsetWidth;e.classList.add('bum')};
const fichas=v=>{$('bal').textContent=N(v);$('hFi').classList.toggle('larga',v>=1e6)};
const chapas=(mas=0)=>{$('cha').textContent=N(S.chapas);$('hCh').classList.toggle('larga',S.chapas>=1e4);if(mas){bum($('hCh'));const m=document.createElement('span');m.className='mas';m.textContent='+'+mas;m.onanimationend=()=>m.remove();$('hCh').append(m);setTimeout(()=>m.remove(),1200)}};
const vibrar=p=>{if(S.vol.vib)try{navigator.vibrate?.(p)}catch{}};
const ico=(d,z=28)=>`<svg viewBox="0 0 12 12" width="${z}" height="${z}" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
const IC={atras:'M7 1h2v10H7zM5 3h2v6H5zM3 5h2v2H3z',mapa:'M1 2h3v8H1zM5 3h2v8H5zM8 1h3v8H8zM4 2h1v1H4zM4 9h1v1H4zM7 3h1v1H7zM7 9h1v1H7z',tuerca:'M5 0h2v2H5zM5 10h2v2H5zM0 5h2v2H0zM10 5h2v2h-2zM2 2h2v2H2zM8 2h2v2H8zM2 8h2v2H2zM8 8h2v2H8zM4 2h4v2H4zM4 8h4v2H4zM2 4h2v4H2zM8 4h2v4H8z',
 si:'M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v4H7zM9 2h1v1H9zM10 3h1v6h-1zM9 9h1v1H9z',no:'M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v1H7zM8 5h1v1H8zM9 6h1v1H9zM10 7h1v1h-1zM10 4h1v1h-1zM9 5h1v1H9zM8 6h1v1H8zM7 7h1v1H7z'};
const sonido=()=>{Sonido.si=S.snd;Sonido.volumen(S.vol.fx);Musica.volumen(S.vol.mus);$('eSnd').innerHTML=ico(S.snd?IC.si:IC.no);$('eSnd').setAttribute('aria-pressed',S.snd)};

/* ---------- Ventanas ---------- */
let job=0,alCerrar=null;
const ventana=(h,cierra)=>{alCerrar=cierra||null;D.innerHTML='<button class="x" data-x aria-label="Cerrar">×</button>'+h;D.querySelectorAll('canvas[data-s]').forEach(c=>pinta(c,Dibujos.simbolo(c.dataset.s)));if(!D.open){D.showModal();Sala.congela(true)}D.scrollTop=0};
// El aviso de cierre llega un instante después: para echar a andar ya, se suelta a mano
const cierra=()=>{D.close();Sala.congela(false)};
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('[data-x]'))D.close()});
D.addEventListener('close',()=>{job++;Sala.congela(false);Sonido.cerrar();const f=alCerrar;alCerrar=null;f?.()});
const habla=(de,txt,lleva={})=>`<div class="habla"><canvas data-g='${JSON.stringify({de,lleva})}' width="${Gatos.W}" height="${Gatos.H}"></canvas><p>${txt}</p></div>`;
const retratos=()=>D.querySelectorAll('canvas[data-g]').forEach(c=>Gatos.foto(JSON.parse(c.dataset.g),'f',0,'',0,c));

/* ---------- Recepción ---------- */
const VAL=[[5,'#e8305a'],[10,'#2f6fe0'],[20,'#2fb87a'],[50,'#1a1230'],[100,'#a24bff']],TOPE=2000;let monton=[];
// Si eres Lumiere, Isa atiende la recepción
const turno=()=>S.gato?.de==='lumiere'?['isa',{cue:'perlas'}]:['lumiere',{cue:'perlas'}];
const suma=()=>monton.reduce((a,i)=>a+VAL[i][0],0);
function recepcion(txt){const[de,l]=turno();
 ventana(`<h2 id="dt">Recepción</h2>${habla(de,txt||(S.bal<5?'¿Sin blanca? Para eso estamos.':elige(['¿Cuántas fichas te pongo?','Las fichas, recién planchadas.','Hoy el cambio está perfecto.'])),l)}
 <div class="valores">${VAL.map(([v],i)=>`<button data-v="${i}" aria-label="Añadir ${BI(v)}"><canvas></canvas><b>${v}</b></button>`).join('')}</div>
 <div class="mesa" id="mesa"></div><div class="total"><span id="euros"></span><b id="son"></b></div>
 <button class="px oro mid" id="pagar">Pagar con tarjeta</button><div class="dos"><button class="px" id="quita">Vaciar</button><button class="px" id="dis">Mi tarjeta</button></div><button class="px" id="ret">Retirar ganancias</button>`,()=>monton=[]);retratos();
 const mesa=()=>{const m=$('mesa'),n=Array(VAL.length).fill(0);m.textContent='';if(!monton.length)m.innerHTML='<p>Toca las fichas<br>para apilarlas</p>';monton.forEach(i=>{const k=n[i]++,col=k/11|0,c=pinta(document.createElement('canvas'),Dibujos.canto(VAL[i][1]));c.style.left=`calc(${i*20+10}% - ${26-col*7}px)`;c.style.bottom=10+(k%11)*9-col*3+'px';if(k<n[i]-1||c!==0)c.style.animation='none';m.append(c)});const u=m.lastElementChild;if(u&&monton.length)u.style.animation='';
  $('euros').textContent=BI(suma());$('son').textContent=N(suma()*10)+' fichas';$('pagar').disabled=$('quita').disabled=!monton.length};mesa();
 D.querySelectorAll('[data-v]').forEach(b=>{const i=+b.dataset.v;pinta(b.firstChild,Dibujos.ficha(VAL[i][1]));b.onclick=()=>{if(suma()+VAL[i][0]>TOPE){Sonido.no();b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');return}monton.push(i);monton.sort((a,b)=>a-b);const ord=monton.filter(x=>x===i).length;monton=[...monton.filter(x=>x!==i),...Array(ord).fill(i)];Sonido.ficha(ord);vibrar(12);mesa()}});
 $('quita').onclick=()=>{Sonido.cascada(Math.min(8,monton.length));monton=[];mesa()};$('pagar').onclick=()=>{Sonido.toque();pagar(suma())};$('dis').onclick=()=>{Sonido.toque();tarjeta(()=>recepcion('Qué elegante. Con esa cobro yo a gusto.'))};
 $('ret').onclick=()=>{Sonido.no();recepcion(elige(['La tarjeta ha sido arañada. Tu retirada tardará de 3 a 5 vidas hábiles.','El cajón de retiradas lo usa un gato para dormir. No se le molesta.','Retirar, dice. Qué gracia tiene.']))}}
const elige=a=>a[Math.random()*a.length|0];
function pagar(eur){ventana(`<h2 id="dt">${BI(eur)}</h2><div class="lector"><canvas id="tj"></canvas><div class="baja">Desliza la tarjeta hacia abajo</div><div class="maquina"><div id="lee" role="status">Meta la tarjeta</div></div></div><button class="px" id="solo">Pasarla por mí</button>`,()=>monton=[]);
 const c=$('tj');Dibujos.tarjeta(S.card,c);let y0=null,y=0;
 const mete=()=>{if(c.classList.contains('meto'))return;c.classList.remove('coge');c.classList.add('meto');D.querySelector('.baja')?.remove();$('solo').disabled=true;Sonido.pasada();vibrar(25);cobrar(eur)};
 c.onpointerdown=e=>{y0=e.clientY;try{c.setPointerCapture(e.pointerId)}catch{}c.classList.add('coge');Sonido.toque()};c.onpointermove=e=>{if(y0===null||c.classList.contains('meto'))return;y=Math.max(-6,e.clientY-y0);c.style.transform=`translateY(${y}px)`;if(y>95){y0=null;mete()}};
 c.onpointerup=c.onpointercancel=()=>{if(y0===null)return;y0=null;c.classList.remove('coge');c.style.transform=''};$('solo').onclick=mete}
async function cobrar(eur){const me=++job,di=t=>{const e=$('lee');if(e)e.textContent=t};
 // Se abona ya: cerrar la ventana a medias no pierde la compra
 const antes=S.bal;S.bal+=eur*10;S.dep+=eur;guarda();monton=[];fichas(S.bal);
 for(const t of[elige(['Oliendo la tarjeta…','Llamando al banco…','Contando con las patas…']),elige(['Autorizado con la patita','El banco ha dicho miau','Aceptada. No preguntes'])]){di(t);await pausa(620);if(me!==job)return}
 Sonido.datafono();vibrar([20,60,20]);await pausa(420);if(me!==job)return;Sonido.impresora();
 ventana(`<h2 id="dt">¡Tus fichas!</h2><div class="ticket"><div class="c">CASINO SINBLANCA</div><div class="c">${new Date().toLocaleString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}</div><hr><div><span>${N(eur*10)} fichas</span><b>${BI(eur)}</b></div><hr><div><span>TOTAL</span><b>${BI(eur)}</b></div><div><span>Tarjeta</span><b>···· ${S.card.num.slice(-4)}</b></div><hr><div><span>Llevas cambiados</span><b>${BI(S.dep)}</b></div><div class="c" style="margin-top:9px">Gracias. Vuelva con más.</div></div><div class="total"><span>Tienes</span><b id="tot">${N(antes)}</b></div><button class="px oro mid" data-x>A jugar</button>`,()=>{fichas(S.bal);bum($('hFi'));Sala.festeja()});const q=job;
 await pausa(780);if(q!==job)return;Sonido.caja();Sonido.cascada(14,.15);const T0=performance.now(),e=$('tot');const f=()=>{const k=Math.min(1,(performance.now()-T0)/700);e.textContent=N(antes+(S.bal-antes)*k);if(k<1)requestAnimationFrame(f)};f()}

/* ---------- Tarjeta ---------- */
function tarjeta(vuelve){const k=S.card,X=Dibujos,muestra=(p,v)=>{if(p==='pic')return v?X.simbolo(v):null;const c=Gatos.lienzo(28,28),g=c.getContext('2d');if(p==='pat'){g.drawImage(X.tarjeta({...k,pat:v,pic:'',name:' ',banco:' '}),113,48,36,36,0,0,28,28)}else{g.fillStyle=v;g.fillRect(0,0,28,28)}return c};
 const gr=(p,t,l)=>`<h3>${t}</h3><div class="op" role="group" aria-label="${t}">${l.map(([v,n])=>`<button data-p="${p}" data-v="${v}" aria-label="${n}" aria-pressed="${k[p]===v}">${p==='pic'&&!v?'<span class="nada">Nada</span>':'<canvas></canvas>'}</button>`).join('')}</div>`;
 ventana(`<h2 id="dt">Mi tarjeta</h2><div class="pega"><canvas id="tj2"></canvas></div>
 <label class="fld">Titular<input id="cN" maxlength="18" autocomplete="off" value="${esc(k.name)}"></label><label class="fld">Banco<input id="cB" maxlength="16" autocomplete="off" value="${esc(k.banco)}"></label>
 ${gr('col','Color',X.FONDO)}${gr('pat','Dibujo de fondo',X.DIBUJO)}${gr('col2','Color del dibujo',X.FONDO)}${gr('pic','Adorno',[...Object.entries(X.SIMBOLO).map(([v,s])=>[v,s[0].split(',')[0]]),['','Sin adorno']])}${gr('tinta','Letras',X.TINTA)}${gr('chip','Chip',X.CHIP)}
 <button class="px" id="suerte">Sorpréndeme</button><button class="px oro mid" id="cok">Guardar</button>`,()=>guarda());
 const ver=()=>X.tarjeta(k,$('tj2')),bot=D.querySelectorAll('[data-p]'),fondos=()=>bot.forEach(b=>{const m=b.dataset.p==='pat'?muestra('pat',b.dataset.v):null;if(m)pinta(b.firstChild,m)}),marca=()=>bot.forEach(b=>b.setAttribute('aria-pressed',k[b.dataset.p]===b.dataset.v));
 bot.forEach(b=>{const{p,v}=b.dataset,m=muestra(p,v);if(m)pinta(b.firstChild,m);b.onclick=()=>{k[p]=v;if(p==='pat'||p==='col2')if(k.col===k.col2)k.col2=X.FONDO.find(f=>f[0]!==k.col)[0];guarda();ver();marca();if(p==='col'||p==='col2'||p==='pat')fondos();Sonido.marimba(523+80*(Math.random()*6|0));const t=$('tj2');t.style.transform='rotate(-2deg) scale(1.04)';setTimeout(()=>t.style.transform='',110)}});ver();
 $('cN').oninput=e=>{k.name=e.target.value;guarda();ver()};$('cB').oninput=e=>{k.banco=e.target.value;guarda();ver()};
 $('suerte').onclick=()=>{k.col=elige(X.FONDO)[0];do k.col2=elige(X.FONDO)[0];while(k.col2===k.col);k.pat=elige(X.DIBUJO)[0];k.pic=elige(Object.keys(X.SIMBOLO));k.tinta=elige(X.TINTA)[0];k.chip=elige(X.CHIP)[0];guarda();ver();marca();fondos();Sonido.prenda();D.scrollTo({top:0,behavior:'smooth'})};
 $('cok').onclick=()=>{guarda();Sonido.prenda();vuelve?vuelve():D.close()}}

/* ---------- Vestidor ---------- */
const DON={levi:'chistera',nobara:'flor'},TABS=[['gato','Gato'],['cab','Cabeza'],['cara','Cara'],['cue','Cuello'],['cue2','Ropa'],['ras','Rastro']];
const pone=(g,de)=>{g.de=de;const d=DON[de];if(d){if(!S.tiene.includes(d))S.tiene.push(d);g.lleva={...g.lleva,cab:g.lleva.cab||d}}};
let tab='gato',anima=0;
function vestidor(primera,fin){S.gato??={de:'isa',nombre:'',pelo:'#8a8fb0',marca:'rayas',ojos:'#6fcf57',lleva:{}};const g=S.gato;let prueba=null,vista=0,feliz=0;if(primera)tab='gato';
 ventana(`<h2 id="dt">${primera?'¿Qué gato eres?':'Vestidor'}</h2><div class="pega"><div class="podio"><canvas id="gc" width="${Gatos.W}" height="${Gatos.H}" role="img" aria-label="Tu gato"></canvas><div><b id="gn"></b><span id="gd"></span></div></div>${primera?'':`<div class="tabs">${TABS.map(([k,n])=>`<button data-tab="${k}">${n}</button>`).join('')}</div>`}<button class="px verde" id="compra" hidden></button></div><div id="caja"></div>${primera?'<button class="px oro mid" id="gok">Entrar al casino</button>':''}`,()=>{clearInterval(anima);guarda();Sala.vestir(S.gato);fin?.()});
 const lleva=()=>prueba?{...g.lleva,[Gatos.ROPA[prueba].t]:prueba}:g.lleva,dib=()=>{const c=$('gc');if(!c)return clearInterval(anima);const T=performance.now()/1000;Gatos.foto({...g,lleva:lleva()},['f','d','e','i'][vista],0,feliz>T?'feliz':T%3.4<.13?'cerrados':'',Math.sin(T*2.2)*1.5,c);const r=lleva().ras;if(r){const q=c.getContext('2d'),o=Gatos.dibujo(r,Gatos.ROPA[r].c[0]);for(let i=0;i<3;i++){const p=(T*.5+i/3)%1;q.globalAlpha=1-p;q.drawImage(o,[1,34,3][i],40-p*36|0)}q.globalAlpha=1}};
 const titulo=()=>{$('gn').textContent=Gatos.nombre(g);$('gd').textContent=prueba?Gatos.ROPA[prueba].n:Gatos.RAZA[g.de]?.d||'Único en su especie';const b=$('compra'),p=prueba&&!S.tiene.includes(prueba);b.hidden=!p;if(p){const r=Gatos.ROPA[prueba];b.innerHTML=S.chapas>=r.p?`Comprar por ${r.p} chapas`:`Te faltan ${N(r.p-S.chapas)} chapas`;b.classList.toggle('verde',S.chapas>=r.p)}};
 const caja=()=>{const c=$('caja'),mini=(b,x)=>Gatos.foto(x,'f',0,'',0,b);D.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  if(tab==='gato'){c.innerHTML=`<div class="ropa" style="margin-top:8px">${[...Object.entries(Gatos.RAZA).map(([k,r])=>[k,r.n]),['mio','A mi gusto']].map(([k,n])=>`<button data-de="${k}" aria-pressed="${g.de===k}"><canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>${n}</button>`).join('')}</div>${g.de==='mio'?[['pelo','Pelo',Gatos.PELO],['marca','Pelaje',Gatos.MARCA],['ojos','Ojos',Gatos.OJOS]].map(([p,t,l])=>`<h3>${t}</h3><div class="op">${l.map(([v,n])=>`<button data-q="${p}" data-v="${v}" aria-label="${n}" aria-pressed="${g[p]===v}"${p==='marca'?'':` style="background:${v}"`}>${p==='marca'?`<canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>`:''}</button>`).join('')}</div>`).join(''):''}<label class="fld">Nombre<input id="gN" maxlength="12" autocomplete="off" placeholder="${Gatos.RAZA[g.de]?.n||'Gato'}" value="${esc(g.nombre||'')}"></label>`;
   c.querySelectorAll('[data-de]').forEach(b=>{const de=b.dataset.de;mini(b.firstChild,{...g,de,lleva:DON[de]?{cab:DON[de]}:{}});b.onclick=()=>{const nuevo=g.de!==de;if(nuevo&&DON[g.de]&&g.lleva.cab===DON[g.de])delete g.lleva.cab;pone(g,de);feliz=performance.now()/1000+1;Sonido.miau(['lumiere','nami'].includes(de));guarda();caja();titulo();dib()}});
   c.querySelectorAll('[data-q]').forEach(b=>{if(b.dataset.q==='marca')mini(b.firstChild,{...g,marca:b.dataset.v,lleva:{}});b.onclick=()=>{g[b.dataset.q]=b.dataset.v;Sonido.marimba(659);guarda();caja();dib()}});$('gN').oninput=e=>{g.nombre=e.target.value;guarda();titulo()};return}
  const l=Object.entries(Gatos.ROPA).filter(([k,r])=>r.t===tab&&(!r.sot||S.tiene.includes(k)));c.innerHTML=`<div class="ropa" style="margin-top:8px"><button data-r="" aria-pressed="${!prueba&&!g.lleva[tab]}"><canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>Nada<span class="pr si">&nbsp;</span></button>${l.map(([k,r])=>{const t=S.tiene.includes(k),p=(prueba||g.lleva[tab])===k;return`<button data-r="${k}" aria-pressed="${p}">${tab==='ras'?'<canvas class="ch"></canvas>':`<canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>`}${r.n}${t?`<span class="pr si">${g.lleva[tab]===k?'Puesto':'Tuyo'}</span>`:`<span class="pr"><canvas data-ch></canvas>${r.p}</span>`}</button>`}).join('')}</div>`;
  c.querySelectorAll('[data-ch]').forEach(x=>pinta(x,Dibujos.chapa()));
  c.querySelectorAll('[data-r]').forEach(b=>{const k=b.dataset.r;tab==='ras'&&k?pinta(b.firstChild,Gatos.dibujo(k)):mini(b.firstChild,{...g,lleva:k&&tab!=='ras'?{[tab]:k}:{}});b.onclick=()=>{const y=D.scrollTop;if(!k){prueba=null;delete g.lleva[tab];Sonido.cerrar()}else if(S.tiene.includes(k)){prueba=null;if(g.lleva[tab]===k)delete g.lleva[tab];else{g.lleva[tab]=k;feliz=performance.now()/1000+.8}Sonido.prenda()}else{prueba=k;Sonido.marimba(784)}guarda();caja();titulo();dib();D.scrollTop=y}})};
 $('compra').onclick=()=>{const r=Gatos.ROPA[prueba];if(S.chapas<r.p){Sonido.no();const b=$('compra');b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');return}S.chapas-=r.p;S.tiene.push(prueba);g.lleva[r.t]=prueba;prueba=null;feliz=performance.now()/1000+1.6;guarda();chapas();Sonido.caja();Sonido.prenda(0,.2);vibrar([20,40,60]);caja();titulo();dib()};
 $('gc').onclick=()=>{vista=(vista+1)%4;Sonido.cerrar();dib()};D.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;prueba=null;Sonido.toque();caja();titulo();dib()});if(primera)$('gok').onclick=()=>D.close();
 caja();titulo();clearInterval(anima);dib();anima=setInterval(dib,110)}

/* ---------- Ajustes ---------- */
const ajustes=()=>{ventana(`<h2 id="dt">Ajustes</h2><label class="desl">Música<input type="range" id="vM" min="0" max="100" value="${S.vol.mus*100}"></label><label class="desl">Efectos<input type="range" id="vF" min="0" max="100" value="${S.vol.fx*100}"></label>
 <button class="px" id="vS">Sonido: ${S.snd?'sí':'no'}</button><button class="px" id="vV">Vibración: ${S.vol.vib?'sí':'no'}</button>
 <button class="px" id="aRes">Mi resumen</button><button class="px" id="aCop">Copia de seguridad</button>
 <p style="margin:16px 0 0;font-size:14px;color:#b8a8f0">Aquí no hay dinero real: fichas, chapas y bigotes solo existen en el juego.${api.version?` Versión ${esc(api.version)}.`:''}</p>
 <button class="px" id="cero">Empezar de cero</button>`,guarda);$('aRes').onclick=()=>{Sonido.toque();resumen()};$('aCop').onclick=()=>{Sonido.toque();copia()};
 $('vM').oninput=e=>{S.vol.mus=e.target.value/100;Musica.volumen(S.vol.mus)};$('vF').oninput=e=>{S.vol.fx=e.target.value/100;Sonido.volumen(S.vol.fx)};$('vF').onchange=()=>Sonido.ficha(4);
 $('vS').onclick=e=>{S.snd=!S.snd;sonido();e.target.textContent='Sonido: '+(S.snd?'sí':'no');Sonido.toque()};$('vV').onclick=e=>{S.vol.vib=!S.vol.vib;e.target.textContent='Vibración: '+(S.vol.vib?'sí':'no');vibrar(40);Sonido.toque()};
 $('cero').onclick=e=>{if(!e.target.dataset.ok){e.target.dataset.ok=1;e.target.textContent='¿Seguro? Se borra todo';e.target.classList.add('rojo');return}const v=S.visto,vol=S.vol,snd=S.snd,num=S.card.num;for(const k in S)delete S[k];Object.assign(S,nueva(),{visto:v,vol,snd});S.card.num=num;Sala.abreTrampilla(false);guarda();fichas(S.bal);chapas();D.close();vista('entrada')}};

/* ---------- Resumen ---------- */
const SUENOS=[['sardinas','sardina','Las sardinas vuelan y tú también. Aterrizar da pereza.'],['estatua','corona','La estatua te susurra: «Siete caricias seguidas. Ni una más, ni una menos».'],['alquiler','raton','Un ratón con corbata te cobra el alquiler. Dice que si lo pillas, paga él.'],['ovillo','ovillo','Tiras de un ovillo que no se acaba. Al otro lado, alguien también tira.'],['sietes','siete','Llueven sietes. Abres la boca y saben a sandía.'],['golpes','isa','Una máquina rota te guiña un rodillo: «A golpes también se quiere».'],['luna','luna','La luna es un cuenco de leche. Está demasiado alta. Siempre está demasiado alta.'],['espejo','levi','Te miras al espejo y eres Levi. Levi se mira y eres tú. Nadie dice nada.']];
const resumen=()=>{const e=S.est,js=Object.entries(e.juegos).sort((a,b)=>b[1].n-a[1].n),f=js[0],tot=js.reduce((a,[,q])=>a+q.ga-q.ap,0),n=js.reduce((a,[,q])=>a+q.n,0),fe=d=>new Date(d+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'short'}),
  sec=[['Sótano clandestino',S.sec.sotano],['Ratón pillado',S.ratones>0],['Máquina rota',!!S.sec.rota],...SUENOS.map(x=>['',S.sec.suenos.includes(x[0])])],hay=sec.filter(x=>x[1]).length;
 ventana(`<h2 id="dt">Mi resumen</h2>${n?`<div class="cifras"><div><b>${N(n)}</b>jugadas</div><div><b>${N(S.best)}</b>mejor premio</div><div><b>${e.mejor}</b>mejor racha ganando</div><div><b>${e.peor}</b>peor sequía</div><div><b>${tot>0?'+':tot<0?'−':''}${N(Math.abs(tot))}</b>fichas ganadas o perdidas</div><div><b>${e.seguidos}</b>${e.seguidos===1?'día seguido':'días seguidos'}</div></div>
 <h3>Juego favorito</h3><div class="datos" style="margin:0"><dt>${JUEGO[f[0]]||f[0]}</dt><dd>${N(f[1].n)} jugadas</dd></div>${e.top.length?`<h3>Mejores premios</h3><dl class="datos" style="margin:0">${e.top.map(p=>`<dt>${JUEGO[p.j]||esc(p.j)}, ${fe(p.f)}</dt><dd>+${N(p.w)} (×${String(p.x).replace('.',',')})</dd>`).join('')}</dl>`:''}`:'<p>Todavía no has jugado a nada. La sala está llena de tentaciones.</p>'}
 <h3>Secretos: ${hay} de ${sec.length}</h3><div class="secretos">${sec.map(x=>`<i${x[1]?' class="si"':''}></i>`).join('')}</div>${S.ratones?`<p style="margin-top:12px">Ratones pillados: ${N(S.ratones)}</p>`:'<p style="margin-top:12px">Unos se acarician, otros se persiguen y otros se sueñan.</p>'}
 <button class="px oro mid" data-x>Vale</button>`)};

/* ---------- Copia de seguridad ---------- 
   Guarda la partida entera, así que lo que se añada a S entra solo. */
const Nativa=()=>window.Capacitor?.isNativePlatform?.()&&window.Capacitor.Plugins?.Copia;
const empaqueta=()=>JSON.stringify({app:'casino-sinblanca',v:1,fecha:new Date().toISOString(),partida:S});
const codigo=()=>'SINBLANCA1.'+btoa(String.fromCharCode(...new TextEncoder().encode(empaqueta())));
const lee=t=>{t=String(t).trim();if(t.startsWith('SINBLANCA1.'))t=new TextDecoder().decode(Uint8Array.from(atob(t.slice(11).replace(/\s/g,'')),c=>c.charCodeAt(0)));const j=JSON.parse(t),p=j?.partida;if(j?.app!=='casino-sinblanca'||!p||!Number.isFinite(p.bal)||p.bal<0||typeof p.card!=='object')throw Error('formato');return j};
const copia=(aviso='')=>{ventana(`<h2 id="dt">Copia de seguridad</h2><p>${aviso||'Guarda tu partida entera para recuperarla en otro móvil o si borras la app.'}</p><button class="px oro mid" id="cG">Guardar en un archivo</button><button class="px" id="cC">Copiar como código</button><h3>Recuperar</h3><button class="px" id="cA" style="margin-top:4px">Abrir un archivo</button><label class="fld">O pega aquí el código<input id="cP" autocomplete="off" placeholder="SINBLANCA1…"></label><button class="px" id="cR">Recuperar con el código</button>`);
 const nombre=`casino-sinblanca-${hoy()}.json`,mal=()=>{Sonido.no();copia('Eso no es una copia de Casino Sinblanca, o está incompleta. Tu partida no ha cambiado.')},prueba=t=>{let j;try{j=lee(t)}catch{return mal()}confirma(j)};
 $('cG').onclick=async()=>{guarda();const n=Nativa();try{if(n){const r=await n.guardar({nombre,texto:empaqueta()});if(!r.ok)return}else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([empaqueta()],{type:'application/json'}));a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}Sonido.caja();copia('Copia guardada. Ponla en un sitio seguro, como tu correo o la nube.')}catch{Sonido.no();copia('No se ha podido guardar el archivo. Prueba a copiar el código.')}};
 $('cC').onclick=async()=>{guarda();const c=codigo();try{await navigator.clipboard.writeText(c)}catch{$('cP').value=c;$('cP').select();try{if(!document.execCommand('copy'))throw 0}catch{return copia('No se ha podido copiar. Prueba con el archivo.')}}Sonido.prenda();copia('Código copiado. Pégalo en una nota o mándatelo.')};
 $('cA').onclick=async()=>{const n=Nativa();if(n){try{const r=await n.abrir();if(r.texto)prueba(r.texto)}catch{mal()}return}const i=document.createElement('input');i.type='file';i.accept='.json,application/json,text/plain';i.onchange=async()=>i.files[0]&&prueba(await i.files[0].text());i.click()};
 $('cR').onclick=()=>{const v=$('cP').value;if(v.trim())prueba(v);else Sonido.no()}};
const confirma=j=>{const p=j.partida;ventana(`<h2 id="dt">¿Recuperar esta?</h2><dl class="datos" style="margin:0 0 6px"><dt>Guardada</dt><dd>${esc(new Date(j.fecha).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}))}</dd><dt>Fichas</dt><dd>${N(p.bal)}</dd><dt>Chapas</dt><dd>${N(+p.chapas||0)}</dd><dt>Jugadas</dt><dd>${N(+p.spins||0)}</dd></dl><p>Sustituye a tu partida de ahora, que tiene ${N(S.bal)} fichas y ${N(S.chapas)} chapas.</p><button class="px oro mid" id="cSi">Recuperar</button><button class="px" id="cNo">Mejor no</button>`);
 $('cNo').onclick=()=>copia();$('cSi').onclick=()=>{try{localStorage.setItem(KEY+'-antes',JSON.stringify(S));localStorage.setItem(KEY,JSON.stringify(p))}catch{return copia('No queda sitio en el móvil. Tu partida no ha cambiado.')}recarga=true;location.reload()}};

/* ---------- Sala ---------- */
const PRONTO={bar:['Bar Paco','La máquina del bar de toda la vida, con sus frutas y sus campanas. Paco ha ido a por cambio.'],neon:['Neón','Una tragaperras con tiradas gratis. Están enchufando los tubos.'],blackjack:['Blackjack','Será el próximo juego en abrir. El crupier está barajando.'],ruleta:['Ruleta','Están buscando la bola. La última vez la tenía Nami debajo del sofá.'],obras:['Sala en obras','El casino va a crecer por aquí. Vuelve en otra versión.']};
const abre=l=>{if(D.open||cruzando)return;esconde();const f={miau:()=>vista('miau'),recepcion:()=>{Sonido.toque();recepcion()},vestidor:()=>{Sonido.toque();vestidor()},calle:salir,barra(){Sonido.cascada(3);Sala.dice('nobara',elige(['Marchando una leche templada.','Leche sola, doble de nata.','A esta invita la casa. La casa no paga.']));setTimeout(()=>{Sala.festeja();Sonido.ronroneo()},650)},subir:()=>pasa('sala',0,15,'f'),trampilla:()=>pasa('sotano',-4.4,2.7,'f'),rota:golpear,puesto,barriles(){Sonido.golpe();globo(elige(['Suena a lleno. Huele a sardina.','Pone «Cosecha del 82». No pone de qué.','Algo ha maullado ahí dentro. O ha sido tu tripa.']),Sala.yoDonde)},cajas(){Sonido.impresora();globo(elige(['Bigotes postizos. Cajas y cajas.','Un manual: «Cómo parecer un humano».','Facturas a nombre de un ratón.']),Sala.yoDonde)},
 suerte(){const s=S.sec,T=Date.now();s.caricias=T-(suerteT||0)<6000?s.caricias+1:1;suerteT=T;if(!s.sotano&&s.caricias>=7){s.sotano=true;guarda();Sonido.rumor();vibrar([30,60,30,60,30,60,400]);Sala.secreto();globo('…y siete. Pasa, pasa. No se lo digas a nadie.',()=>Sala._pantalla(0,11.9,3.9));return}
  if(!s.sotano&&s.caricias>=3){Sonido.miau(0);Sonido.parada(s.caricias%3);vibrar(25);Sala.festeja();globo(['¿Has oído un clic?','Otro clic. Viene de abajo.','El suelo ha temblado un poco.','Una más. Por favor, una más.'][s.caricias-3],()=>Sala._pantalla(0,11.9,3.9));return}
  Sonido.miau(0);Sonido.ronroneo(0,.4);Sala.festeja();globo(elige(['Hoy es buen día para una siesta.','La suerte es un ratón: si la persigues, corre.','Quien no tiene blanca, tiene gato.','Una pata levantada vale más que mil fichas.','El siete te mira. Disimula.']),()=>Sala._pantalla(0,11.9,3.9))}}[l.id];
 if(f)return f();const[t,x]=PRONTO[l.id];Sonido.toque();ventana(`<h2 id="dt">${t}</h2><p>${x}</p><button class="px oro mid" data-x>Vale</button>`)};
let suerteT=0,golpes=0,aguanta=4;
const pasa=(m,x,z,v)=>{const e=$('telon');Sonido.paso(0);Sonido.paso(1,.16);Sonido.paso(0,.32);Sala.congela(true);e.classList.add('v');setTimeout(()=>{Sala.irA(m,x,z,v);Musica.en(m);Sala.congela(false);e.classList.remove('v');if(m==='sotano'&&!S.sec.visto){S.sec.visto=1;guarda();setTimeout(()=>Sala.habla0(),900)}},330)};
// La máquina rota solo funciona a golpes, y una vez al día
function golpear(){Sonido.golpe();vibrar(45);Sala.golpe();const y=Sala.yoDonde;if(S.sec.rota===hoy()){globo(elige(['Ya ha dado todo lo que tenía. Vuelve mañana.','Clonc. Nada. Mañana será otro día.','Se hace la muerta.']),y);return}
 if(++golpes<aguanta){globo(['Clonc.','Clonc, clonc.','Algo se ha movido dentro.','¡Casi!','Tose.','Un tornillo menos.'][Math.min(5,golpes-1)],y);return}
 golpes=0;aguanta=3+Math.random()*5|0;const n=10+Math.random()*21|0;S.sec.rota=hoy();S.chapas+=n;guarda();chapas(n);Sonido.monedas(14,.1);Sonido.premio(1);vibrar([40,40,60,40,120]);Sala.festeja();globo(`¡Ha escupido ${n} chapas!`,y)}
// Trastos que solo se venden en el sótano
function puesto(){Sonido.toque();const l=Object.entries(Gatos.ROPA).filter(([,p])=>p.sot);ventana(`<h2 id="dt">Trastos</h2>${habla('mio','Esto no se ve arriba. Tú mira, elige y calla.')}<div class="ropa">${l.map(([k,p])=>`<button data-r="${k}">${p.f?`<canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>`:'<canvas class="ch"></canvas>'}${p.n}${S.tiene.includes(k)?'<span class="pr si">Tuyo</span>':`<span class="pr"><canvas data-ch></canvas>${p.p}</span>`}</button>`).join('')}</div><p id="trato" style="margin:14px 0 0">Tienes ${N(S.chapas)} chapas.</p>`);
 const c=D.querySelector('[data-g]');Gatos.foto(Sala.CHISME,'f',0,'',0,c);D.querySelectorAll('[data-ch]').forEach(x=>pinta(x,Dibujos.chapa()));
 D.querySelectorAll('[data-r]').forEach(b=>{const k=b.dataset.r,p=Gatos.ROPA[k];p.f?Gatos.foto({...(S.gato||{de:'isa'}),lleva:{[p.t]:k}},'f',0,'',0,b.firstChild):pinta(b.firstChild,Gatos.dibujo(k));b.onclick=()=>{const g=S.gato;if(S.tiene.includes(k)){g.lleva[p.t]=k;Sonido.prenda();$('trato').textContent=`Te pones: ${p.n.toLowerCase()}.`}else if(S.chapas<p.p){Sonido.no();b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');$('trato').textContent=`Te faltan ${N(p.p-S.chapas)} chapas. Aquí no se fía.`;return}else{S.chapas-=p.p;S.tiene.push(k);g.lleva[p.t]=k;Sonido.caja();Sonido.prenda(0,.2);vibrar([20,40,60]);chapas();b.querySelector('.pr').outerHTML='<span class="pr si">Tuyo</span>';$('trato').textContent=`Trato hecho. Te quedan ${N(S.chapas)} chapas.`}guarda();Sala.vestir(g)}})}
// Sueños: se coleccionan, y alguno da pistas
const sonar=()=>{const e=$('sueno'),falta=SUENOS.filter(x=>!S.sec.suenos.includes(x[0])),x=elige(falta.length?falta:SUENOS),nuevo=!S.sec.suenos.includes(x[0]);if(nuevo){S.sec.suenos.push(x[0]);guarda()}
 e.innerHTML=`<div class="flota">${Array.from({length:14},(_,i)=>`<i style="left:${(i*37+9)%94}%;animation-delay:-${i*1.3}s;animation-duration:${9+i%5*2}s;--z:${1+i%3*.6}"><canvas></canvas></i>`).join('')}</div><canvas id="sg" width="${Gatos.W}" height="${Gatos.H}"></canvas><p>${x[2]}</p><small>${nuevo?`Sueño nuevo: ${S.sec.suenos.length} de ${SUENOS.length}`:'Este ya lo habías soñado'}<br>Toca para despertar</small>`;
 const d=Dibujos.simbolo(x[1]);e.querySelectorAll('i canvas').forEach(c=>pinta(c,d));Gatos.foto(S.gato||{de:'isa'},'f',0,'cerrados',0,$('sg'));e.classList.add('v');e.setAttribute('aria-hidden','false');Sonido.sueno();Musica.en('sueno')};
const finSueno=()=>{const e=$('sueno');if(!e.classList.contains('v'))return;e.classList.remove('v');e.setAttribute('aria-hidden','true');Musica.en(Sala.mapa==='sotano'?'sotano':'sala')};
let gDonde=null,gT=0;const globo=(t,d)=>{const e=$('globo');e.textContent=t;e.classList.remove('v');void e.offsetWidth;e.classList.add('v');gDonde=d;sitioGlobo();clearTimeout(gT);gT=setTimeout(esconde,1500+t.length*55)},esconde=()=>{$('globo').classList.remove('v');gDonde=null};
const sitioGlobo=()=>{if(!gDonde)return;const e=$('globo'),[x,y]=gDonde(),w=e.offsetWidth,h=e.offsetHeight,a=Math.max(14,Math.min(innerWidth-w-14,x-w/2)),b=Math.max(margen().a+76,y-h-14);e.style.transform=`translate(${Math.round(a)}px,${Math.round(b)}px)`;e.style.setProperty('--dx',Math.max(12-w/2,Math.min(w/2-12,x-a-w/2))+'px')};
let cercaL=null;const cerca=l=>{cercaL=l;const b=$('accion');b.hidden=!l||D.open;if(l){b.textContent=l.que==='Jugar'?`Jugar a ${l.n}`:l.que==='Mirar'?l.n:l.que;b.style.animation='none';void b.offsetWidth;b.style.animation=''}};
const sitios=()=>{ventana(`<h2 id="dt">¿Adónde vas?</h2><p>Toca un sitio y tu gato va solo.</p><ul class="lista">${Sala.lugares.filter(l=>!l.otra&&l.id!=='obras').map(l=>`<li><button class="px" data-l="${l.id}">${l.n}<small>${l.pronto?'Próximamente':l.que}</small></button></li>`).join('')}</ul>`);D.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{cierra();Sala.ve(Sala.lugares.find(l=>l.id===b.dataset.l))})};
let pT=0;const pista=(t,s=7)=>{const e=$('pista');clearTimeout(pT);e.textContent=t;e.classList.add('v');pT=setTimeout(()=>e.classList.remove('v'),s*1000)};

/* ---------- Pasar de un sitio a otro ---------- */
let cruzando=false,lista=null;const sonda=document.createElement('i');sonda.style.cssText='position:fixed;visibility:hidden;padding:var(--st) 0 var(--sb)';document.body.append(sonda);const margen=()=>{const c=getComputedStyle(sonda);return{a:parseFloat(c.paddingTop)||0,b:parseFloat(c.paddingBottom)||0}};
const vista=v=>{const de=root.dataset.v;root.dataset.v=v;const f=v==='entrada';$('juego').inert=f;$('entrada').inert=!f;$('mUi').inert=v!=='miau';$('sUi').inert=v!=='sala';Musica.en(v==='sala'?'sala':v);esconde();finSueno();
 const h=$('hIzq');h.innerHTML=ico(v==='miau'?IC.atras:IC.mapa);h.setAttribute('aria-label',v==='miau'?'Volver a la sala':'Sitios del casino');
 if(f){Escenario.ver('');Entrada.mostrar();return}Entrada.parar();fichas(S.bal);chapas();if(v==='miau'){Sonido.palanca();Miau.entrar()}else if(de==='miau'){Sonido.cerrar();Sala.volver()}Escenario.ver(v)};
// La sala se prepara mientras se ve la fachada
const prepara=()=>lista??=(async()=>{await Escenario.montar($('lienzo'));await Promise.all([Sala.montar({avisa,habla:globo,sotano:S.sec.sotano}),Miau.montar(api)]);Sala.vestir(S.gato||{de:'isa'})})().catch(e=>{lista=null;console.error(e);throw e});
const avisa=(q,x)=>q==='cuadro'?sitioGlobo():q==='abre'?abre(x):q==='cerca'?cerca(x):q==='vibra'?vibrar(x):q==='raton'?pillado():q==='bosteza'?globo(elige(['Aaah… qué sueño.','Voy a cerrar los ojos un segundo.']),Sala.yoDonde):q==='suena'?sonar():q==='despierta'&&finSueno();
const pillado=()=>{const n=3+Math.random()*6|0;S.ratones++;S.chapas+=n;guarda();chapas(n);Sonido.raton();Sonido.monedas(6,.15);vibrar([20,30,50]);globo(S.ratones===1?`¡Pillado! Suelta ${n} chapas y promete volver.`:elige([`¡Otra vez tú! Toma ${n} chapas.`,`${n} chapas. Y no me tires del rabo.`,`¡Te pillé! +${n} chapas`]),Sala.yoDonde)};
const entrar=async()=>{if(cruzando||D.open)return;cruzando=true;root.dataset.cruza=1;Sonido.entrar();Musica.empezar();vibrar([20,40,60]);
 try{await Promise.all([Entrada.cruzar(),prepara()])}catch{cruzando=false;delete root.dataset.cruza;Entrada.mostrar();ventana('<h2 id="dt">No se puede entrar</h2><p>No he podido dibujar el casino. Cierra la app y vuelve a abrirla. Tu partida está intacta.</p><button class="px oro mid" data-x>Vale</button>');return}
 Sala.llegar();vista('sala');delete root.dataset.cruza;cruzando=false;
 const ayuda=()=>{pista('Toca un sitio o arrastra el dedo para andar',8)};
 if(!S.gato)vestidor(true,()=>{Sala.festeja();ayuda()});else if(!S.andado)ayuda();S.andado=1;guarda()};
const salir=()=>{if(cruzando)return;Sonido.cerrar();vista('entrada')};
const alSalon=()=>Miau.salir(()=>vista('sala'));
$('eIn').onclick=entrar;$('hIzq').onclick=()=>{Sonido.toque();root.dataset.v==='miau'?alSalon():sitios()};$('hAj').innerHTML=ico(IC.tuerca);$('hAj').onclick=()=>{if(Miau.ocupada)return;Sonido.toque();ajustes()};$('accion').onclick=()=>cercaL&&Sala.ve(cercaL);
$('sueno').onclick=()=>{Sala.despierta();finSueno()};
$('eSnd').onclick=()=>{S.snd=!S.snd;guarda();sonido();Sonido.toque()};
D.addEventListener('close',()=>cerca(cercaL));addEventListener('visibilitychange',()=>{if(document.hidden){Sala.despierta();guarda();Miau.para()}});

const api={S,guarda,esc,anota,ventana,vibrar,fichas,margen,chapas:n=>chapas(n),turno:()=>++job,get job(){return job},abierta:()=>D.open,
 sinFichas(){ventana(`<h2 id="dt">Sin blanca</h2><p>Te has quedado sin fichas. En recepción te dan más.</p><button class="px oro mid" id="arec">Ir a recepción</button>`);$('arec').onclick=()=>{cierra();vista('sala');Sala.ve(Sala.LUGAR.find(l=>l.id==='recepcion'))}},
 // Botón Atrás de Android. Devuelve false si no queda nada que cerrar
 atras(){if(D.open){D.close();return true}if($('sueno').classList.contains('v')){Sala.despierta();return true}if(root.dataset.v==='sala'&&Sala.mapa==='sotano'){pasa('sala',0,15,'f');return true}const v=root.dataset.v;if(v==='miau'){alSalon();return true}if(v==='sala'){salir();return true}return false}};
const arranca=d=>{carga(d);pinta($('hFi').firstElementChild,Dibujos.ficha());pinta($('hCh').firstElementChild,Dibujos.chapa());fichas(S.bal);chapas();sonido();root.dataset.v='entrada';$('entrada').inert=false;Musica.en('entrada');Musica.empezar();
 Entrada.montar($('fachada')).then(()=>{if(root.dataset.v==='entrada')Entrada.mostrar();root.dataset.lista=1;setTimeout(()=>prepara().catch(()=>{}),400)})};
api.arranca=arranca;return api})();
{const h=window.claude?.hot;h?.snapshot?.(()=>Casino.S);if(h?.ready)h.ready(Casino.arranca);else Casino.arranca(h?.data??{})}
