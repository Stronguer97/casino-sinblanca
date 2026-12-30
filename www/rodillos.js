/* Rodillos que comparten las tragaperras de Bar Paco y Neón: giran, frenan con rebote y resaltan casillas. */
window.Rodillos=(()=>{
const mod=(a,b)=>((a%b)+b)%b,{nitida,suave}=Escenario;
// cajas: [x,y,ancho,alto] de cada rodillo; tiras: índices de dibujo; dib: lienzos de 28x28
const crea=({en,cajas,filas,tiras,dib,fondo,esc=2,sombra=0x1a0c34,fuerza=1,tic=0,para})=>{
 const tex=dib.map(nitida),mov=dib.map(s=>{const c=Gatos.lienzo(28,44),g=c.getContext('2d');g.globalAlpha=.16;for(let i=0;i<13;i++)g.drawImage(s,0,2+i);return nitida(c)}),n=cajas.length,pos=Array(n).fill(0),giros=Array(n).fill(null);let t=0,hot=new Set(),apaga=false,velo=-1;
 const rod=cajas.map((r,i)=>{const c=new PIXI.Container();c.position.set(r[0],r[1]);en.addChild(c);const mk=new PIXI.Graphics().rect(0,0,r[2],r[3]).fill(0xffffff);c.addChild(mk);c.mask=mk;c.addChild(new PIXI.Graphics().rect(0,0,r[2],r[3]).fill(fondo));const h=r[3]/filas;
  const s=Array.from({length:filas+2},()=>{const o=new PIXI.Container(),ho=new PIXI.Graphics().rect(-r[2]/2,-h/2,r[2],h).fill(0xffe27a),q=new PIXI.Sprite(tex[0]);ho.alpha=0;q.anchor.set(.5);o.addChild(ho,q);o.x=r[2]/2;c.addChild(o);return{o,q,ho}});
  const so=new PIXI.Graphics();[[0,.5],[7,.3],[14,.15],[21,.06]].forEach(([y,a])=>so.rect(0,y,r[2],7).rect(0,r[3]-y-7,r[2],7).fill({color:sombra,alpha:a*fuerza}));c.addChild(so);const ve=new PIXI.Graphics().rect(0,0,r[2],r[3]).fill(sombra);ve.alpha=0;c.addChild(ve);return{c,s,h,r,ve,bote:9}});
 return{pos,rod,mod,
  gira:(i,stop,seg,vueltas,dir=1)=>new Promise(done=>{const L=tiras[i].length,a=mod(pos[i],L);giros[i]={a,dist:dir*vueltas*L+(dir>0?mod(a-stop,L):-mod(stop-a,L)),stop,seg:suave.matches?.2:seg,t:0,ult:a,done}}),
  // Un solo paso hacia abajo
  baja:i=>new Promise(done=>{const L=tiras[i].length,a=pos[i];giros[i]={a,dist:1,stop:mod(a-1,L),seg:.24,t:0,ult:a,done}}),
  corre(){giros.forEach((g,i)=>{if(g&&!g.corta){g.corta=1;g.seg=Math.min(g.seg,Math.max(.26,g.t+.18+i*.05))}})},
  pon(p){p.forEach((x,i)=>pos[i]=x)},get gira_(){return giros.some(Boolean)},
  marca(l=[],ap=false){hot=new Set(l);apaga=ap},tension(i){velo=i},
  centro:(c,f)=>[rod[c].r[0]+rod[c].r[2]/2,rod[c].r[1]+rod[c].h*(f+.5)],
  paso(dt){t+=dt;const q=suave.matches;giros.forEach((g,i)=>{if(!g)return;g.t+=dt;const k=Math.min(1,g.t/g.seg),s=1.15,u=k-1,e=k<1?1+(s+1)*u**3+s*u*u:1,p=g.a-g.dist*Math.min(e,1.02);g.v=dt?Math.abs(p-pos[i])/dt:0;pos[i]=p;if(Math.abs(g.ult-p)>=1.5){g.ult=p;if(i===n-1||!giros[i+1])Sonido.tic(0,i+tic)}if(k>=1){pos[i]=g.stop;giros[i]=null;rod[i].bote=0;para?.(i);g.done()}});
   rod.forEach((r,i)=>{const p=pos[i],b=Math.floor(p),fr=p-b,g=giros[i],rap=g&&g.v>16,L=tiras[i].length;r.bote+=dt;const bo=q||r.bote>.35?0:Math.sin(r.bote*26)*Math.exp(-r.bote*13)*5;
    r.s.forEach((s,j)=>{const f=j-1,id=tiras[i][mod(b+f,L)];s.q.texture=rap?mov[id]:tex[id];s.o.y=(f-fr+.5)*r.h+bo;const on=!g&&hot.has(i+','+f);s.q.scale.set(esc*(on&&!q?1+Math.sin(t*9)*.07:1));s.q.rotation=on&&!q?Math.sin(t*7+i)*.07:0;s.q.alpha=apaga&&!on?.35:1;s.ho.alpha=on?.3+.2*Math.sin(t*8):0});r.ve.alpha+=((velo>0&&i<velo?.3:0)-r.ve.alpha)*Math.min(1,dt*8)})}}};
return{crea,mod}})();
