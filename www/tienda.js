/* La tienda: barajas, tapetes y fichas para las mesas. Se pagan con bigotes y se ven en blackjack, ruleta y póker.
   Un diseño nuevo es una entrada en BARAJA, TAPETE o FICHA. Lo puesto y lo comprado se guarda en S.mesa. */
window.Tienda=(()=>{
const $=i=>document.getElementById(i),D=$('dlg'),W=44,H=62;let C,S,V=null;
const mezcla=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,0)).join(''),claro=(c,k=.4)=>mezcla(c,'#ffffff',k),oscuro=(c,k=.35)=>mezcla(c,'#0b0722',k);
const azar=(s=9)=>()=>(s=s*16807%2147483647)/2147483647;
const marco=(a,b)=>{R(2,2,40,58,a);R(3,3,38,56,b);R(4,4,36,54,a)};

/* ---------- Barajas ----------
   d: el dorso, en 44 x 62. papel, borde y tinta (picas, corazones, diamantes, tréboles) son del anverso. */
const BARAJA={
casa:{n:'La de la casa',p:0,d(){R(2,2,40,58,'#8a1a5a');for(let y=2;y<60;y++)for(let x=2;x<42;x++)if((x+y)%8===0||(x-y+80)%8===0)px(x,y,'#c0407a');E(21.5,30.5,12,12,'#ffd23f');E(21.5,30.5,11,11,'#5a1040');T.drawImage(Gatos.sobre(Gatos.lienzo(34,40),()=>cara(3,6,ISA)),5,9)}},
sardinas:{n:'Lata de sardinas',p:60,d(){marco('#e8305a','#ffd23f');for(let j=0;j<5;j++){const y=11+j*10,q=j%2,X=x=>q?43-x:x;E(X(20),y,11,3.4,'#8ac0d8');E(X(20),y-1,10,1.8,'#d8f0fa');P([[X(30),y],[X(37),y-4],[X(37),y+4]],'#5a98b8');px(X(12),y-1,'#0b0722');R(Math.min(X(15),X(15)),y-2,1,4,'#5a98b8')}}},
luna:{n:'Medianoche',p:90,d(){marco('#141a4a','#8a9aff');const r=azar(5);for(let i=0;i<34;i++)px(5+r()*34,5+r()*52,r()>.7?'#ffe98a':'#8a9aff');E(21,25,10,10,'#ffe98a');E(25,22,8.5,8.5,'#141a4a');for(const[x,y]of[[29,17],[33,30],[11,42]]){R(x-2,y,5,1,'#fff');R(x,y-2,1,5,'#fff')}P([[4,58],[4,50],[12,46],[20,51],[30,44],[40,50],[40,58]],'#0a0c2c');E(30,43,3,2.5,'#0a0c2c');P([[27,43],[27,38],[30,41]],'#0a0c2c');P([[33,43],[33,38],[30,41]],'#0a0c2c')}},
azulejo:{n:'Azulejo',p:120,d(){R(2,2,40,58,'#f4f8ff');for(let j=0;j<3;j++)for(let i=0;i<2;i++){const x=2+i*20,y=1+j*20;P([[x+10,y+1],[x+19,y+10],[x+10,y+19],[x+1,y+10]],'#2a6ad8');P([[x+10,y+4],[x+16,y+10],[x+10,y+16],[x+4,y+10]],'#f4f8ff');E(x+9.5,y+9.5,3,3,'#ffb83a');px(x+9,y+9,'#e8501a');for(const[a,b]of[[0,0],[18,0],[0,18],[18,18]])E(x+a+.5,y+b+.5,2.5,2.5,'#1a4aa8')}R(2,2,40,1,'#1a4aa8');R(2,59,40,1,'#1a4aa8')}},
antigua:{n:'Del desván',p:150,papel:'#ecd8a8',borde:'#a8804a',tinta:['#4a2a14','#a8321a','#a8321a','#4a2a14'],d(){R(2,2,40,58,'#d8b878');marco('#7a4a24','#d8b878');for(let a=0;a<6.28;a+=.05){const q=8+Math.sin(a*6)*4;px(21.5+Math.cos(a)*q*1.3,30.5+Math.sin(a)*q*1.3,'#ecd8a8')}E(21.5,30.5,5,5,'#ecd8a8');E(21.5,31.500,2.6,2,'#7a4a24');for(const x of[17,20,23,26])E(x,27.5,.9,1,'#7a4a24');for(const y of[11,50])for(let x=9;x<36;x+=4)R(x,y,2,1,'#ecd8a8')}},
neon:{n:'Neón',p:240,papel:'#140a30',borde:'#a24bff',tinta:['#4fe3ec','#ff5aa8','#ffb04a','#6cf09a'],d(){R(2,2,40,58,'#0d0628');for(let y=34;y<60;y+=5)R(2,y,40,1,'#5a2a9a');for(let i=-5;i<6;i++)for(let y=34;y<60;y++)px(21.5+i*(3+(y-34)*.42),y,'#5a2a9a');E(21.5,22,12,12,'#ff4f8b');E(21.5,20,11,9,'#ff8a5a');for(let y=22;y<34;y+=3)R(8,y,28,1,'#0d0628');R(2,34,40,1,'#4fe3ec');R(2,2,40,1,'#4fe3ec');R(2,59,40,1,'#ff4f8b')}},
mia:{n:'La tuya',p:320,rey:1,d(){marco('#2a7a6a','#ffd23f');for(let y=6;y<57;y+=6)for(let x=6+(y%12?0:3);x<40;x+=6)px(x,y,'#5ac0a0');E(21.5,31,15,15,'#ffd23f');E(21.5,31,14,14,'#17483f');T.save();T.beginPath();T.ellipse(21.5,31,14,14,0,0,7);T.rect(4,14,36,17);T.clip();T.drawImage(Gatos.foto(yo(),'f'),0,13);T.restore()}},
queso:{n:'Queso curado',p:100,papel:'#fff6d8',borde:'#e8b030',d(){marco('#ffc83a','#fff0a0');for(const[x,y,q]of[[13,14,5],[31,11,3],[27,25,6],[10,33,4],[32,42,4.5],[17,48,6],[8,22,2],[36,54,2],[20,36,2]]){E(x,y,q,q,'#d88a1a');E(x+.6,y+.8,q-1,q-1,'#f0a828')}T.drawImage(Dibujos.simbolo('raton'),9,30,26,26)}},
circo:{n:'La planta loca',p:170,papel:'#fff4f8',borde:'#ff5a9a',tinta:['#5a1a90','#e8305a','#ff8a2a','#1f8a8a'],d(){for(let i=0;i<16;i++){const a=i/16*6.283;P([[21.5,24],[21.5+Math.cos(a)*60,24+Math.sin(a)*60],[21.5+Math.cos(a+.393)*60,24+Math.sin(a+.393)*60]],i%2?'#ffe9c8':'#e8305a')}const o='#ffd23f';R(0,0,1,62,k0);R(43,0,1,62,k0);R(0,0,44,1,k0);R(0,61,44,1,k0);R(2,2,40,1,o);R(2,59,40,1,o);R(2,2,1,58,o);R(41,2,1,58,o);E(21.5,24,9,9,o);E(21.5,24,8,8,'#5a1a90');P([[21.5,17],[23.5,22],[28,22],[24.5,25],[26,30],[21.5,27],[17,30],[18.5,25],[15,22],[19.500,22]],'#fff');P([[6,58],[37,58],[34,46],[9,46]],'#5a1a90');for(let i=0;i<5;i++)E(11+i*5.3,52,1.500,1.500,['#ffd23f','#4fe3ec'][i%2])}},
carpas:{n:'Estanque de carpas',p:280,papel:'#f4fbff',borde:'#2a8a9a',tinta:['#14405a','#e8502a','#e8502a','#14405a'],d(){marco('#0f5a72','#7ae0e0');const r=azar(21);for(let i=0;i<9;i++){const x=10+r()*24,y=7+r()*48;for(let k=0;k<30;k++)px(x+Math.cos(k*.21)*5,y+Math.sin(k*.21)*2,'#1f7a90')}const pez=(x,y,a,c,d)=>{T.save();T.translate(x,y);T.rotate(a);P([[-9,0],[-15,-5],[-13,0],[-15,5]],d);E(0,0,10,4.4,c);E(3,-1,4,2.500,d);E(-4,1,3,2,d);P([[1,3],[-3,8],[-4,4]],c);P([[1,-3],[-3,-8],[-4,-4]],c);R(7,-2,1,1,'#0b0722');R(7,2,1,1,'#0b0722');T.restore()};pez(19,20,-1,'#fff','#ff6a2a');pez(25,43,2.2,'#ffb03a','#fff');E(34,12,5,3.500,'#2fa868');P([[34,12],[40,10],[40,14]],'#0f5a72');E(9,51,4,3,'#2fa868');E(10,49,1.700,1.500,'#ff9ac0')}},
oro:{n:'Veinticuatro quilates',p:600,papel:'#fff0b8',borde:'#e8a020',tinta:['#5a3008','#c8201a','#c8201a','#5a3008'],d(){grad(2,2,40,58,['#fff6c0','#ffd23f','#e8a020','#ffd23f','#c8781a']);for(let i=0;i<16;i++){const a=i/16*6.28;P([[21.5,30.5],[21.5+Math.cos(a)*34,30.5+Math.sin(a)*34],[21.5+Math.cos(a+.18)*34,30.5+Math.sin(a+.18)*34]],i%2?'#fff0a0':'#f0b030')}R(2,2,40,2,'#fff6c0');R(2,58,40,2,'#a85a10');E(21.5,31,12,12,'#a85a10');E(21.5,30.5,11,11,'#ffe98a');P([[13,36],[12,24],[17,29],[21.5,21],[26,29],[31,24],[30,36]],'#c8701e');R(14,37,16,2,'#c8701e');E(21.5,32,1.6,1.6,'#e8305a')}}};
const k0='#ff5a9a',yo=()=>S.gato||{de:'isa'};

