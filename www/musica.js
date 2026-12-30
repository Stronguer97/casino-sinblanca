/* Jazz suave de salón tocado al vuelo: contrabajo, escobillas, piano eléctrico y vibráfono.
   La melodía se improvisa sobre la rueda de acordes, así que nunca se repite igual. */
window.Musica=(()=>{
let ac,bus,filtro,ruido,reloj=0,sig=0,paso=0,vol=.5,quiere=false,sitio='sala',baja=1,mel=2,frase=[];
const BPM=104,N=60/BPM,mt=n=>440*2**((n-69)/12);
// [bajo, acorde sin fundamental, escala para la melodía]
const M7=[0,2,4,7,9,11],m7=[0,2,3,5,7,10],D7=[0,2,4,7,9,10],ac_=(r,t)=>({r,v:(t===M7?[4,7,11,14]:t===m7?[3,7,10,14]:[4,9,10,14]).map(x=>r+x),e:t.map(x=>r+x)});
const A=[ac_(38,m7),ac_(43,D7),ac_(36,M7),ac_(45,D7)],B=[ac_(41,M7),ac_(46,D7),ac_(40,m7),ac_(45,D7)],RUEDA=[...A,...A,...B,...A];
const montar=()=>{if(ac)return;ac=Sonido.ctx();bus=ac.createGain();bus.gain.value=0;filtro=ac.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=6500;filtro.connect(bus).connect(ac.destination);
 ruido=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const voz=(f,t,d,v,w='sine',a=.006)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(filtro);o.start(t);o.stop(t+d+.05)};
const golpe=(t,d,v,f,q=.8)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruido;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(filtro);s.start(t,Math.random()*.2);s.stop(t+d+.02)};
const contrabajo=(n,t,v=.3)=>{voz(mt(n),t,N*.95,v,'triangle',.012);voz(mt(n),t,N*.8,v*.5);golpe(t,.02,.03,900)};
const piano=(ns,t,d,v)=>ns.forEach((n,i)=>{voz(mt(n+24),t+i*.008,d,v);voz(mt(n+24)*2.001,t+i*.008,d*.45,v*.22)});
const vibra=(n,t,v)=>{voz(mt(n),t,1.5,v);voz(mt(n)*4,t,.22,v*.28)};
const nuevaFrase=()=>{frase=[];if(Math.random()<.28)return;const n=3+Math.random()*4|0;let p=Math.random()*3|0;for(let i=0;i<n&&p<15;i++){frase.push(p);p+=[1,1,2,2,3][Math.random()*5|0]}};
// Un paso es una corchea; las pares van con el balanceo del swing
const toca=(k,t)=>{
 const compas=(k>>3)%RUEDA.length,c=RUEDA[compas],nx=RUEDA[(compas+1)%RUEDA.length],q=k%8,vuelta=(k/(8*RUEDA.length)|0)%4;
 if(q%2===0){const b=q/2,l=[c.r,c.r+(Math.random()<.5?7:4),c.r+(Math.random()<.5?9:7),nx.r+(Math.random()<.5?1:-1)];contrabajo(l[b],t,b?.24:.3)}
 if(q%2===0||q===3||q===7)golpe(t,q%4===2?.12:.07,q%4===2?.05:.028,7200,.5);
 if(q===2||q===6)golpe(t,.16,.035,2600,.6);
 if(q===0&&Math.random()<.75)piano(c.v,t,N*2.2,.036);if(q===3&&Math.random()<.65)piano(c.v,t,N*1.2,.03);if(q===6&&Math.random()<.2)piano(nx.v.map(n=>n-1),t,N*.5,.022);
 if(k%16===0){if(vuelta===3)frase=[];else nuevaFrase()}
 if(frase.includes(k%16)){mel=Math.max(0,Math.min(11,mel+[-2,-1,-1,1,1,2,3][Math.random()*7|0]));vibra(c.e[mel%6]+24+12*(mel/6|0),t,.06+Math.random()*.03)}
};
const bucle=()=>{if(ac.state!=='running')return;if(sig<ac.currentTime)sig=ac.currentTime+.08;while(sig<ac.currentTime+.45){toca(paso,sig);sig+=paso%2?N*.36:N*.64;paso++}};
const ajusta=()=>{if(!ac)return;const v=quiere&&Sonido.si&&vol>0;bus.gain.setTargetAtTime(v?vol*1.7*baja*(sitio==='entrada'?.55:sitio==='sueno'?.5:1):0,ac.currentTime,.25);filtro.frequency.setTargetAtTime(sitio==='entrada'?480:sitio==='sueno'?700:sitio==='sotano'?1300:sitio==='miau'?3600:6500,ac.currentTime,.35);
 if(v&&!reloj)reloj=setInterval(bucle,120);if(!v&&reloj){clearInterval(reloj);reloj=0}};
// El navegador solo deja sonar tras el primer toque. En segundo plano se calla todo.
const despierta=()=>{if(!quiere||document.hidden)return;try{montar();if(ac.state!=='running')ac.resume().then(ajusta).catch(()=>{});ajusta()}catch{}};
addEventListener('pointerdown',despierta,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else ac.resume().catch(()=>{})});
return{
 empezar(){quiere=true;despierta()},
 en(s){sitio=s;ajusta()},
 volumen(v){vol=v;ajusta()},
 // Se aparta un momento para que luzca un premio
 aparta(s=2.5){baja=.3;ajusta();clearTimeout(this.r);this.r=setTimeout(()=>{baja=1;ajusta()},s*1000)},
 ajusta,get suena(){return!!reloj},
 _prueba(c,compases=16){ac=c;bus=c.createGain();filtro=c.createBiquadFilter();filtro.frequency.value=6500;filtro.connect(bus).connect(c.destination);bus.gain.value=.85;ruido=c.createBuffer(1,c.sampleRate/2,c.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;let t=.05;for(let k=0;k<compases*8;k++){toca(k,t);t+=k%2?N*.36:N*.64}return t}
}})();
