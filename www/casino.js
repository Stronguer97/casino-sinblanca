/* Partida guardada, marcadores, ventanas y paso entre la entrada, la sala y los juegos. */
window.Casino=(()=>{
const $=i=>document.getElementById(i),root=document.documentElement,D=$('dlg');
const N=n=>Math.round(n).toLocaleString('es-ES',{useGrouping:'always'}),EU=n=>(n<0?'−':'')+Math.abs(n).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),pausa=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Partida ----------
   bal son las fichas (10 = 1 € de mentira); chapas, lo que se gana jugando. */
const KEY='sinblanca1',nueva=()=>({bal:200,bet:10,snd:true,wag:0,won:0,dep:0,spins:0,best:0,pos:[4,20,2],chapas:0,tiene:[],gato:null,vol:{mus:.5,fx:.8,vib:true},card:{name:'Don Sin Blanca',banco:'Banco Miau',col:'#0d4b54',col2:'#1a6b42',pat:'huellas',tinta:'#ffffff',pic:'levi',chip:'#ffd23f'}});
const S=nueva(),guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const carga=d=>{let g={};try{g=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}if(d&&d.bal!==undefined)g=d;
 // Partidas de antes de la sala: las tiradas ya hechas también dan chapas y la tarjeta conserva nombre, color y dibujo
 if(g.chapas===undefined&&g.spins)g.chapas=Math.min(g.spins,500);
 const v=g.card?.pic?.match?.(/^(gatos|bar)(\d)$/);if(v){g.card.pic=v[1]==='gatos'?['levi','nobara','lumiere','isa','nami'][v[2]]||'levi':{0:'siete',3:'corazon',7:'cerezas'}[v[2]]||'siete';g.card.pat='liso'}
 const n=nueva();Object.assign(S,n,g,{vol:{...n.vol,...g.vol},card:{...n.card,...g.card}});delete S.t;if(!Miau.BETS.includes(S.bet))S.bet=10;if(!Array.isArray(S.tiene))S.tiene=[]};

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
 <div class="valores">${VAL.map(([v],i)=>`<button data-v="${i}" aria-label="Añadir ${v} €"><canvas></canvas><b>${v}</b></button>`).join('')}</div>
 <div class="mesa" id="mesa"></div><div class="total"><span id="euros"></span><b id="son"></b></div>
 <button class="px oro mid" id="pagar">Pagar con tarjeta</button><div class="dos"><button class="px" id="quita">Vaciar</button><button class="px" id="dis">Mi tarjeta</button></div><button class="px" id="ret">Retirar ganancias</button>`,()=>monton=[]);retratos();
 const mesa=()=>{const m=$('mesa'),n=Array(VAL.length).fill(0);m.textContent='';if(!monton.length)m.innerHTML='<p>Toca las fichas<br>para apilarlas</p>';monton.forEach(i=>{const k=n[i]++,col=k/11|0,c=pinta(document.createElement('canvas'),Dibujos.canto(VAL[i][1]));c.style.left=`calc(${i*20+10}% - ${26-col*7}px)`;c.style.bottom=10+(k%11)*9-col*3+'px';if(k<n[i]-1||c!==0)c.style.animation='none';m.append(c)});const u=m.lastElementChild;if(u&&monton.length)u.style.animation='';
  $('euros').textContent=suma()+' €';$('son').textContent=N(suma()*10)+' fichas';$('pagar').disabled=$('quita').disabled=!monton.length};mesa();
 D.querySelectorAll('[data-v]').forEach(b=>{const i=+b.dataset.v;pinta(b.firstChild,Dibujos.ficha(VAL[i][1]));b.onclick=()=>{if(suma()+VAL[i][0]>TOPE){Sonido.no();b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');return}monton.push(i);monton.sort((a,b)=>a-b);const ord=monton.filter(x=>x===i).length;monton=[...monton.filter(x=>x!==i),...Array(ord).fill(i)];Sonido.ficha(ord);vibrar(12);mesa()}});
 $('quita').onclick=()=>{Sonido.cascada(Math.min(8,monton.length));monton=[];mesa()};$('pagar').onclick=()=>{Sonido.toque();pagar(suma())};$('dis').onclick=()=>{Sonido.toque();tarjeta(()=>recepcion('Qué elegante. Con esa cobro yo a gusto.'))};
 $('ret').onclick=()=>{Sonido.no();recepcion(elige(['La tarjeta ha sido arañada. Tu retirada tardará de 3 a 5 vidas hábiles.','El cajón de retiradas lo usa un gato para dormir. No se le molesta.','Retirar, dice. Qué gracia tiene.']))}}
const elige=a=>a[Math.random()*a.length|0];
function pagar(eur){ventana(`<h2 id="dt">Son ${N(eur)} €</h2><p>De mentira: no se cobra nada.</p><div class="lector"><canvas id="tj"></canvas><div class="baja">Desliza la tarjeta hacia abajo</div><div class="maquina"><div id="lee" role="status">Meta la tarjeta</div></div></div><button class="px" id="solo">Pasarla por mí</button>`,()=>monton=[]);
 const c=$('tj');Dibujos.tarjeta(S.card,c);let y0=null,y=0;
 const mete=()=>{if(c.classList.contains('meto'))return;c.classList.remove('coge');c.classList.add('meto');D.querySelector('.baja')?.remove();$('solo').disabled=true;Sonido.pasada();vibrar(25);cobrar(eur)};
 c.onpointerdown=e=>{y0=e.clientY;try{c.setPointerCapture(e.pointerId)}catch{}c.classList.add('coge');Sonido.toque()};c.onpointermove=e=>{if(y0===null||c.classList.contains('meto'))return;y=Math.max(-6,e.clientY-y0);c.style.transform=`translateY(${y}px)`;if(y>95){y0=null;mete()}};
 c.onpointerup=c.onpointercancel=()=>{if(y0===null)return;y0=null;c.classList.remove('coge');c.style.transform=''};$('solo').onclick=mete}
async function cobrar(eur){const me=++job,di=t=>{const e=$('lee');if(e)e.textContent=t};
 // Se abona ya: cerrar la ventana a medias no pierde la compra
 const antes=S.bal;S.bal+=eur*10;S.dep+=eur;guarda();monton=[];fichas(S.bal);
 for(const t of[elige(['Oliendo la tarjeta…','Llamando al banco…','Contando con las patas…']),elige(['Autorizado con la patita','El banco ha dicho miau','Aceptada. No preguntes'])]){di(t);await pausa(620);if(me!==job)return}
 Sonido.datafono();vibrar([20,60,20]);await pausa(420);if(me!==job)return;Sonido.impresora();
 ventana(`<h2 id="dt">¡Tus fichas!</h2><div class="ticket"><div class="c">CASINO SINBLANCA</div><div class="c">${new Date().toLocaleString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}</div><hr><div><span>${N(eur*10)} fichas</span><b>${EU(eur)}</b></div><div><span>Descuento por ser gato</span><b>−${EU(eur)}</b></div><hr><div><span>COBRADO DE VERDAD</span><b>0,00 €</b></div><hr><div><span>Llevas "gastado"</span><b>${EU(S.dep)}</b></div></div><div class="total"><span>Tienes</span><b id="tot">${N(antes)}</b></div><button class="px oro mid" data-x>A jugar</button>`,()=>{fichas(S.bal);bum($('hFi'));Sala.festeja()});const q=job;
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
  const l=Object.entries(Gatos.ROPA).filter(([,r])=>r.t===tab);c.innerHTML=`<div class="ropa" style="margin-top:8px"><button data-r="" aria-pressed="${!prueba&&!g.lleva[tab]}"><canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>Nada<span class="pr si">&nbsp;</span></button>${l.map(([k,r])=>{const t=S.tiene.includes(k),p=(prueba||g.lleva[tab])===k;return`<button data-r="${k}" aria-pressed="${p}">${tab==='ras'?'<canvas class="ch"></canvas>':`<canvas width="${Gatos.W}" height="${Gatos.H}"></canvas>`}${r.n}${t?`<span class="pr si">${g.lleva[tab]===k?'Puesto':'Tuyo'}</span>`:`<span class="pr"><canvas data-ch></canvas>${r.p}</span>`}</button>`}).join('')}</div>`;
  c.querySelectorAll('[data-ch]').forEach(x=>pinta(x,Dibujos.chapa()));
  c.querySelectorAll('[data-r]').forEach(b=>{const k=b.dataset.r;tab==='ras'&&k?pinta(b.firstChild,Gatos.dibujo(k)):mini(b.firstChild,{...g,lleva:k&&tab!=='ras'?{[tab]:k}:{}});b.onclick=()=>{const y=D.scrollTop;if(!k){prueba=null;delete g.lleva[tab];Sonido.cerrar()}else if(S.tiene.includes(k)){prueba=null;if(g.lleva[tab]===k)delete g.lleva[tab];else{g.lleva[tab]=k;feliz=performance.now()/1000+.8}Sonido.prenda()}else{prueba=k;Sonido.marimba(784)}guarda();caja();titulo();dib();D.scrollTop=y}})};
 $('compra').onclick=()=>{const r=Gatos.ROPA[prueba];if(S.chapas<r.p){Sonido.no();const b=$('compra');b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');return}S.chapas-=r.p;S.tiene.push(prueba);g.lleva[r.t]=prueba;prueba=null;feliz=performance.now()/1000+1.6;guarda();chapas();Sonido.caja();Sonido.prenda(0,.2);vibrar([20,40,60]);caja();titulo();dib()};
 $('gc').onclick=()=>{vista=(vista+1)%4;Sonido.cerrar();dib()};D.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;prueba=null;Sonido.toque();caja();titulo();dib()});if(primera)$('gok').onclick=()=>D.close();
 caja();titulo();clearInterval(anima);dib();anima=setInterval(dib,110)}

/* ---------- Ajustes ---------- */
const ajustes=()=>{ventana(`<h2 id="dt">Ajustes</h2><label class="desl">Música<input type="range" id="vM" min="0" max="100" value="${S.vol.mus*100}"></label><label class="desl">Efectos<input type="range" id="vF" min="0" max="100" value="${S.vol.fx*100}"></label>
 <button class="px" id="vS">Sonido: ${S.snd?'sí':'no'}</button><button class="px" id="vV">Vibración: ${S.vol.vib?'sí':'no'}</button>
 <dl class="datos"><dt>Con dinero real llevarías</dt><dd>${EU((S.won-S.wag)/10)}</dd><dt>"Gastado" en recepción</dt><dd>${EU(S.dep)}</dd><dt>Tiradas</dt><dd>${N(S.spins)}</dd><dt>Mejor premio</dt><dd>${N(S.best)} fichas</dd>${api.version?`<dt>Versión</dt><dd>${esc(api.version)}</dd>`:''}</dl>
 <button class="px" id="cero">Empezar de cero</button>`,guarda);
 $('vM').oninput=e=>{S.vol.mus=e.target.value/100;Musica.volumen(S.vol.mus)};$('vF').oninput=e=>{S.vol.fx=e.target.value/100;Sonido.volumen(S.vol.fx)};$('vF').onchange=()=>Sonido.ficha(4);
 $('vS').onclick=e=>{S.snd=!S.snd;sonido();e.target.textContent='Sonido: '+(S.snd?'sí':'no');Sonido.toque()};$('vV').onclick=e=>{S.vol.vib=!S.vol.vib;e.target.textContent='Vibración: '+(S.vol.vib?'sí':'no');vibrar(40);Sonido.toque()};
 $('cero').onclick=e=>{if(!e.target.dataset.ok){e.target.dataset.ok=1;e.target.textContent='¿Seguro? Se borra todo';e.target.classList.add('rojo');return}const v=S.visto,vol=S.vol,snd=S.snd;for(const k in S)delete S[k];Object.assign(S,nueva(),{visto:v,vol,snd});guarda();fichas(S.bal);chapas();D.close();vista('entrada')}};

/* ---------- Sala ---------- */
const PRONTO={bar:['Bar Paco','La máquina del bar de toda la vida, con sus frutas y sus campanas. Paco ha ido a por cambio.'],neon:['Neón','Una tragaperras con tiradas gratis. Están enchufando los tubos.'],blackjack:['Blackjack','Será el próximo juego en abrir. El crupier está barajando.'],ruleta:['Ruleta','Están buscando la bola. La última vez la tenía Nami debajo del sofá.'],obras:['Sala en obras','El casino va a crecer por aquí. Vuelve en otra versión.']};
const abre=l=>{if(D.open||cruzando)return;esconde();const f={miau:()=>vista('miau'),recepcion:()=>{Sonido.toque();recepcion()},vestidor:()=>{Sonido.toque();vestidor()},calle:salir,barra(){Sonido.cascada(3);Sala.dice('nobara',elige(['Marchando una leche templada.','Leche sola, doble de nata.','A esta invita la casa. La casa no paga.']));setTimeout(()=>{Sala.festeja();Sonido.ronroneo()},650)},suerte(){Sonido.miau(0);Sonido.ronroneo(0,.4);Sala.festeja();globo(elige(['Hoy es buen día para una siesta.','La suerte es un ratón: si la persigues, corre.','Quien no tiene blanca, tiene gato.','Una pata levantada vale más que mil fichas.','El siete te mira. Disimula.']),()=>Sala._pantalla(0,11.9,3.9))}}[l.id];
 if(f)return f();const[t,x]=PRONTO[l.id];Sonido.toque();ventana(`<h2 id="dt">${t}</h2><p>${x}</p><button class="px oro mid" data-x>Vale</button>`)};
let gDonde=null,gT=0;const globo=(t,d)=>{const e=$('globo');e.textContent=t;e.classList.remove('v');void e.offsetWidth;e.classList.add('v');gDonde=d;sitioGlobo();clearTimeout(gT);gT=setTimeout(esconde,1500+t.length*55)},esconde=()=>{$('globo').classList.remove('v');gDonde=null};
const sitioGlobo=()=>{if(!gDonde)return;const e=$('globo'),[x,y]=gDonde(),w=e.offsetWidth,h=e.offsetHeight,a=Math.max(14,Math.min(innerWidth-w-14,x-w/2)),b=Math.max(margen().a+76,y-h-14);e.style.transform=`translate(${Math.round(a)}px,${Math.round(b)}px)`;e.style.setProperty('--dx',Math.max(12-w/2,Math.min(w/2-12,x-a-w/2))+'px')};
let cercaL=null;const cerca=l=>{cercaL=l;const b=$('accion');b.hidden=!l||D.open;if(l){b.textContent=l.que==='Jugar'?`Jugar a ${l.n}`:l.que==='Mirar'?l.n:l.que;b.style.animation='none';void b.offsetWidth;b.style.animation=''}};
const sitios=()=>{ventana(`<h2 id="dt">¿Adónde vas?</h2><p>Toca un sitio y tu gato va solo.</p><ul class="lista">${Sala.LUGAR.filter(l=>!l.otra&&l.id!=='obras').map(l=>`<li><button class="px" data-l="${l.id}">${l.n}<small>${l.pronto?'Próximamente':l.que}</small></button></li>`).join('')}</ul>`);D.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{cierra();Sala.ve(Sala.LUGAR.find(l=>l.id===b.dataset.l))})};
let pT=0;const pista=(t,s=7)=>{const e=$('pista');clearTimeout(pT);e.textContent=t;e.classList.add('v');pT=setTimeout(()=>e.classList.remove('v'),s*1000)};

/* ---------- Pasar de un sitio a otro ---------- */
let cruzando=false,lista=null;const sonda=document.createElement('i');sonda.style.cssText='position:fixed;visibility:hidden;padding:var(--st) 0 var(--sb)';document.body.append(sonda);const margen=()=>{const c=getComputedStyle(sonda);return{a:parseFloat(c.paddingTop)||0,b:parseFloat(c.paddingBottom)||0}};
const vista=v=>{const de=root.dataset.v;root.dataset.v=v;const f=v==='entrada';$('juego').inert=f;$('entrada').inert=!f;$('mUi').inert=v!=='miau';$('sUi').inert=v!=='sala';Musica.en(v);esconde();
 const h=$('hIzq');h.innerHTML=ico(v==='miau'?IC.atras:IC.mapa);h.setAttribute('aria-label',v==='miau'?'Volver a la sala':'Sitios del casino');
 if(f){Escenario.ver('');Entrada.mostrar();return}Entrada.parar();fichas(S.bal);chapas();if(v==='miau'){Sonido.palanca();Miau.entrar()}else if(de==='miau'){Sonido.cerrar();Sala.volver()}Escenario.ver(v)};
// La sala se prepara mientras se ve la fachada
const prepara=()=>lista??=(async()=>{await Escenario.montar($('lienzo'));await Promise.all([Sala.montar({avisa,habla:globo}),Miau.montar(api)]);Sala.vestir(S.gato||{de:'isa'})})().catch(e=>{lista=null;console.error(e);throw e});
const avisa=(q,x)=>q==='cuadro'?sitioGlobo():q==='abre'?abre(x):q==='cerca'?cerca(x):q==='vibra'&&vibrar(x);
const entrar=async()=>{if(cruzando||D.open)return;cruzando=true;root.dataset.cruza=1;Sonido.entrar();Musica.empezar();vibrar([20,40,60]);
 try{await Promise.all([Entrada.cruzar(),prepara()])}catch{cruzando=false;delete root.dataset.cruza;Entrada.mostrar();ventana('<h2 id="dt">No se puede entrar</h2><p>No he podido dibujar el casino. Cierra la app y vuelve a abrirla. Tu partida está intacta.</p><button class="px oro mid" data-x>Vale</button>');return}
 Sala.llegar();vista('sala');delete root.dataset.cruza;cruzando=false;
 const ayuda=()=>{pista('Toca un sitio o arrastra el dedo para andar',8)};
 if(!S.gato)vestidor(true,()=>{Sala.festeja();ayuda()});else if(!S.andado)ayuda();S.andado=1;guarda()};
const salir=()=>{if(cruzando)return;Sonido.cerrar();vista('entrada')};
const alSalon=()=>Miau.salir(()=>vista('sala'));
$('eIn').onclick=entrar;$('hIzq').onclick=()=>{Sonido.toque();root.dataset.v==='miau'?alSalon():sitios()};$('hAj').innerHTML=ico(IC.tuerca);$('hAj').onclick=()=>{if(Miau.ocupada)return;Sonido.toque();ajustes()};$('accion').onclick=()=>cercaL&&Sala.ve(cercaL);
$('eSnd').onclick=()=>{S.snd=!S.snd;guarda();sonido();Sonido.toque()};
D.addEventListener('close',()=>cerca(cercaL));addEventListener('visibilitychange',()=>{if(document.hidden){guarda();Miau.para()}});

const api={S,guarda,esc,ventana,vibrar,fichas,margen,chapas:n=>chapas(n),turno:()=>++job,get job(){return job},abierta:()=>D.open,
 sinFichas(){ventana(`<h2 id="dt">Sin blanca</h2><p>Te has quedado sin fichas. En recepción te dan más: el dinero es de mentira y no se acaba.</p><button class="px oro mid" id="arec">Ir a recepción</button>`);$('arec').onclick=()=>{cierra();vista('sala');Sala.ve(Sala.LUGAR.find(l=>l.id==='recepcion'))}},
 // Botón Atrás de Android. Devuelve false si no queda nada que cerrar
 atras(){if(D.open){D.close();return true}const v=root.dataset.v;if(v==='miau'){alSalon();return true}if(v==='sala'){salir();return true}return false}};
const arranca=d=>{carga(d);pinta($('hFi').firstElementChild,Dibujos.ficha());pinta($('hCh').firstElementChild,Dibujos.chapa());fichas(S.bal);chapas();sonido();root.dataset.v='entrada';$('entrada').inert=false;Musica.en('entrada');Musica.empezar();
 Entrada.montar($('fachada')).then(()=>{if(root.dataset.v==='entrada')Entrada.mostrar();root.dataset.lista=1;setTimeout(()=>prepara().catch(()=>{}),400)})};
api.arranca=arranca;return api})();
{const h=window.claude?.hot;h?.snapshot?.(()=>Casino.S);if(h?.ready)h.ready(Casino.arranca);else Casino.arranca(h?.data??{})}