/* ---------- Tapetes ----------
   c: color base, l: la línea de la mesa, d(w,h): el dibujo, que tiene que valer para cualquier tamaño. */
const TAPETE={
casa:{n:'El de la casa',p:0,c:'#1a8a5c',l:'#ffd23f'},
azul:{n:'Azul marino',p:40,c:'#2258b0',l:'#a8dcff'},
vino:{n:'Vino tinto',p:40,c:'#98204a',l:'#ffd23f'},
rombos:{n:'Jersey de rombos',p:90,c:'#5a3098',l:'#ffb0e0',d(w,h){for(let y=-20;y<h+20;y+=40)for(let x=-20;x<w+20;x+=28){P([[x+14,y],[x+28,y+20],[x+14,y+40],[x,y+20]],'#6e40b0')}for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((Math.abs((x+6)%28-14)*20/14+Math.abs(y%40-20)|0)===20&&(x+y)%3)px(x,y,'#9a70d8')}},
huellas:{n:'Huellas',p:110,c:'#b85a24',l:'#ffe98a',d(w,h){for(let j=0,y=8;y<h+10;y+=22,j++)for(let x=j%2*14+6;x<w+10;x+=28){const k='#d0763a';E(x,y+3,3.6,3,k);for(const[a,b]of[[-4.5,-1],[-1.700,-4],[1.700,-4],[4.5,-1]])E(x+a,y+b,1.4,1.700,k)}}},
moqueta:{n:'Moqueta de hotel',p:140,c:'#17265c',l:'#ffd23f',d(w,h){const r=azar(31);for(let i=0;i<w*h/520;i++){const x=r()*w,y=r()*h,k=['#ff5a9a','#3ad0d8','#ffc83a','#8a5ae8'][i%4],a=r()*6.28;if(i%3===0)for(let t=0;t<14;t++)R(x+Math.cos(a)*t+Math.sin(t*.9)*2*Math.sin(a),y+Math.sin(a)*t-Math.sin(t*.9)*2*Math.cos(a),2,2,k);else if(i%3===1)P([[x,y-4],[x+5,y+4],[x-5,y+3]],k);else{E(x,y,4,4,k);E(x,y,2.2,2.2,'#17265c')}}}},
cesped:{n:'Césped de estadio',p:80,c:'#2c8a3c',l:'#ffffff',d(w,h){for(let y=0;y<h;y+=32)R(0,y,w,16,'#349a46');const r=azar(12);for(let i=0;i<w*h/60;i++)R(r()*w,r()*h,1,2,'#58b85a');for(let i=0;i<w*h/2200;i++){const x=r()*w|0,y=r()*h|0;R(x-1,y,3,1,'#fff');R(x,y-1,1,3,'#fff');px(x,y,'#ffd23f')}}},
picnic:{n:'Mantel de cuadros',p:120,c:'#c82a42',l:'#fff6e0',d(w,h){for(let y=0;y<h;y+=20)for(let x=0;x<w;x+=20){R(x,y,10,10,'#e87a86');R(x+10,y+10,10,10,'#a81c34')}}},
mar:{n:'Alta mar',p:190,c:'#12608a',l:'#c8f4ff',d(w,h){for(let j=0,y=6;y<h+8;y+=12,j++)for(let x=0;x<w;x++){const o=Math.abs(((x+j*9)%24)-12)/3;px(x,y+o,'#2a88b0');if((x+j*9)%24>8&&(x+j*9)%24<16)px(x,y+o-1,'#7ad0e8')}const r=azar(8);for(let i=0;i<w*h/2600;i++){const x=r()*w,y=r()*h;E(x,y,4,2,'#ff9a4a');P([[x-3,y],[x-7,y-3],[x-7,y+3]],'#ff9a4a')}}},
deco:{n:'Carbón y oro',p:220,c:'#221c3c',l:'#ffd23f',d(w,h){for(let j=0,y=0;y<h+24;y+=12,j++)for(let x=j%2*12-12;x<w+24;x+=24){for(const q of[12,8,4])for(let a=3.14;a<6.29;a+=.05)px(x+Math.cos(a)*q,y+Math.sin(a)*q,q===12?'#8a6a28':'#54421e')}}},
galaxia:{n:'Galaxia',p:300,c:'#1c1250',l:'#8af0ff',d(w,h){const r=azar(77);for(let i=0;i<w*h/900;i++){const x=r()*w,y=r()*h,k=['#3a1a80','#5a2090','#22307e','#7a2a8a'][i%4];for(let j=0;j<60;j++){const a=r()*6.28,q=r()*r()*26;px(x+Math.cos(a)*q*1.5,y+Math.sin(a)*q,k)}}for(let i=0;i<w*h/110;i++)px(r()*w,r()*h,['#fff','#b8a8ff','#ffe0a0','#8ad8ff'][i%4]);for(let i=0;i<w*h/3600;i++){const x=r()*w|0,y=r()*h|0;R(x-2,y,5,1,'#fff');R(x,y-2,1,5,'#fff')}}}};
const tela=(k,w,h,aro)=>Gatos.sobre(Gatos.lienzo(w,h),()=>{const t=TAPETE[k],r=azar(9);R(0,0,w,h,t.c);t.d?.(w,h);for(let i=0;i<w*h*.07;i++){T.globalAlpha=.09;px(r()*w,r()*h,r()>.5?'#ffffff':'#000000')}T.globalAlpha=1;if(aro)for(let a=0;a<6.283;a+=.003){px(w/2+Math.cos(a)*w*.42,h/2+Math.sin(a)*h*.42,t.l);px(w/2+Math.cos(a)*w*.415,h/2+Math.sin(a)*h*.415,oscuro(t.l,.2))}});
// El tapete puesto en la mesa: se lleva cada punto de la pantalla a la tela y se multiplica por la luz de arte/<mesa>.html
const enMesa=(k,luz,m)=>{const w=520,h=1000,tx=tela(k,200,200,1).getContext('2d').getImageData(0,0,200,200),src=new Uint32Array(tx.data.buffer),c=Gatos.lienzo(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),o=new Uint32Array(im.data.buffer);
 for(let y=280;y<h;y++)for(let x=0;x<w;x++){const q=m[6]*x+m[7]*y+m[8],u=(m[0]*x+m[1]*y+m[2])/q|0,v=(m[3]*x+m[4]*y+m[5])/q|0;if(u>=0&&v>=0&&u<200&&v<200)o[y*w+x]=src[v*200+u]}g.putImageData(im,0,0);
 const f=Gatos.lienzo(luz.width,luz.height),z=f.getContext('2d');z.imageSmoothingEnabled=false;z.drawImage(c,0,0,f.width,f.height);z.globalCompositeOperation='multiply';z.drawImage(luz,0,0);z.globalCompositeOperation='destination-in';z.drawImage(luz,0,0);return f};

