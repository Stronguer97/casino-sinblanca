/* Sonidos hechos al vuelo, sin archivos: un bus con algo de sala y un limitador para que nada sature. */
window.Sonido=(()=>{
let ac,bus,sala,ruido;
const api={si:true,ctx(){montar();return ac}};
const montar=(c)=>{if(ac&&!c)return;const A=window.AudioContext||window.webkitAudioContext;ac=c||new A();
 const lim=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.12;
 bus=ac.createGain();bus.gain.value=2.6;bus.connect(lim).connect(ac.destination);
 const n=ac.sampleRate*1.1|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}
 const eco=ac.createConvolver();eco.buffer=ir;sala=ac.createGain();sala.gain.value=.16;sala.connect(eco).connect(bus);
 ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const env=(t,v,a,d,moja)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(bus);if(moja)g.connect(sala);return g};
const nota=(f,t,d,v,o={})=>{const q=ac.createOscillator();q.type=o.w||'sine';q.frequency.setValueAtTime(f,t);if(o.f)q.frequency.exponentialRampToValueAtTime(o.f,t+(o.en||d));q.connect(env(t,v,o.a||.004,d,o.eco??1));q.start(t);q.stop(t+d+.1)};
const soplo=(t,d,v,f0,f1,o={})=>{const q=ac.createBufferSource(),b=ac.createBiquadFilter();q.buffer=ruido;q.loop=true;b.type=o.w||'bandpass';b.Q.value=o.q||1;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);q.connect(b).connect(env(t,v,o.a||.003,d,o.eco??1));q.start(t,Math.random()*.5);q.stop(t+d+.2)};
// Campanita: fundamental y dos parciales
const campana=(f,t,v=.12,d=.7)=>{nota(f,t,d,v);nota(f*2.01,t,d*.5,v*.35);nota(f*3.02,t,d*.25,v*.16)};
const S={
 // clac de botón grande de recreativa
 toque(t){nota(230,t,.07,.4,{f:120,eco:0});soplo(t,.025,.22,3200,1800,{eco:0});campana(880,t+.02,.035,.18)},
 cerrar(t){nota(200,t,.08,.3,{f:95,eco:0});soplo(t,.02,.14,1800,900,{eco:0})},
 encender(t){soplo(t,.05,.1,2400,900);nota(118,t,.35,.05,{w:'sawtooth',eco:0});campana(1319,t+.03,.03,.3)},
 bombilla(t){campana(1568+Math.random()*500,t,.03,.12)},
 entrar(t){nota(110,t,.22,.45,{f:55});soplo(t+.02,.9,.16,300,2600,{q:.7,a:.35});[523,659,784,1047,1319].forEach((f,i)=>campana(f,t+.1+i*.075,.1,.7));[523,784,1047,1568].forEach(f=>campana(f,t+.62,.06,1.3))},
 aviso(t){campana(784,t,.09,.4);campana(1175,t+.11,.1,.6)},
 miau(t,alto){const f=alto?640:430,q=ac.createOscillator(),b=ac.createBiquadFilter(),c=ac.createBiquadFilter();q.type='sawtooth';q.frequency.setValueAtTime(f*.82,t);q.frequency.linearRampToValueAtTime(f*1.25,t+.12);q.frequency.linearRampToValueAtTime(f*.78,t+.46);b.type='bandpass';b.Q.value=3.5;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1900,t+.16);b.frequency.linearRampToValueAtTime(800,t+.46);c.type='lowpass';c.frequency.value=3200;q.connect(b).connect(c).connect(env(t,.4,.06,.42,1));q.start(t);q.stop(t+.7)},
 ronroneo(t){for(let i=0;i<18;i++)soplo(t+i*.042,.03,.55+.2*Math.sin(i/5),170,120,{q:1.5,a:.008,eco:0})}
};
for(const k in S)api[k]=(x,espera=0)=>{if(!api.si)return;try{montar();const va=()=>S[k](ac.currentTime+.005+espera,x);if(ac.state==='running')va();else ac.resume().then(()=>{if(k!=='bombilla'&&k!=='encender')va()})}catch{}};
api.prueba=(c)=>{montar(c);return S};
return api})();
