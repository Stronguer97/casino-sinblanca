/* Música tocada al vuelo, sin archivos. Cada disco de la gramola es un estilo: compás, acordes y forma de tocar.
   Las melodías se improvisan sobre la rueda de acordes, así que nunca se repiten igual. */
window.Musica=(()=>{
let ac,bus,filtro,ruido,reloj=0,sig=0,paso=0,vol=.5,quiere=false,sitio='sala',baja=1,mel=2,frase=[],N=60/104,estilo='salon',sal,limite,propio=null;
const mt=n=>440*2**((n-69)/12);
// [bajo, acorde sin fundamental, escala para la melodía]
const M7=[0,2,4,7,9,11],m7=[0,2,3,5,7,10],D7=[0,2,4,7,9,10],ac_=(r,t)=>({r,v:(t===M7?[4,7,11,14]:t===m7?[3,7,10,14]:[4,9,10,14]).map(x=>r+x),e:t.map(x=>r+x)});
const A=[ac_(38,m7),ac_(43,D7),ac_(36,M7),ac_(45,D7)],B=[ac_(41,M7),ac_(46,D7),ac_(40,m7),ac_(45,D7)],RUEDA=[...A,...A,...B,...A];
const montar=()=>{if(ac)return;ac=Sonido.ctx();bus=ac.createGain();bus.gain.value=0;filtro=ac.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=6500;filtro.connect(bus).connect(ac.destination);sal=filtro;limite=ac.createDynamicsCompressor();limite.threshold.value=-20;limite.ratio.value=8;limite.connect(filtro);
 ruido=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const voz=(f,t,d,v,w='sine',a=.006)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(sal);o.start(t);o.stop(t+d+.05)};
const golpe=(t,d,v,f,q=.8)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruido;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(sal);s.start(t,Math.random()*.2);s.stop(t+d+.02)};
const contrabajo=(n,t,v=.3)=>{voz(mt(n),t,N*.95,v,'triangle',.012);voz(mt(n),t,N*.8,v*.5);golpe(t,.02,.03,900)};
const piano=(ns,t,d,v)=>ns.forEach((n,i)=>{voz(mt(n+24),t+i*.008,d,v);voz(mt(n+24)*2.001,t+i*.008,d*.45,v*.22)});
const vibra=(n,t,v)=>{voz(mt(n),t,1.5,v);voz(mt(n)*4,t,.22,v*.28)};
const nuevaFrase=()=>{frase=[];if(Math.random()<.28)return;const n=3+Math.random()*4|0;let p=Math.random()*3|0;for(let i=0;i<n&&p<15;i++){frase.push(p);p+=[1,1,2,2,3][Math.random()*5|0]}};
// Un paso es una corchea. s es el balanceo: lo que dura la primera de cada dos
const de=(k,n,l)=>l[Math.floor(k/n)%l.length],elige=a=>a[Math.random()*a.length|0],baila=(n=12)=>mel=Math.max(0,Math.min(n-1,mel+elige([-2,-1,-1,1,1,2,3]))),nota=(c,o=24)=>c.e[mel%6]+o+12*(mel/6|0);
const BOSSA=[ac_(41,M7),ac_(41,M7),ac_(43,D7),ac_(43,D7),ac_(43,m7),ac_(36,D7),ac_(41,M7),ac_(36,D7)];
const tri=(r,m)=>({r,v:[r,r+(m?3:4),r+7],e:(m?[0,2,3,7,10,12]:[0,2,4,7,9,12]).map(x=>r+x)});
const NOCHE=[tri(33,1),tri(41),tri(36),tri(43)],CHIP=[tri(36),tri(43),tri(45,1),tri(41),tri(36),tri(43),tri(41),tri(43)],VALS=[tri(38,1),tri(43,1),tri(45),tri(38,1),tri(46),tri(43,1),tri(45),tri(38,1)],NANA=[tri(36),tri(45,1),tri(41),tri(43)],ANDA=[tri(45,1),tri(43),tri(41),tri(40)];
const ESTILO={
salon:{bpm:104,s:.64,toca(k,t){

 const compas=(k>>3)%RUEDA.length,c=RUEDA[compas],nx=RUEDA[(compas+1)%RUEDA.length],q=k%8,vuelta=(k/(8*RUEDA.length)|0)%4;
 if(q%2===0){const b=q/2,l=[c.r,c.r+(Math.random()<.5?7:4),c.r+(Math.random()<.5?9:7),nx.r+(Math.random()<.5?1:-1)];contrabajo(l[b],t,b?.24:.3)}
 if(q%2===0||q===3||q===7)golpe(t,q%4===2?.12:.07,q%4===2?.05:.028,7200,.5);
 if(q===2||q===6)golpe(t,.16,.035,2600,.6);
 if(q===0&&Math.random()<.75)piano(c.v,t,N*2.2,.036);if(q===3&&Math.random()<.65)piano(c.v,t,N*1.2,.03);if(q===6&&Math.random()<.2)piano(nx.v.map(n=>n-1),t,N*.5,.022);
 if(k%16===0){if(vuelta===3)frase=[];else nuevaFrase()}
 if(frase.includes(k%16)){mel=Math.max(0,Math.min(11,mel+[-2,-1,-1,1,1,2,3][Math.random()*7|0]));vibra(c.e[mel%6]+24+12*(mel/6|0),t,.06+Math.random()*.03)}}},
siesta:{bpm:128,s:.5,toca(k,t){const c=de(k,8,BOSSA),q=k%8,d=k%16;
 if(q===0||q===4)contrabajo(q?c.r+7:c.r,t,.26);if(q===3||q===7)contrabajo(q===3?c.r+7:c.r,t,.15);
 golpe(t,.05,q%2?.016:.026,6800,.6);if([0,3,6,10,13].includes(d))golpe(t,.035,.09,1700,4);
 if([0,3,6,9,12,14].includes(d))piano(c.v,t,N*.7,.026);
 if(k%32===0)nuevaFrase();if(frase.includes(d)&&k%32<24){baila();voz(mt(nota(c)),t,N*1.5,.06,'sine',.04);voz(mt(nota(c))*2,t,N,.009,'triangle',.05)}}},
medianoche:{bpm:108,s:.5,toca(k,t){const c=de(k,16,NOCHE),q=k%8,v=k/64|0;
 voz(mt(c.r+(q%4===3?12:0)),t,N*.42,.13,'sawtooth',.008);voz(mt(c.r-12),t,N*.45,.2,'triangle',.008);
 if(q%4===0){voz(95,t,.16,.42,'sine',.003);voz(52,t,.24,.34,'sine',.003)}if(q%4===2){golpe(t,.2,.13,1500,.5);golpe(t,.11,.05,5200,.5)}golpe(t+N*.25,.03,.03,8500);
 if(k%16===0)c.v.forEach(n=>{voz(mt(n+24),t,N*7.6,.022,'sawtooth',.5);voz(mt(n+24)*1.006,t,N*7.6,.018,'sawtooth',.5)});
 if(v%2)for(const h of[0,.25])voz(mt([...c.v,c.r+12][(k*2+h*4)%4]+36),t+N*h,N*.32,.03,'square');
 if(k%32===0)nuevaFrase();if(frase.includes(k%16)&&v%4>1){baila(9);voz(mt(nota(c,36)),t,N*1.4,.035,'sawtooth',.03)}}},
recreativa:{bpm:148,s:.5,toca(k,t){const c=de(k,8,CHIP),q=k%8;
 voz(mt(c.r+(q%2?12:0)),t,N*.4,.24,'triangle',.003);if(q%4===2)golpe(t,.09,.09,2600,.5);golpe(t,.022,.04,9000);
 for(const h of[0,.167,.334])voz(mt(c.v[Math.round(h*6)]+24),t+N*h,N*.16,.014,'square',.002);
 if(k%32===0){this.f=Array.from({length:16},()=>Math.random()<.7?elige([0,1,2,3,3,4,5]):-1)}const m=(this.f??=[])[k%16];if(m>=0)voz(mt(c.e[m]+36),t,N*.44,.045,'square',.002)}},
vals:{bpm:148,s:.5,toca(k,t){const c=de(k,6,VALS),q=k%6;
 if(q===0)contrabajo((k/6|0)%2?c.r+7:c.r,t,.3);if(q===2||q===4){c.v.forEach(n=>voz(mt(n+24),t,N*.55,.035,'triangle',.01));golpe(t,.04,.015,5000)}
 if(k%12===0)frase=elige([[0,4,6,8,10],[0,2,4,6],[0,6,10],[0,3,4,6,8]]);if(frase.includes(k%12)){baila();const f=mt(nota(c,36));voz(f,t,1.2,.07);voz(f*3,t,.3,.014);voz(f*5.1,t,.08,.012)}}},
luna:{bpm:66,s:.5,toca(k,t){const c=de(k,12,NANA),q=k%6;
 if(k%12===0){voz(mt(c.r),t,N*5.8,.2,'sine',.6);c.v.forEach(n=>voz(mt(n+24),t,N*6,.035,'sine',1))}
 const a=[0,1,2,3,2,1][q],f=mt([...c.v,c.r+12][a]+36);voz(f,t,1.8,.04);voz(f*4,t,.15,.006);
 if([0,3,5].includes(q)&&Math.random()<.6){baila(9);const g=mt(nota(c,48));voz(g,t,2.4,.035);voz(g,t+N*.75,1.6,.012)}}},
rumba:{bpm:112,s:.5,toca(k,t){const c=de(k,8,ANDA),q=k%8;
 if(q===0||q===3||q===6)contrabajo(q===6?c.r+7:c.r,t,.28);
 const p=(a,v)=>{golpe(a,.035,v,1900,1.5);golpe(a+.012,.03,v*.6,2600,1.5)};if(q===2||q===6)p(t,.17);if(q===3||q===5||q===7)p(t,.07);p(t+N*.25,.02);
 if([0,2,3,5,6].includes(q))[...c.v,c.r+12].forEach((n,i)=>voz(mt(n+24),t+(q%2?3-i:i)*.011,N*.5,.045,'triangle',.003));
 if(k%32===0)nuevaFrase();if(frase.includes(k%16)){baila();const f=nota(c,36);voz(mt(f),t,.4,.075,'triangle',.003);if(Math.random()<.35){voz(mt(f+1),t+N*.17,.12,.05,'triangle',.003);voz(mt(f),t+N*.33,.25,.05,'triangle',.003)}}}}};
/* Canciones cargadas: un MIDI se toca con los instrumentos de la casa y un audio suena tal cual, los dos por el mismo filtro de cada sala */
const largo=(f,t,d,v,w,a)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(a,d*.5));g.gain.setValueAtTime(v,t+Math.max(d*.7,Math.min(a,d*.5)));g.gain.linearRampToValueAtTime(.0001,t+d+.08);o.connect(g).connect(sal);o.start(t);o.stop(t+d+.1)};
const TAMBOR=(n,t,v)=>{if(n===35||n===36){voz(95,t,.16,.4*v,'sine',.003);voz(52,t,.24,.32*v,'sine',.003)}else if(n>=37&&n<=40)golpe(t,.17,.2*v,1700,.5);else if([41,43,45,47,48,50].includes(n))voz(80+(n-41)*11,t,.25,.28*v,'sine',.003);else if([42,44].includes(n))golpe(t,.04,.06*v,8500);else if([46,49,51,52,53,55,57,59].includes(n))golpe(t,n===46?.2:.4,.06*v,7200,.5);else golpe(t,.05,.09*v,3000,2)};
const notaMidi=([,d,n,v,i],t)=>{if(i<0)return TAMBOR(n,t,v);const f=mt(n);d=Math.min(d,8);v*=v;
 if(i<8){voz(f,t,Math.max(.5,Math.min(3,d*1.3+.3)),.13*v,'triangle',.004);voz(f*2.001,t,.4,.03*v)}else if(i<16){voz(f,t,1.5,.13*v);voz(f*4,t,.2,.03*v)}
 else if(i<24){largo(f,t,d,.05*v,'sine',.01);largo(f*2,t,d,.025*v,'sine',.01)}else if(i<32)voz(f,t,Math.max(.35,Math.min(2,d*1.2)),.14*v,'triangle',.003);
 else if(i<40){voz(f,t,Math.max(.3,Math.min(2,d*1.1)),.26*v,'triangle',.01);voz(f,t,.4,.1*v)}else if(i<56)largo(f,t,d,.045*v,i<48?'sawtooth':'triangle',.09);
 else if(i<72)largo(f,t,d,.045*v,'sawtooth',.03);else if(i<80){largo(f,t,d,.1*v,'sine',.04);largo(f*2,t,d,.012*v,'triangle',.04)}else if(i<88)largo(f,t,d,.04*v,'square',.01);
 else voz(f,t,Math.max(.4,Math.min(3,d+.2)),.11*v,'triangle',.02)};