/* ---------- Fichas ----------
   f(c): de frente, en 15 x 15. l(c): el canto para los montones, [color, marcas, tapa]. */
const osc=c=>c==='#1a1230';
const base=(c,m='#fff')=>{E(7,7,6,6,c);for(const[a,b]of[[-1,-6],[-1,5],[-6,-1],[5,-1]])R(7+a,7+b,2,2,m)};
const FICHA={
casa:{n:'Las de siempre',p:0,f(c){base(c);E(7,7,3,3,'#fff');E(7,7,2,2,c)},l:c=>[c,'#fff','#fff']},
estrella:{n:'Estrellas',p:50,f(c){base(c,'#ffd23f');P([[7.5,2],[9,6],[13,6],[10,8.700],[11,13],[7.5,10],[4,13],[5,8.700],[2,6],[6,6]],'#ffe98a')},l:c=>[c,'#ffd23f','#ffe98a']},
huella:{n:'Huellas',p:80,f(c){base(c,claro(c));E(7,7,4.4,4.4,'#fff6e0');E(7,8,2,1.6,c);for(const[x,y]of[[4,6],[6,4],[8,4],[10,6]])px(x,y,c)},l:c=>[c,claro(c),'#fff6e0']},
sardina:{n:'Latitas',p:110,f(c){E(7,7,6,6,'#c8d0e4');E(7,7,5,5,c);E(6,7,3,1.700,'#e8f4ff');P([[9,7],[12,5],[12,10]],'#e8f4ff');px(4,6,'#0b0722');R(3,2,4,1,'#fff')},l:c=>['#c8d0e4',c,c]},
rosquilla:{n:'Rosquillas',p:150,f(c){const g=osc(c)?'#6a3a20':c;E(7,7,6,6,'#e8a860');E(7,6.5,5.2,5,g);E(7,6,4,3,claro(g,.18));for(const[x,y,k]of[[4,4,'#fff'],[9,3,'#ffe04a'],[11,6,'#fff'],[3,8,'#ffe04a'],[9,10,'#fff'],[5,11,'#4fe3ec'],[6,3,'#4fe3ec']])px(x,y,k);E(7,7,1.500,1.500,'#5a2a14')},l:c=>['#e8a860',osc(c)?'#6a3a20':c,osc(c)?'#6a3a20':c]},
queso:{n:'Quesitos',p:130,f(c){const k=osc(c)?'#8a5ad0':c;E(7,7,6,6,k);P([[2,9],[12,3],[12,10],[3,12]],'#ffd23f');P([[2,9],[12,3],[12,5],[3,10.500]],'#fff0a0');E(6,10,1.200,1,'#d88a1a');E(10,8,1.200,1.200,'#d88a1a')},l:c=>{const k=osc(c)?'#8a5ad0':c;return[k,'#ffd23f','#fff0a0']}},
dado:{n:'Dados',p:170,f(c){P([[2,1],[13,1],[14,2],[14,13],[13,14],[2,14],[1,13],[1,2]],c);R(2,1,11,1,claro(c,.5));R(2,13,11,1,oscuro(c,.4));for(const[x,y]of[[3,3],[10,3],[3,10],[10,10]])E(x+.5,y+.5,1.200,1.200,'#fff')},l:c=>[c,'#fff',claro(c,.2)]},
gato:{n:'Con orejas',p:190,f(c){P([[1,7],[2,0],[7,4]],c);P([[14,7],[12.500,0],[8,4]],c);px(3,3,'#ff9ab8');px(11,3,'#ff9ab8');E(7,8,6,5,c);E(5,6,2.5,1,claro(c,.25));R(4,7,2,2,'#ffe04a');R(9,7,2,2,'#ffe04a');px(5,7,'#0b0722');px(9,7,'#0b0722');R(7,10,1,1,'#ff9ab8')},l:c=>[c,'#ffe04a',claro(c,.25)]},
neon:{n:'De neón',p:240,f(c){const k=osc(c)?'#dfe4fa':c;E(7,7,6,6,k);E(7,7,5,5,'#140a30');E(7,7,3.4,3.4,claro(k,.35));E(7,7,2.5,2.5,'#140a30');for(const[a,b]of[[7,0],[7,14],[0,7],[14,7]])px(a,b,'#fff')},l:c=>['#1c1040',osc(c)?'#dfe4fa':c,osc(c)?'#dfe4fa':c]},
gema:{n:'Piedras preciosas',p:420,f(c){const o=osc(c)?'#4a4468':c;P([[4,1],[11,1],[14,4],[14,11],[11,14],[4,14],[1,11],[1,4]],o);P([[4,1],[11,1],[9.500,5],[5.500,5]],claro(o,.65));P([[1,4],[4,1],[5.500,5],[5,6]],claro(o,.4));P([[1,4],[5,5.500],[5,9.500],[1,11]],claro(o,.2));P([[4,14],[11,14],[9.500,10],[5.500,10]],oscuro(o,.35));P([[14,4],[14,11],[10,9.500],[10,5.500]],oscuro(o,.18));R(5,5,5,5,claro(o,.12));R(5,5,2,2,'#fff');px(11,3,'#fff')},l:c=>{const o=osc(c)?'#4a4468':c;return[o,claro(o,.6),claro(o,.45)]}}};

