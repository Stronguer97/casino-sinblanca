/* La gramola: los discos, dónde está escondido cada uno y la ventana para elegir. Cómo suenan está en musica.js. */
window.Gramola=(()=>{
const $=i=>document.getElementById(i);let C,S,giro=0;
// Los que llevan mapa se recogen andando; los otros se ganan
const DISCOS=[{id:'salon',n:'Salón de madrugada',q:'Jazz suave con escobillas',c:'#ff4f8b'},
 {id:'siesta',n:'Bossa de la siesta',q:'Para no hacer nada',c:'#5cf08a',mapa:'sala',x:9,z:6.1,pi:'Alguien se lo dejó junto a un sofá, cerca de la barra.'},
 {id:'medianoche',n:'Neón a medianoche',q:'Sintetizadores y coches imaginarios',c:'#a24bff',mapa:'sala',x:8.8,z:11.6,pi:'Rodó por detrás de la ruleta.'},
 {id:'recreativa',n:'Recreativa del 87',q:'Ocho bits y mucha prisa',c:'#4fe3ec',mapa:'sotano',x:5.2,z:3.6,pi:'Don Chisme lo vio abajo, entre los barriles.'},
 {id:'vals',n:'Vals del gato',q:'Un, dos, tres, zarpazo',c:'#ffd23f',mapa:'patio',x:-7.1,z:13.6,pi:'Está en el jardín. Quien lo tenía se sentó a descansar.'},
 {id:'rumba',n:'Rumba de Paco',q:'Con palmas',c:'#ff8a2a',pi:'Se gana con puntería: 75 puntos o más en una ronda de dardos.'},
 {id:'luna',n:'Nana lunar',q:'Suena muy, muy lejos',c:'#c8b8ff',pi:'Solo se encuentra durmiendo.'}];
const carga=c=>{C=c;S=c.S;if(!Array.isArray(S.discos)||!S.discos.includes('salon'))S.discos=['salon',...(S.discos||[])];if(!S.discos.includes(S.disco))S.disco='salon';Musica.disco(S.disco)};
const dibujo=(c,a=0,z=22)=>Gatos.sobre(Gatos.lienzo(z,z),()=>{const m=(z-1)/2;E(m,m,m,m,'#0b0722');E(m,m,m-1,m-1,'#241a40');for(let i=0;i<40;i++)for(const s of[0,3.14]){const g=a+s+i*.012;for(let r=m*.5;r<m-1;r+=1)px(m+Math.cos(g)*r,m+Math.sin(g)*r,'#5a48a8')}E(m,m,m*.44,m*.44,c);R(m,m,1,1,'#0b0722');px(m+Math.cos(a)*m*.3,m+Math.sin(a)*m*.3,'#fff')});
// Un disco nuevo: devuelve false si ya lo tenías
const gana=id=>{if(S.discos.includes(id))return false;S.discos.push(id);S.disco=id;Musica.disco(id);C.guarda();Sonido.premio(1);C.vibrar([20,40,20,40,90]);return DISCOS.find(d=>d.id===id)};
const abre=()=>{const tengo=d=>S.discos.includes(d.id);
 C.ventana(`<h2 id="dt">Gramola</h2><div class="tocadiscos"><canvas id="gD"></canvas><div><b id="gN_"></b><span id="gQ"></span></div></div><div class="discos">${DISCOS.map(d=>`<button data-d="${d.id}"${tengo(d)?'':' class="no"'}><canvas></canvas><span>${tengo(d)?d.n:'Disco perdido'}<small>${tengo(d)?d.q:d.pi}</small></span></button>`).join('')}</div><p class="nota">${S.discos.length} de ${DISCOS.length} discos</p>`,()=>clearInterval(giro));
 const act=()=>{const d=DISCOS.find(d=>d.id===S.disco);$('gN_').textContent=d.n;$('gQ').textContent=S.snd&&S.vol.mus>0?d.q:'La música está apagada en Ajustes';document.querySelectorAll('[data-d]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===S.disco));return d};
 document.querySelectorAll('[data-d]').forEach(b=>{const d=DISCOS.find(d=>d.id===b.dataset.d);C.pinta(b.firstChild,dibujo(tengo(d)?d.c:'#3a2c78'));b.onclick=()=>{if(!tengo(d)){Sonido.no();b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');return}Sonido.palanca();S.disco=d.id;C.guarda();Musica.disco(d.id);act()}});act();
 let a=0;const f=()=>{const c=$('gD');if(!c)return clearInterval(giro);a+=.22;C.pinta(c,dibujo(DISCOS.find(d=>d.id===S.disco).c,a,40))};clearInterval(giro);f();if(!Escenario.suave.matches)giro=setInterval(f,80)};
return{DISCOS,carga,abre,gana,dibujo}})();