const tocaMidi=()=>{const p=propio,l=p.midi.l,ya=ac.currentTime;if(p.t0===undefined||p.t0+(l[p.i]?.[0]??p.midi.fin)<ya)p.t0=ya+.1-(l[p.i]?.[0]??p.midi.fin);sal=limite;try{while(p.i<l.length&&p.t0+l[p.i][0]<ya+.45){notaMidi(l[p.i],Math.max(ya,p.t0+l[p.i][0]));p.i++}}finally{sal=filtro}if(p.i>=l.length&&ya>p.t0+p.midi.fin+1.2){p.i=0;p.t0=ya+.1}};
const enchufa=()=>{const p=propio;if(!p?.audio||p.el||!ac)return;p.url=URL.createObjectURL(p.audio);p.el=new Audio(p.url);p.el.loop=true;p.g=ac.createGain();p.g.gain.value=.5;p.n=ac.createMediaElementSource(p.el);p.n.connect(p.g).connect(filtro)};
const suelta=()=>{const p=propio;propio=null;if(p?.el){p.el.pause();p.el.removeAttribute('src');p.n.disconnect();p.g.disconnect();URL.revokeObjectURL(p.url)}};
const audio=()=>{const p=propio;if(!p?.audio)return;enchufa();if(!p.el)return;if(reloj&&!document.hidden){if(p.el.paused)p.el.play().catch(()=>{})}else p.el.pause()};
const bucle=()=>{if(ac.state!=='running')return;if(propio){if(propio.midi)tocaMidi();else if(propio.el?.paused)audio();return}if(sig<ac.currentTime)sig=ac.currentTime+.08;while(sig<ac.currentTime+.45){const e=ESTILO[estilo];e.toca(paso,sig);sig+=N*(paso%2?1-e.s:e.s);paso++}};
const ajusta=()=>{if(!ac)return;const v=quiere&&Sonido.si&&vol>0;bus.gain.setTargetAtTime(v?vol*1.7*baja*(sitio==='entrada'?.55:sitio==='sueno'?.5:1):0,ac.currentTime,.25);filtro.frequency.setTargetAtTime(sitio==='entrada'?480:sitio==='sueno'?700:sitio==='sotano'?1300:sitio==='miau'?3600:sitio==='patio'?4600:sitio==='galeria'?2100:sitio==='vip'?2600:sitio==='socios'?3000:sitio==='feria'?5600:sitio==='azotea'?5200:6500,ac.currentTime,.35);
 if(v&&!reloj)reloj=setInterval(bucle,120);if(!v&&reloj){clearInterval(reloj);reloj=0}audio()};