/* ---------- Lo puesto ---------- */
const TIPO={dor:['Barajas',BARAJA],tap:['Tapetes',TAPETE],fic:['Fichas',FICHA]};
const carga=c=>{C=c;S=c.S;const m=S.mesa&&typeof S.mesa==='object'?S.mesa:{};S.mesa={...m,tiene:Array.isArray(m.tiene)?m.tiene:[]};for(const t in TIPO)if(!TIPO[t][1][m[t]])S.mesa[t]='casa'};
const suyo=(t,k)=>k==='casa'||S.mesa.tiene.includes(t+'-'+k),puesto=t=>S?S.mesa[t]:'casa';
const pone=(t,k)=>{S.mesa[t]=k;C.guarda();C.estilo(t)};

/* ---------- La ventana ---------- */
let tab='dor';
const muestra=(m)=>Gatos.sobre(Gatos.lienzo(170,92),()=>{T.drawImage(tela(m.tap,170,92),0,0);const l=TAPETE[m.tap].l;for(let a=0;a<6.283;a+=.004)px(85+Math.cos(a)*112,96+Math.sin(a)*84,l);const c=(k,x,y,r)=>{T.save();T.translate(x,y);T.rotate(r);R(-20,-28,44,62,'#00000050');T.drawImage(k,-22,-31);T.restore()};
 c(Cartas.dorso(m.dor),32,50,-.14);c(Cartas.dibujo(12+13,m.dor),74,49,-.03);c(Cartas.dibujo(0,m.dor),104,51,.1);
 [['#e8305a',137,80,5],['#2f6fe0',150,66,3]].forEach(([k,x,y,n])=>{for(let i=0;i<n;i++)T.drawImage(Dibujos.canto(k,m.fic),x-17,y-6-i*5)});T.drawImage(Dibujos.ficha('#a24bff',m.fic),129,14);T.drawImage(Dibujos.ficha('#e8a020',m.fic),147,22)});