// El navegador solo deja sonar tras el primer toque. En segundo plano se calla todo.
const despierta=()=>{if(!quiere||document.hidden)return;try{montar();if(ac.state!=='running')ac.resume().then(ajusta).catch(()=>{});ajusta()}catch{}};
addEventListener('pointerdown',despierta,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;audio();if(document.hidden)ac.suspend();else ac.resume().catch(()=>{})});
return{
 empezar(){quiere=true;despierta()},
 en(s){sitio=s;ajusta()},
 // Cambia de disco: entra por el principio
 disco(id){if(!ESTILO[id]||id===estilo&&!propio)return;suelta();estilo=id;N=60/ESTILO[id].bpm;paso=0;frase=[];mel=2;if(ac)sig=ac.currentTime+.45},
 // Una canción cargada: {midi:{l,fin}} o {audio:Blob}
 propia(p){suelta();propio={...p,i:0};if(ac)ajusta()},get _propio(){return propio},
 get suena_(){return estilo},ESTILO,
 conecta(d){bus?.connect(d)},
 volumen(v){vol=v;ajusta()},
 // Se aparta un momento para que luzca un premio
 aparta(s=2.5){baja=.3;ajusta();clearTimeout(this.r);this.r=setTimeout(()=>{baja=1;ajusta()},s*1000)},
 ajusta,get suena(){return!!reloj},
 _prueba(c,compases=16,id='salon'){estilo=id;const e=ESTILO[id];N=60/e.bpm;ac=c;bus=c.createGain();filtro=c.createBiquadFilter();filtro.frequency.value=6500;filtro.connect(bus).connect(c.destination);sal=filtro;bus.gain.value=.85;ruido=c.createBuffer(1,c.sampleRate/2,c.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;let t=.05;for(let k=0;k<compases*8;k++){e.toca(k,t);t+=N*(k%2?1-e.s:e.s)}return t}
}})();