const mini=(t,k)=>t==='dor'?Cartas.dorso(k):t==='tap'?Gatos.sobre(Gatos.lienzo(48,40),()=>{T.drawImage(tela(k,48,40),0,0);R(0,33,48,1,TAPETE[k].l)}):Gatos.sobre(Gatos.lienzo(28,26),()=>{T.drawImage(Dibujos.ficha('#e8305a',k),0,0);T.drawImage(Dibujos.ficha('#2f6fe0',k),12,10)});
const abre=t=>{if(t)tab=t;let pr=null;const act=()=>({...S.mesa,...pr});
 C.ventana(`<h2 id="dt">La tienda</h2><div class="pega"><canvas id="tV" class="muestra" role="img" aria-label="Así queda tu mesa"></canvas><div class="tabs">${Object.entries(TIPO).map(([k,v])=>`<button data-tab="${k}">${v[0]}</button>`).join('')}</div><button class="px verde" id="tC" hidden></button><p id="tA" class="nota" role="status"></p></div><div id="tL" class="ropa cosas"></div>`);
 const di=x=>$('tA').textContent=x;
 const ve=()=>{const m=act(),c=$('tC');C.pinta($('tV'),muestra(m));c.hidden=!pr;if(pr){const k=pr[tab],p=TIPO[tab][1][k].p;c.innerHTML=`Comprar por ${C.BI(p)}`}
  D.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  $('tL').innerHTML=Object.entries(TIPO[tab][1]).map(([k,o])=>`<button data-o="${k}" aria-pressed="${m[tab]===k}"><canvas class="${tab}"></canvas>${o.n}${suyo(tab,k)?`<span class="pr si">${S.mesa[tab]===k?'Puesto':'Tuyo'}</span>`:`<span class="pr"><canvas data-bi></canvas>${o.p}</span>`}</button>`).join('');
  D.querySelectorAll('[data-bi]').forEach(x=>C.pinta(x,C.bigote()));
  D.querySelectorAll('[data-o]').forEach(b=>{const k=b.dataset.o;C.pinta(b.firstChild,mini(tab,k));b.onclick=()=>{const y=D.scrollTop;if(suyo(tab,k)){pr=null;pone(tab,k);suena(tab);di('')}else{pr={[tab]:k};Sonido.marimba(784);di('Así quedaría.')}ve();D.scrollTop=y}})};
 D.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;pr=null;Sonido.toque();di('');ve();D.scrollTop=0});
 $('tC').onclick=()=>{const k=pr?.[tab],o=k&&TIPO[tab][1][k];if(!o||suyo(tab,k))return;const r=Banco.paga(o.p,o.n);if(r){Sonido.no();const b=$('tC');b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra');return di(r==='saldo'?'No llega el saldo de tu tarjeta.':'Tu tarjeta ha llegado al límite de hoy.')}
  S.mesa.tiene.push(tab+'-'+k);pr=null;pone(tab,k);Sonido.caja();setTimeout(()=>suena(tab),180);C.vibrar([20,40,60]);C.bigotes(1);di(`${o.n}: ya es tuyo y está puesto.`);ve()};
 ve()};
const suena=t=>t==='dor'?(Sonido.carta(),Sonido.carta(1)):t==='tap'?Sonido.prenda():Sonido.cascada(6);
return{carga,abre,puesto,BARAJA,TAPETE,FICHA,tela,enMesa}})();
