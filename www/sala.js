/* El casino por dentro: los mapas por los que anda tu gato.
   Las medidas van en metros: x a lo ancho (0 es el pasillo) y z hacia la calle. Cada mapa se dibuja en arte/<mapa>.html.
   Para ampliar: añadir el mueble en arte/, su CHOQUE y su LUGAR. */
window.Sala=(()=>{
const{azar,lim,ease,luz,pon,nitida,suave}=Escenario;
const MAPA={sala:{lugar:[
 {id:'miau',n:'Miau',que:'Jugar',x:-8.1,z:3.4,mira:'e',m:['miau1'],alto:2.9},
 {id:'miau',n:'Miau',que:'Jugar',x:-5.7,z:3.4,mira:'e',m:['miau2'],alto:2.9,otra:1},
 {id:'recepcion',n:'Recepción',que:'Comprar fichas',x:6.2,z:21.6,mira:'e',m:['recepcion','casilleros'],alto:1.4,fz:20.2},
 {id:'vestidor',n:'Vestidor',que:'Cambiarme',x:-6.2,z:19.5,mira:'e',m:['vestidor','perchero','sombreros'],alto:3,fz:18.1},
 {id:'paco',n:'Bar Paco',que:'Jugar',x:-3.1,z:3.4,mira:'e',m:['bar'],alto:2.9},
 {id:'neon',n:'Neón',que:'Jugar',x:3.1,z:3.4,mira:'e',m:['neon'],alto:2.9},
 {id:'blackjack',n:'Blackjack',que:'Jugar',x:-6.2,z:13.6,mira:'e',m:['blackjack'],alto:1.2},
 {id:'ruleta',n:'Ruleta',que:'Jugar',x:6.2,z:13.6,mira:'e',m:['ruleta'],alto:1.2},
 {id:'barra',n:'Barra',que:'Pedir algo',x:7.4,z:4,mira:'e',m:['barra','botellas'],alto:1.3},
 {id:'cajero',n:'Cajero',que:'Abrir el banco',x:8.9,z:23.6,mira:'e',m:['cajero'],alto:2.1},
 {id:'suerte',n:'Gato de la suerte',que:'Acariciar',x:-1.75,z:12.2,mira:'d',fx:0,fz:11.9,m:['suerte'],alto:3.6},
 {id:'gramola',n:'Gramola',que:'Elegir música',x:-8.95,z:23.6,mira:'e',m:['gramola'],alto:2.3},
 {id:'ascensor',n:'Ascensor',que:'Subir en ascensor',x:-8.85,z:16.65,mira:'e',m:['ascensor'],alto:2.5},
 {id:'quiosco',n:'Rasca y gana',que:'Comprar un rasca',x:8.9,z:16.35,mira:'e',m:['quiosco'],alto:2.7},
 {id:'tienda',n:'La tienda',que:'Ver la tienda',x:-5.4,z:8.75,mira:'e',m:['tienda'],alto:2.7,fz:7.500},
 {id:'torneos',n:'Torneos',que:'Ver los torneos',x:5.4,z:8.75,mira:'e',m:['torneos'],alto:2.7,fz:7.500},
 {id:'arbol',n:'Árbol de Navidad',que:'Buscar tu regalo',x:3,z:23.6,mira:'e',m:['arbol'],alto:3.6,oculto:1},
 {id:'calabazas',n:'Calabazas',que:'¿Truco o trato?',x:3,z:23.2,mira:'e',m:['calabazas'],alto:1.2,oculto:1},
 {id:'jardin',n:'Jardín',que:'Salir al jardín',x:0,z:1.3,mira:'e',alto:2.9,caja:[-1.4,0,1.4,.6]},
 {id:'trampilla',n:'Escalera secreta',que:'Bajar',x:0,z:14.95,mira:'e',m:['trampilla'],alto:.6,oculto:1},
 {id:'calle',n:'La calle',que:'Salir',x:0,z:25.4,mira:'f',alto:.4,fz:25.9,caja:[-1.7,25.7,1.7,27]}],
 // Rectángulos por los que no se pasa: x0, z0, x1, z1
 choque:[[-9.1,0,-2,2.9],[-7,7,-3.8,8.05],[3.9,7,6.9,8.05],[8.2,14.7,9.7,15.65],[-9.65,14.85,-8,15.95],[2.1,0,4.2,2.9],[5.1,0,10,3.4],[-8.200,10.2,-4.2,12.9],[4.4,10.2,8,12.9],[-1.25,10.6,1.25,12.6],[3.6,17.4,8.8,20.8],[-8.6,17.6,-3.8,18.3],[8.35,22.2,9.6,23.05],[-9.6,22.1,-8.3,22.9],[-9.5,20,-7.4,20.6],[-4.95,19.9,-3.3,20.7],
 [-9.7,7,-8.4,9.500],[8.4,7,9.7,9.5],...[[-9.3,4.4],[9.3,5],[-2.6,24.9],[2.6,24.9],[-9.3,24.8],[9.3,24.8],[-1.9,6.6],[1.9,6.6],[-1.9,17],[1.9,17]].map(([x,z])=>[x-.3,z-.25,x+.3,z+.25])],
 lx:9.65,z0:.75,z1:25.7,
 sofas:[{x:-9,z:9.9,a:-8.95,b:8.5},{x:9,z:9.9,a:8.95,b:8.5}],
 luces:g=>({farol:[[-1.9,6.6],[1.9,6.6],[-1.9,17],[1.9,17]].flatMap(([x,z])=>[g('255,214,150',x,z,2.55,110,110,.6),g('255,170,90',x,z+.3,0,230,150,.2)]),
  pant:[[-8.1,'255,190,110'],[-5.7,'255,190,110'],[-3.1,'255,110,110'],[3.1,'130,120,255']].map(([x,c])=>g(c,x,1.75,1.5,130,120,.38)),
  neon:[g('255,80,150',0,0,3.75,360,120,.5),g('80,220,240',7.4,.3,2.3,230,120,.28),g('190,130,255',-6.2,17.9,1.6,260,190,.22),g('255,200,120',6.2,20.3,1.5,330,190,.22),g('255,200,120',0,11.6,1.6,200,200,.28),g('80,220,240',8.95,23,1.4,130,120,.32),g('255,150,90',-8.95,23,1.5,170,150,.34)]})},
sotano:{lugar:[
 {id:'subir',n:'Escalera',que:'Subir',x:-4.4,z:2.5,mira:'e',m:['escalera'],alto:2.4},
 {id:'rota',n:'Máquina rota',que:'Dar un golpe',x:0,z:2.5,mira:'e',m:['rota'],alto:3},
 {id:'puesto',n:'Trastos de Don Chisme',que:'Curiosear',x:3.9,z:7.2,mira:'e',m:['puesto'],alto:1.3},
 {id:'barriles',n:'Barriles',que:'Olisquear',x:3.9,z:2.4,mira:'e',m:['barriles'],alto:2.2},
 {id:'cajas',n:'Cajas',que:'Rebuscar',x:-3.9,z:8.3,mira:'i',m:['cajas'],alto:1.8}],
 choque:[[-5.4,0,-3.4,1.9],[-1,0,1,1.8],[3.3,0,6,1.4],[4.7,1.3,6,2.45],[-1.45,5,1.45,7.05],[2.35,4.8,5.6,6.5],[-6,8.8,-3.55,10]],lx:5.65,z0:.75,z1:10.6,
 luces:g=>({farol:[g('255,220,150',0,6,3,170,150,.7),g('255,190,110',0,6.4,0,460,300,.24)],pant:[],neon:[g('0,0,0',0,0,0,1,1,0),g('255,120,80',-4.4,1,1.500,220,220,.2),g('120,130,255',4.4,1,1.500,220,200,.16)]})},
patio:{lugar:[
 {id:'adentro',n:'El casino',que:'Entrar al casino',x:0,z:15.3,mira:'f',alto:.4,fz:15.9,caja:[-1.4,15.7,1.4,17]},
 {id:'fuente',n:'Fuente',que:'Pescar',x:0,z:9.5,mira:'e',m:['fuente'],alto:2.4,fz:8},
 {id:'garra',n:'La garra',que:'Probar suerte',x:-5.4,z:3.4,mira:'e',m:['garra'],alto:2.9},
 {id:'dardos',n:'Dardos',que:'Lanzar dardos',x:5.4,z:3,mira:'e',m:['dardos'],alto:2.9}],
 choque:[[-2.1,5.9,2.1,8.1],[-1.55,5.1,1.55,8.85],[-6.4,1.4,-4.4,2.85],[3.9,.5,6.9,1.3],[6.2,3.7,7.2,4.7],[-7.1,10.4,-6.2,12.4],...[[-1.7,3.2],[1.7,3.2],[-1.8,13],[1.8,13]].map(([x,z])=>[x-.25,z-.2,x+.25,z+.2]),...[[-7,7],[7,8],[7,12.5],[-4.4,14.3],[4.6,14.4],[-3,1.3],[3,1.3]].map(([x,z])=>[x-.55,z-.15,x+.55,z+.2])],lx:7.55,z0:.7,z1:15.7,polvo:[0xe8ff80,0xb8ff90,0xfff2a0],
 luces:g=>({farol:[[-1.7,3.2],[1.7,3.2],[-1.8,13],[1.8,13]].flatMap(([x,z])=>[g('255,226,170',x,z,2.35,120,120,.65),g('255,190,110',x,z+.3,0,230,150,.2)]),pant:[g('255,110,180',-5.4,2.8,1.5,170,170,.32)],neon:[g('0,0,0',0,0,0,1,1,0),g('90,200,255',0,7,1,330,260,.26),g('255,180,90',5.4,1.1,1.7,190,150,.24)]})},
galeria:{lugar:[
 {id:'bajar',n:'Ascensor',que:'Coger el ascensor',x:0,z:9.25,mira:'f',alto:.4,fz:9.6,caja:[-1.2,9.5,1.2,10.6]},
 {id:'vitrina',n:'Vitrina',que:'Ver los trofeos',x:-3.75,z:1.6,mira:'e',m:['vitrina'],alto:2.7,fz:.6},
 {id:'fama',n:'Pared de la fama',que:'Ver mis jugadas',x:0,z:1.3,mira:'e',m:['fama'],alto:3.2,fz:.2},
 {id:'estante',n:'Peluches',que:'Saludar a los peluches',x:3.75,z:1.600,mira:'e',m:['estante'],alto:3,fz:.4},
 {id:'estatua',n:'Tu estatua',que:'Admirarla',x:0,z:6.5,mira:'e',m:['pedestal'],alto:3,fz:4.7},
 {id:'banco',n:'Banco',que:'Echarme un rato',x:-4.6,z:7.7,mira:'e',m:['banco0'],alto:.9,fz:6.7},
 {id:'banco2',n:'Otro banco',que:'Echarme un rato',x:4.6,z:7.7,mira:'e',m:['banco1'],alto:.9,fz:6.7,otra:1}],
 choque:[[-5.05,0,-2.45,.95],[2.5,0,5,.85],[-1.1,3.6,1.1,5.8],[-2.1,3.6,-1.7,5.8],[1.7,3.6,2.1,5.8],[-5.7,6.2,-3.5,7.15],[3.5,6.2,5.7,7.15],[-5.75,8.8,-4.85,9.2],[4.85,8.8,5.75,9.2]],lx:5.6,z0:.75,z1:9.6,polvo:[0xfff0c0,0xffffff,0xffd880],
 luces:g=>({farol:[g('255,220,150',0,4.8,1.600,260,240,.3),g('255,230,170',-1.45,.2,3.17,110,110,.5),g('255,230,170',0,.2,3.17,130,120,.5),g('255,230,170',1.45,.2,3.17,110,110,.5)],pant:[g('110,180,255',-3.75,.9,1.400,220,190,.28)],neon:[g('0,0,0',0,0,0,1,1,0),g('255,150,210',3.75,.9,1.600,200,180,.2)]})},
azotea:{lugar:[
 {id:'bajar',n:'Ascensor',que:'Coger el ascensor',x:0,z:10.2,mira:'f',alto:.4,fz:10.6,caja:[-1.3,10.5,1.3,11.6]},
 {id:'telescopio',n:'Telescopio',que:'Mirar el cielo',x:-4.8,z:3,mira:'e',m:['telescopio'],alto:2,fz:2},
 {id:'hamaca',n:'Hamaca',que:'Tumbarme',x:5,z:4.8,mira:'e',m:['hamaca'],alto:1.700,fz:3.7},
 {id:'mesa_dj',n:'Mesa de mezclas',que:'Pinchar un disco',x:0,z:3.4,mira:'e',m:['mesa_dj'],alto:1.700,fz:2.2},
 {id:'pista',n:'Pista de baile',que:'Bailar',x:0,z:6.8,mira:'f',alto:.6,fz:4.3}],
 choque:[[-5.3,1.3,-4.3,2.3],[3.5,3,6.500,4.15],[-1.3,1.6,1.3,2.6],[-2.8,.6,-1.8,1.4],[1.8,.6,2.8,1.4],[-6.2,7.5,-3.8,8.5]],lx:6.6,z0:1,z1:10.5,polvo:[0xffffff,0xc8d8ff,0xffe9c0],
 luces:g=>({farol:[g('255,214,150',-4,0,2.4,260,120,.22),g('255,214,150',4,0,2.4,260,120,.22),g('255,190,110',-5,8,1,200,160,.24)],pant:[g('255,90,190',-1.2,5.6,0,240,170,.34),g('90,220,255',1.2,7.4,0,240,170,.34),g('255,220,90',1.4,5.4,0,200,150,.26)],neon:[g('0,0,0',0,0,0,1,1,0),g('190,130,255',0,2.2,1.4,300,170,.28)]})}};
Object.assign(MAPA,{vip:{lugar:[
 {id:'bajar',n:'Ascensor',que:'Coger el ascensor',x:0,z:9.25,mira:'f',alto:.4,fz:9.6,caja:[-1.2,9.5,1.2,10.6]},
 {id:'poker',n:'Póker',que:'Jugar',x:0,z:7.3,mira:'e',m:['poker'],alto:1.3,fz:5},
 {id:'chimenea',n:'Chimenea',que:'Calentarme las patas',x:0,z:1.900,mira:'e',m:['chimenea'],alto:2.3,fz:.6},
 {id:'cuadro',n:'Retrato',que:'Mirar el cuadro',x:-4,z:1.4,mira:'e',m:['cuadro'],alto:3,fz:0},
 {id:'carrito',n:'Carrito',que:'Servirme algo',x:4.4,z:3,mira:'e',m:['carrito'],alto:1.900,fz:1.7},
 {id:'sillon',n:'Sillón',que:'Echarme un rato',x:-4.8,z:9.2,mira:'e',m:['sillon'],alto:1.600,fz:7.6}],
 choque:[[-1.45,0,1.45,1],[3.45,1.2,5.4,2.2],[-2.55,3.6,2.55,6.6],[-3.3,4.7,3.3,5.5],[-5.75,7.2,-3.85,8.600],[4.7,8.3,6,8.900],[4.7,3.9,6,4.5]],lx:5.6,z0:.75,z1:9.6,polvo:[0xffb060,0xffd080,0xff8040],
 luces:g=>({farol:[g('255,190,110',0,5.1,1,420,300,.2),g('255,214,150',-2.1,.2,2.55,130,130,.5),g('255,214,150',2.1,.2,2.55,130,130,.5)],pant:[g('255,140,60',0,1.3,.4,260,200,.4)],neon:[g('0,0,0',0,0,0,1,1,0)]})}});
Object.assign(MAPA,{socios:{lugar:[
 {id:'bajar',n:'Ascensor',que:'Coger el ascensor',x:0,z:10.2,mira:'f',alto:.4,fz:10.6,caja:[-1.3,10.5,1.3,11.6]},
 {id:'blackjack_alta',n:'Blackjack de socios',que:'Jugar',x:-4.1,z:7.2,mira:'e',m:['mesa_bj'],alto:1.2},
 {id:'ruleta_alta',n:'Ruleta de socios',que:'Jugar',x:4.1,z:7.3,mira:'e',m:['mesa_ru'],alto:1.2},
 {id:'leche',n:'Fuente de leche',que:'Dar un lametón',x:0,z:5.4,mira:'e',m:['leche'],alto:2,fz:3.7},
 {id:'atril',n:'Libro de socios',que:'Ver mi carné',x:-5.7,z:2.1,mira:'e',m:['atril'],alto:1.300,fz:1.1},
 {id:'retrato',n:'Tu retrato',que:'Admirarlo',x:0,z:1.4,mira:'e',m:['retrato'],alto:3.5,fz:0},
 {id:'divan',n:'Diván',que:'Echarme un rato',x:-5.6,z:9.8,mira:'e',m:['divan'],alto:1.500,fz:8.3}],
 choque:[[-6.1,3.7,-2.1,6.6],[2.35,3.6,5.85,6.8],[-1.15,2.7,1.15,4.75],[-6.2,.6,-5.2,1.5],[-6.6,7.9,-4.6,9.3],[-4.1,1.1,-2.4,1.5],[2.4,1.1,4.1,1.5],[-6.7,2.8,-5.9,3.2],[5.9,2,6.7,2.4],[5.9,9.6,6.7,10],[-2.8,10,-2,10.4],[2,10,2.8,10.4]],lx:6.6,z0:.75,z1:10.6,polvo:[0xffe9a0,0xffffff,0xc8d8ff],
 luces:g=>({farol:[g('255,220,150',-4.1,5.2,1.1,330,260,.24),g('255,220,150',4.1,5.2,1.2,330,260,.24),g('255,220,150',0,.2,2.4,240,200,.26)],pant:[],neon:[g('0,0,0',0,0,0,1,1,0),g('230,240,255',0,3.7,1,220,190,.24)]})}});
Object.assign(MAPA,{feria:{lugar:[
 {id:'bajar',n:'Ascensor',que:'Coger el ascensor',x:0,z:13.2,mira:'f',alto:.4,fz:13.6,caja:[-1.3,13.5,1.3,14.6]},
 {id:'carreras',n:'Carreras',que:'Jugar',x:0,z:6.7,mira:'e',m:['pista'],alto:1.8,fz:4.3},
 {id:'plinko',n:'Plinko',que:'Jugar',x:-6.6,z:1.75,mira:'e',m:['plinko'],alto:3.8},
 {id:'dados',n:'Dados',que:'Jugar',x:0,z:10.7,mira:'e',m:['dados'],alto:1.4,fz:9},
 {id:'palomitas',n:'Palomitas',que:'Coger un puñado',x:6.7,z:3,mira:'e',m:['palomitas'],alto:2.9},
 {id:'puff',n:'Puf',que:'Echarme un rato',x:-6.6,z:12.6,mira:'e',m:['puff'],alto:1.3,fz:11.2}],
 choque:[[-4.1,2.45,4.1,6.2],[-8.1,0,-5.1,1.35],[-2.8,7.8,2.8,10.2],[5.8,1.3,7.6,2.5],[5.7,4.4,8.2,7.6],[-7.7,10.4,-5.5,12],[-7.9,6.6,-6.1,7.2],[-8.4,3.6,-8,4],[8,11,8.4,11.4],[-2.5,12.8,-2.1,13.2],[2.1,12.8,2.5,13.2]],lx:8.6,z0:.75,z1:13.6,polvo:[0xffd23f,0xff8ad0,0x6ae8ff],
 luces:g=>({farol:[g('255,220,150',0,4.3,1.6,480,320,.26),g('255,220,150',0,9,1.3,340,230,.24)],pant:[g('255,120,210',-6.6,1.2,2,230,240,.36),g('255,200,110',6.7,2.2,1.8,190,170,.36)],neon:[g('0,0,0',0,0,0,1,1,0),g('90,220,255',-7,7.2,1,150,150,.3)]})}});
// Los muebles y adornos que se ponen y se quitan suman aquí sus choques
for(const k in MAPA){MAPA[k].fijo=MAPA[k].choque;MAPA[k].cosas=[]}
const ENTRADA={sala:[0,22],patio:[0,15],sotano:[0,3.6],galeria:[0,9],azotea:[0,10],vip:[0,9],socios:[0,10],feria:[0,12.6]};
let Z=MAPA.sala,donde_='sala';const LUGAR=MAPA.sala.lugar,abiertos=()=>Z.lugar.filter(l=>!l.oculto),RADIO=.34;
const PERSONAL=[{de:'levi',x:-6.2,z:10,lleva:{cab:'chistera',cue:'pajarita',cue2:'chaleco'},di:['Siéntate. Hoy reparto yo.','Yo nunca voy de farol. Casi nunca.','El veintiuno es un número precioso.','El veintidós, en cambio, no me lo menciones.','¿Has visto los torneos? Yo ya tengo sitio para la copa.','Si te comes un as, vale uno. Si no, once.']},
 {de:'nami',x:6.2,z:10,lleva:{cue:'pajarita',cue2:'chaleco'},di:['Si la bola se mueve, la persigo. No lo puedo evitar.','La ruleta está recién engrasada.','Rojo. O negro. O verde.','En la planta loca hay ratones que corren. Con permiso. ¡CON PERMISO!','He contado los números. Hay treinta y siete. Y una miga.','Hoy he girado yo. Seis vueltas. Me retiro un rato.']},
 {de:'lumiere',x:6.2,z:19.2,lleva:{cue:'perlas'},di:['¡Bienvenido! Las fichas, aquí conmigo.','Aceptamos todas las tarjetas que no existen.','Aquí no se fía. Se confía, que es distinto.','Las de cien las plancho dos veces.','Si oyes un ruido en los casilleros, no es el ratón. Es la merienda.']},
 {de:'nobara',x:7.1,z:1.9,lleva:{cab:'flor',cue:'panuelo'},di:['¿Leche templada o del tiempo?','Lo he visto todo. Con un ojo me basta.','Invita la casa. La casa no paga.','El hielo es de ayer, pero está muy bien conservado.','Aquí lo que se dice se olvida. Lo que se debe, no.','Un cliente pidió agua. Lo echamos con educación.']}];
const FERIA=[[{de:'mio',pelo:'#58b888',marca:'rayas',ojos:'#ffd23f',lleva:{cab:'gorra',cue:'panuelo'}},4.7,3.4,['Yo no aconsejo. Pero hoy el tres ha desayunado fuerte.','La Abuela ganó en su día a un tren. Era de juguete.','¡Boletos, palomitas, emociones!']],
 [{de:'mio',pelo:'#e87ab0',marca:'calcetines',ojos:'#4fe3ec',lleva:{cab:'fiesta'}},-4.4,1.7,['El ovillo cae donde cae. Yo solo barro.','Doce clavos, doce sustos.','Una vez cayó en la esquina. Aún hablamos de ello.']],
 [{de:'mio',pelo:'#6a5a8a',marca:'peluche',ojos:'#5cf08a',lleva:{cue:'pajarita',cue2:'chaleco'}},0,7.45,['Sopla los dados. Trae suerte. O babas.','El siete es amigo hasta que deja de serlo.','Los dados no tienen memoria. Yo sí.']]];
const CRUPIER=[[{de:'mio',pelo:'#e8c090',marca:'calcetines',ojos:'#4fb8f0',lleva:{cue:'pajarita',cue2:'frac'}},-4.1,3.35,['Aquí las fichas pesan más. Cuidado con las patas.','Mi primo reparte abajo. Yo reparto mejor.','Tómese su tiempo. El mármol no se va a ningún sitio.']],
 [{de:'mio',pelo:'#8a8fb0',marca:'peluche',ojos:'#ffd23f',lleva:{cue:'perlas',cue2:'chaleco'}},4.1,3.25,['La rueda es de nogal. La bola, de caprichosa.','Diez mil a rojo. Qué elegancia.','No persigo la bola. Lo dejé.']]];
const CHISME={de:'mio',pelo:'#8a8fb0',marca:'rayas',ojos:'#ffd23f',lleva:{cab:'gangster',cara:'bigote',cue2:'gabardina'}};
let M,V={},t=0,W=390,A=844,esc=1,yo,gente=[],quien={de:'isa'},cam={x:0,z:22},palo=null,dedo=null,meta=null,cerca=null,avisa=()=>{},habla=()=>{},vibra=0,quieta=false,paseo=0;

/* ---------- Caminos ---------- */
const libre=(x,z,r=RADIO)=>Math.abs(x)<=Z.lx&&z>=Z.z0&&z<=Z.z1&&!Z.choque.some(([a,b,c,d])=>x>a-r&&x<c+r&&z>b-r&&z<d+r);
const CEL=.4,NX=49,NZ=64,aX=i=>-9.6+i*CEL,aZ=j=>.8+j*CEL;let malla;
const recto=(a,b)=>{const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.12);for(let i=1;i<=n;i++)if(!libre(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,RADIO-.02))return false;return true};
const celda=p=>{let m=1e9,k=-1;const ci=Math.round((p.x+9.6)/CEL),cj=Math.round((p.z-.8)/CEL);for(let r=0;r<16&&k<0;r++)for(let j=Math.max(0,cj-r);j<=Math.min(NZ-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(NX-1,ci+r);i++)if(malla[j*NX+i]){const d=Math.hypot(aX(i)-p.x,aZ(j)-p.z);if(d<m){m=d;k=j*NX+i}}return k};
// A* sobre la malla y luego se quitan las esquinas que sobran
const camino=(a,b)=>{const q0=libre(b.x,b.z);if(q0&&recto(a,b))return[b];const s=celda(a),e=celda(b);if(s<0||e<0)return[];
 const g=new Float32Array(NX*NZ).fill(1e9),de=new Int32Array(NX*NZ).fill(-1),ab=[s],f=new Float32Array(NX*NZ),h=k=>Math.hypot(k%NX-e%NX,(k/NX|0)-(e/NX|0));g[s]=0;f[s]=h(s);const ya=new Uint8Array(NX*NZ);
 while(ab.length){let mi=0;for(let i=1;i<ab.length;i++)if(f[ab[i]]<f[ab[mi]])mi=i;const k=ab.splice(mi,1)[0];if(k===e)break;if(ya[k])continue;ya[k]=1;const i=k%NX,j=k/NX|0;
  for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){const I=i+di,J=j+dj,n=J*NX+I;if((!di&&!dj)||I<0||J<0||I>=NX||J>=NZ||!malla[n]||ya[n]||(di&&dj&&(!malla[j*NX+I]||!malla[J*NX+i])))continue;const c=g[k]+Math.hypot(di,dj);if(c<g[n]){g[n]=c;f[n]=c+h(n);de[n]=k;ab.push(n)}}}
 if(e!==s&&de[e]<0)return[];const p=q0?[b]:[];for(let k=e;k!==s&&k>=0;k=de[k])p.unshift({x:aX(k%NX),z:aZ(k/NX|0)});
 const r=[];let o=a;for(let i=0;i<p.length;){let j=p.length-1;while(j>i&&!recto(o,p[j]))j--;r.push(p[j]);o=p[j];i=j+1}return r};

/* ---------- Gatos ---------- */
const enX=x=>M.x0+x*M.u,enY=z=>M.y0+z*M.sf*M.u;
const texturas=g=>{const s=nitida(Gatos.hoja(g)).source,o={};Gatos.VISTAS.forEach((v,j)=>o[v]=Array.from({length:Gatos.COLS},(_,i)=>new PIXI.Texture({source:s,frame:new PIXI.Rectangle(i*Gatos.W,j*Gatos.H,Gatos.W,Gatos.H)})));o.source=s;return o};
const crea=(g,x,z)=>{const c=new PIXI.Container(),s=new PIXI.Graphics().ellipse(0,0,19,8).fill({color:0x0a0418,alpha:.45}),q=new PIXI.Sprite();q.anchor.set(.5,51/54);c.addChild(s,q);V.cosas.addChild(c);const a={c,q,s,x,z,v:'f',and:0,ciego:azar(1,4),feliz:0,salto:9,ruta:[],vel:0,fase:azar(0,6),ras:0};viste(a,g);return a};
const viste=(a,g)=>{const v=a.tex;a.g=g;a.tex=texturas(g);a.tam=1.72*(Gatos.raza(g).tam||1);a.q.texture=a.tex[a.v][0];if(v)v.source.destroy()};
const mueve=(a,vx,vz,dt)=>{const x=a.x+vx*dt,z=a.z+vz*dt;let m=0;if(libre(x,a.z)){m+=Math.abs(x-a.x);a.x=x}if(libre(a.x,z)){m+=Math.abs(z-a.z);a.z=z}
 // si roza una esquina, resbala por el lado
 if(m<1e-4&&(vx||vz)){for(const k of[1,-1]){const X=a.x+k*Math.abs(vz)*dt*.7,Z=a.z+k*Math.abs(vx)*dt*.7;if(vz&&libre(X,a.z)&&libre(X+k*.25,a.z+Math.sign(vz)*.2)){a.x=X;m=1;break}if(vx&&libre(a.x,Z)&&libre(a.x+Math.sign(vx)*.2,Z+k*.25)){a.z=Z;m=1;break}}}
 if(Math.abs(vx)>Math.abs(vz)*1.15)a.v=vx>0?'d':'i';else if(vz)a.v=vz>0?'f':'e';return m>1e-5};
const sigue=(a,vel,dt)=>{const p=a.ruta[0];if(!p)return false;const dx=p.x-a.x,dz=p.z-a.z,d=Math.hypot(dx,dz);if(d<=vel*dt+.02){a.x=p.x;a.z=p.z;a.ruta.shift();return true}const m=mueve(a,dx/d*vel,dz/d*vel,dt);if(!m){a.ruta=[];a.atasco=1}return m};
const posa=(a,anda,dt,vel=0)=>{const c=suave.matches;a.vel+=((anda?1:0)-a.vel)*Math.min(1,dt*12);if(anda){const n=a.and;a.and+=dt*vel*1.55;if(a===yo&&Math.floor(n*2)!==Math.floor(a.and*2))Sonido.paso(Math.floor(a.and*2)%2)}
 a.ciego-=dt;if(a.ciego<-.13)a.ciego=azar(2,5);a.feliz=Math.max(0,a.feliz-dt);a.salto+=dt;
 const i=anda?Math.floor(a.and*4)%4:a.feliz>0?7:a.ciego<0?6:c?0:[4,0,5,0][Math.floor((t*1.7+a.fase)%4)];a.q.texture=a.tex[a.v][a.dur?6:i];
 const k=a.salto,b=c||k>.5?0:Math.sin(k/.5*Math.PI),ap=c||k>.8?0:Math.sin(k*17)*Math.exp(-k*6)*.13,bo=anda&&!c?Math.abs(Math.sin(a.and*Math.PI*2))*.035:c?0:Math.sin(t*2.3+a.fase)*.012;
 a.q.scale.set(a.tam*(1+ap-bo),a.tam*(1-ap+bo));a.q.y=-b*20;a.s.scale.set((a.tam/1.72)*(1-b*.3));a.c.position.set(enX(a.x),enY(a.z));a.c.zIndex=a.dur?a.z+1.6:a.z};

/* ---------- Escena ---------- */
const en=(z,f)=>{const a=[Z,malla,M];Z=z;malla=z.malla;M=z.m;try{return f()}finally{[Z,malla,M]=a}};
const mallar=z=>{z.malla??=new Uint8Array(NX*NZ);en(z,()=>{for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)malla[j*NX+i]=libre(aX(i),aZ(j))?1:0})};
// Un punto libre al que se puede llegar andando
const hueco=(id,cerca)=>en(MAPA[id],()=>{const[ex,ez]=ENTRADA[id],e={x:ex,z:ez};for(let i=0;i<200;i++){const p={x:azar(-Z.lx+.6,Z.lx-.6),z:azar(Z.z0+.6,Z.z1-1)};if(cerca&&donde_===id&&Math.hypot(p.x-yo.x,p.z-yo.z)>cerca||!libre(p.x,p.z,.55)||Z.lugar.some(l=>!l.oculto&&Math.hypot(l.x-p.x,l.z-p.z)<.8))continue;const f=camino(e,p).at(-1);if(f&&Math.hypot(f.x-p.x,f.z-p.z)<.4)return p}return e});
// Cosas sueltas que se cogen al pasar
const deja=({mapa,x,z,dib,al})=>{const m=MAPA[mapa],s=new PIXI.Sprite(nitida(dib));s.anchor.set(.5);s.scale.set(1.5);s.zIndex=z;m.v.cosas.addChild(s);const o={s,x,z,al,f:azar(0,6),b:0,quita(){const i=m.cosas.indexOf(o);if(i>=0){m.cosas.splice(i,1);s.destroy()}}};m.cosas.push(o);return o};
const pasoCosas=dt=>{for(const o of[...Z.cosas]){const q=suave.matches;o.s.position.set(enX(o.x),enY(o.z)-13-(q?0:Math.sin(t*3+o.f)*3));if((o.b-=dt)<0){o.b=azar(.7,1.4);chispas(o.s.x,o.s.y,3,o.z)}if(!quieta&&Math.hypot(yo.x-o.x,yo.z-o.z)<.8){chispas(enX(o.x),enY(o.z)-15,14,o.z);yo.feliz=1.2;yo.salto=0;o.quita();o.al()}}};
// Prepara un mapa entero. Las piezas de cada uno viven en Z.v y pasan a V al entrar en él
async function prepara(id){
 const z=MAPA[id],base=`img/${id}/`,m=z.m=await(await fetch(base+'medidas.json')).json(),T=await Escenario.cargar(base,['suelo','muebles']);Z=z;M=m;
 mallar(z);
 const v=z.v={mundo:new PIXI.Container(),bajo:new PIXI.Container(),cosas:new PIXI.Container(),luces:new PIXI.Container(),mueble:{},chispa:[]},w=v.mundo;w.visible=false;V.nodo.addChild(w);
 pon(T.suelo,0,0,m.w,m.h,w);v.cosas.sortableChildren=true;w.addChild(v.bajo,v.cosas,v.luces);
 for(const q of m.muebles){const s=pon(new PIXI.Texture({source:T.muebles.source,frame:new PIXI.Rectangle(...q.p,q.c[2]*2,q.c[3]*2)}),...q.c,v.cosas);s.zIndex=q.z;v.mueble[q.n]=s}
 const g=(c,x,z,y,a,b,al)=>({s:pon(luz(c),enX(x),enY(z)-y*m.cf*m.u,a,b,v.luces,{c:1,add:1,a:al}),al,f:azar(0,6)});Object.assign(v,z.luces(g));
 v.polvo=Array.from({length:suave.matches?0:id==='sala'?46:24},()=>{const s=new PIXI.Graphics().rect(-1,-1,2,2).fill((z.polvo||[0xffd080,0xff80b0,0xffe9c0])[Math.random()*3|0]);v.luces.addChild(s);return{s,x:azar(40,m.w-40),y:azar(150,m.h),v:azar(3,11),f:azar(0,6),b:azar(.2,.7)}});z.gente=[]}
const activa=id=>{if(Z.v?.mundo)Z.v.mundo.visible=false;Z=MAPA[id];donde_=id;M=Z.m;malla=Z.malla;for(const c of V.chispa||[])c.s.destroy();V.chispa=[];Object.assign(V,Z.v,{chispa:[]});gente=Z.gente;V.mundo.visible=true;
 if(yo){V.cosas.addChild(yo.c);V.bajo.addChild(V.marca);V.luces.addChild(V.flecha);yo.ruta=[];meta=null;V.marca.visible=false}};
async function montar(o){
 avisa=o.avisa;habla=o.habla;const nodo=V.nodo=new PIXI.Container();V.ras={};for(const id in MAPA)await prepara(id);
 activa('sotano');{const a=crea(CHISME,3.9,4.3);a.di=['Yo no te he visto. Tú a mí tampoco.','Mercancía de primera. No preguntes de dónde.','¿Vienes de parte de la estatua?','El ratón me debe tres quesos.'];gente.push(a)}
 activa('feria');for(const[g,x,z,di]of FERIA){const a=crea(g,x,z);a.di=di;gente.push(a)}
 activa('socios');for(const[g,x,z,di]of CRUPIER){const a=crea(g,x,z);a.di=di;gente.push(a)}activa('sala');
 // marca del sitio al que vas y flecha del lugar cercano
 V.marca=new PIXI.Graphics();for(let i=0;i<8;i++){const a=i/8*6.283;V.marca.rect(Math.cos(a)*17-2,Math.sin(a)*12-2,4,4).fill(0xffd23f)}V.marca.visible=false;V.bajo.addChild(V.marca);
 V.flecha=new PIXI.Graphics();[[-10,0,20],[-8,2,16],[-6,4,12],[-4,6,8],[-2,8,4]].forEach(([x,y,a])=>V.flecha.rect(x-2,y-2,a+4,6).fill(0x0b0722));[[-10,0,20],[-8,2,16],[-6,4,12],[-4,6,8],[-2,8,4]].forEach(([x,y,a])=>V.flecha.rect(x,y,a,2).fill(0xffd23f));V.flecha.visible=false;V.luces.addChild(V.flecha);
 V.palo=new PIXI.Container();V.palo.visible=false;nodo.addChild(V.palo);V.palo.addChild(new PIXI.Graphics().circle(0,0,46).fill({color:0x1c1244,alpha:.55}).stroke({width:4,color:0x8a74e0,alpha:.9}));V.bola=new PIXI.Graphics().circle(0,0,21).fill(0xffd23f).stroke({width:4,color:0x0b0722});V.palo.addChild(V.bola);
 yo=crea(quien,0,24.6);personal();
 for(let i=0;i<3;i++){const p=[[-7.6,6],[4,8],[-3.2,21.500]][i],a=crea(cliente(i),...p);a.cliente=1;a.espera=azar(1,5);a.id=Object.keys(Vida.CLI)[i];a.di=Vida.CLI[a.id].di;gente.push(a)}
 ponDiscos();Escenario.alta('sala',{nodo,paso,encuadre});abreTrampilla(o.sotano);
 const n=nodo;n.eventMode='static';n.hitArea={contains:()=>true};
 n.on('pointerdown',e=>{if(quieta||dedo)return;if(despierta())return;dedo={id:e.pointerId,x:e.global.x,y:e.global.y,t:performance.now()}});
 n.on('globalpointermove',e=>{if(!dedo||e.pointerId!==dedo.id)return;const dx=e.global.x-dedo.x,dy=e.global.y-dedo.y,d=Math.hypot(dx,dy);if(!palo&&d<12)return;if(!palo){palo={x:0,y:0};yo.ruta=[];meta=null;V.marca.visible=false;V.palo.position.set(dedo.x,dedo.y);V.palo.visible=true}
  const k=Math.min(1,d/46);palo.x=dx/d*k;palo.y=dy/d*k;V.bola.position.set(palo.x*46,palo.y*46);if(d>70){dedo.x+=dx/d*(d-70);dedo.y+=dy/d*(d-70);V.palo.position.set(dedo.x,dedo.y)}});
 const suelta=e=>{if(!dedo||e.pointerId!==dedo.id)return;const era=palo;dedo=palo=null;V.palo.visible=false;if(!era&&!quieta)toca(e.global.x,e.global.y)};n.on('pointerup',suelta);n.on('pointerupoutside',suelta);n.on('pointercancel',()=>sueltaTodo());
}
// Discos de la gramola que aún no tienes: brillan en su escondite y se cogen al pasar
const ponDiscos=()=>{for(const id in MAPA){const z=MAPA[id];for(const d of z.discos||[])d.s.destroy();z.discos=Gramola.DISCOS.filter(d=>d.mapa===id&&!Casino.S.discos.includes(d.id)).map(d=>{const s=new PIXI.Sprite(nitida(Gramola.dibujo(d.c,.6)));s.anchor.set(.5);s.scale.set(1.25);s.zIndex=d.z;z.v.cosas.addChild(s);return{d,s,f:azar(0,6),b:0}})}};
const pasoDiscos=dt=>{const l=Z.discos||[];for(let i=l.length-1;i>=0;i--){const o=l[i],{d,s}=o,q=suave.matches;s.position.set(enX(d.x),enY(d.z)-15-(q?0:Math.sin(t*2.6+o.f)*4));s.rotation=q?0:Math.sin(t*1.7+o.f)*.25;if((o.b-=dt)<0){o.b=azar(.9,1.8);chispas(s.x,s.y,3,d.z)}
 if(!quieta&&Math.hypot(yo.x-d.x,yo.z-d.z)<.75){l.splice(i,1);s.destroy();chispas(enX(d.x),enY(d.z)-20,22,d.z);yo.feliz=1.6;yo.salto=0;avisa('disco',d.id)}}};
const sueltaTodo=()=>{dedo=palo=null;if(V.palo)V.palo.visible=false;teclas.clear()};
const cliente=i=>Object.values(Vida.CLI)[i].g;
// Si eliges a alguien del personal, Isa le cubre el turno
const personal=()=>{const G=MAPA.sala.gente,fg=Vida.gorro();if(donde_!=='sala')return;for(const p of PERSONAL){const g=quien.de===p.de?{de:'isa',lleva:{cue:p.lleva.cue||'pajarita',cue2:p.lleva.cue2}}:{de:p.de,lleva:{...p.lleva}};if(fg)g.lleva.cab=fg;if(!p.a){p.a=crea(g,p.x,p.z);p.a.id=p.de;p.a.di=p.di;G.push(p.a)}else if(p.a.g.de!==g.de)viste(p.a,g);p.a.di=quien.de===p.de?[`Hoy cubro yo a ${Gatos.RAZA[p.de].n}.`,...p.di.slice(1)]:p.di}};
const encuadre=(w,h)=>{W=w;A=h;esc=Math.max(Math.min(w/355,h/600),w/(M.w-24),h/(M.h-60));paso(0)};
const dondeCam=()=>{const vw=W/esc,vh=A/esc,x=lim(enX(cam.x)-vw/2,12,M.w-vw-12),y=lim(enY(cam.z)-42-vh*.52,-50,Math.max(-50,M.h-vh+70));return[x,y]};
function toca(gx,gy){const[cx,cy]=dondeCam(),x=gx/esc+cx,y=gy/esc+cy;
 if(raton&&Math.hypot(x-enX(raton.x),y-enY(raton.z)+8)<34){cazado();return}
 if(Math.hypot(x-enX(yo.x),y-enY(yo.z)+38)<30){acaricia(yo);Mimos.da(1,'caricia');return}
 const g=gente.filter(a=>Math.hypot(x-enX(a.x),y-enY(a.z)+38)<32).sort((a,b)=>b.z-a.z)[0];
 const l=abiertos().find(l=>l.m?.some(n=>{const s=M.muebles.find(m=>m.n===n).c;return V.mueble[n].visible&&x>s[0]&&x<s[0]+s[2]&&y>s[1]&&y<s[1]+s[3]})||l.caja&&x>enX(l.caja[0])&&x<enX(l.caja[2])&&y>enY(l.caja[1])-l.alto*M.cf*M.u&&y<enY(l.caja[3]));
 const h=g||gente.find(a=>a.av&&Math.hypot(x-enX(a.x),y-enY(a.z)+104)<24);if(h){const c=h.id?avisa('charla',h.id):0;if(c===1||c&&!l){h.feliz=1;h.salto=0;return}if(c)return ve(l)}
 if(g&&(g.cliente||g.inv||!l)){acaricia(g);dice(g);return}
 if(g)dice(g);
 if(l)return ve(l);
 const p={x:lim((x-M.x0)/M.u,-Z.lx,Z.lx),z:lim((y-M.y0)/M.sf/M.u,Z.z0,Z.z1)};meta=null;yo.ruta=camino(yo,p);const f=yo.ruta.at(-1);if(f){V.marca.position.set(enX(f.x),enY(f.z));V.marca.visible=true;V.marca.t=0;Sonido.marimba(659)}}
const ve=l=>{if(quieta)return;Sonido.marimba(784);meta=l;yo.ruta=camino(yo,l);V.marca.position.set(enX(l.x),enY(l.z));V.marca.visible=true;V.marca.t=0;if(!yo.ruta.length||Math.hypot(yo.x-l.x,yo.z-l.z)<.05)llega()};
const llega=()=>{const l=meta;meta=null;V.marca.visible=false;yo.ruta=[];if(l){yo.v=l.mira;avisa('abre',l)}};
const acaricia=a=>{a.feliz=1.4;a.salto=0;Sonido.miau(['lumiere','nami'].includes(a.g.de)||a.cliente);if(Math.random()<.5)Sonido.ronroneo(0,.45);chispas(enX(a.x),enY(a.z)-50,9,a.z);vibrar(18)};
const vibrar=p=>avisa('vibra',p);
const dice=(a,txt)=>{habla(txt||a.di[a.n=((a.n??-1)+1)%a.di.length],()=>donde(a))};
const donde=a=>{const[cx,cy]=dondeCam();return[(enX(a.x)-cx)*esc,(enY(a.z)-88*a.tam/1.72-cy)*esc]};
const chispas=(x,y,n,z)=>{if(suave.matches)return;for(let i=0;i<n;i++){const s=new PIXI.Graphics().rect(-2,-2,4,4).fill(i%2?0xffd23f:0xff8fb4);V.cosas.addChild(s);s.zIndex=z+1;const a=azar(-2.8,-.35),v=azar(50,130);V.chispa.push({s,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:260,t:0,d:azar(.45,.85)})}};
const rastro=dt=>{const n=quien.lleva?.ras;if(!n)return;yo.ras-=dt;if(yo.ras>0)return;yo.ras=n==='huellas'?.2:.13;const r=Gatos.ROPA[n],c=r.c[Math.random()*r.c.length|0],x=V.ras[n+c]??=nitida(Gatos.dibujo(n,c)),s=new PIXI.Sprite(x);s.anchor.set(.5);s.scale.set(1.700);const h=n==='huellas';yo.lado=!yo.lado;(h?V.bajo:V.cosas).addChild(s);s.zIndex=yo.z-.1;
 V.chispa.push({s,x:enX(yo.x)+(h?(yo.lado?7:-7):azar(-14,14)),y:enY(yo.z)-(h?0:azar(8,50)),vx:h?0:azar(-9,9),vy:h?0:azar(-34,-12),g:0,t:0,d:h?1.6:1.1})};
const teclas=new Set(),TEC={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
addEventListener('keydown',e=>{if(TEC[e.code]&&Escenario.viva==='sala'&&!quieta&&!/INPUT/.test(e.target.tagName)){despierta();teclas.add(e.code);e.preventDefault()}});addEventListener('keyup',e=>teclas.delete(e.code));addEventListener('blur',()=>sueltaTodo());

/* ---------- Secretos ---------- */
const abreTrampilla=si=>{MAPA.sala.lugar.find(l=>l.id==='trampilla').oculto=!si;MAPA.sala.v.mueble.trampilla.visible=!!si};
// El ratón sale de su agujero de vez en cuando, da una vuelta y se esconde
let raton=null,proximo=azar(35,70);const HUECO={x:1.78,z:.8};
const texRaton=()=>V.rt??=[0,1].map(p=>nitida(Gatos.sobre(Gatos.lienzo(20,13),()=>layer(()=>{for(let i=0;i<6;i++)R(1+i,8-(i<3?1:0)+(p&&i<2?1:0),1,1,'#ff9ab0');E(10,7,5,3.300,'#8a84b0');P([[13,4],[18,8],[13,10]],'#8a84b0');E(12,4,2.3,2.3,'#a8a0cc');E(12,4,1.1,1.1,'#ffb0c0');R(15,7,1,1,'#0a0a18');R(18,8,1,1,'#ff5a8a');R(p?7:8,10,2,2,'#ff9ab0');R(p?13:12,10,2,2,'#ff9ab0')},'#0b0722',20,13))));
const sueltaRaton=()=>{if(raton||donde_!=='sala')return;const s=new PIXI.Sprite(texRaton()[0]);s.anchor.set(.5,.95);s.scale.set(1.8);V.cosas.addChild(s);raton={s,x:HUECO.x,z:HUECO.z,t:0,ruta:[],vueltas:3+Math.random()*3|0,espera:.6,lado:1};Sonido.raton()};
const quitaRaton=()=>{raton?.s.destroy();raton=null;proximo=azar(70,150)};
const cazado=()=>{const{x,z}=raton;chispas(enX(x),enY(z)-10,18,z);quitaRaton();yo.feliz=1.6;yo.salto=0;avisa('raton')};
const pasoRaton=dt=>{if(!raton){if(donde_==='sala'&&!quieta&&!sueno&&(proximo-=dt)<0)sueltaRaton();return}
 const m=raton;m.t+=dt;if(m.espera>0){m.espera-=dt}else if(!m.ruta.length){if(m.vueltas--<=0){if(m.fin)return quitaRaton();m.fin=1;m.vueltas=0;m.ruta=camino(m,HUECO)}else for(let i=0;i<12;i++){const p={x:azar(-9,9),z:azar(2,20)};if(libre(p.x,p.z)&&Math.hypot(p.x-yo.x,p.z-yo.z)>4){m.ruta=camino(m,p);break}}}
 const p=m.ruta[0];if(p&&m.espera<=0){const cer=Math.hypot(yo.x-m.x,yo.z-m.z)<2.6,v=(cer?5.4:3.7)*dt,dx=p.x-m.x,dz=p.z-m.z,d=Math.hypot(dx,dz);if(dx)m.lado=dx>0?1:-1;if(d<=v){m.x=p.x;m.z=p.z;m.ruta.shift();if(!m.ruta.length&&!m.fin)m.espera=azar(.4,1.6)}else{m.x+=dx/d*v;m.z+=dz/d*v}}
 m.s.texture=texRaton()[p&&m.espera<=0?Math.floor(m.t*12)%2:0];m.s.scale.x=1.8*m.lado;m.s.position.set(enX(m.x),enY(m.z));m.s.zIndex=m.z;if(!quieta&&Math.hypot(yo.x-m.x,yo.z-m.z)<.55)cazado()};
const acuesta=s=>{yo.lecho=s;yo.ruta=[];sueno=2;ocio=0;yo.dur=1;yo.x=s.a;yo.z=s.b;yo.v='f';Sonido.ronroneo()};
// Si nadie toca nada, el gato busca un sofá y se duerme
let ocio=0,sueno=0;const SIESTA=28;
const despierta=()=>{ocio=0;if(!sueno)return false;const era=sueno;sueno=0;if(era>1){yo.dur=0;const s=yo.lecho;yo.x=s.x;yo.z=s.z;yo.v='f';yo.salto=0}else yo.ruta=[];avisa('despierta',era>2);return era>1};
const pasoSiesta=dt=>{if(quieta||!sueno&&donde_!=='sala'||Escenario.viva!=='sala')return;if(palo||teclas.size||(yo.ruta.length&&!sueno)){ocio=0;return}ocio+=dt;
 if(!sueno&&ocio>SIESTA){const s=[...Z.sofas].sort((a,b)=>Math.abs(a.x-yo.x)-Math.abs(b.x-yo.x))[0];sueno=1;yo.lecho=s;yo.ruta=camino(yo,s);avisa('bosteza')}
 else if(sueno===1&&!yo.ruta.length)acuesta(yo.lecho)
 else if(sueno===2){yo.zz=(yo.zz||0)-dt;if(yo.zz<0){yo.zz=.9;const z=nitida(V.zeta??=Gatos.sobre(Gatos.lienzo(7,8),()=>{R(1,1,5,1,'#fff');P([[4,2],[6,2],[3,6],[1,6]],'#fff');R(1,6,5,1,'#fff')})),s=new PIXI.Sprite(z);s.scale.set(2);V.luces.addChild(s);V.chispa.push({s,x:enX(yo.x)+8,y:enY(yo.z)-70,vx:azar(4,14),vy:-22,g:0,t:0,d:2.200})}if(ocio>3.200){sueno=3;avisa('suena')}}};

/* ---------- Gestos ---------- */
let ges=null;const AT={vaso:()=>Gatos.sobre(Gatos.lienzo(9,11),()=>layer(()=>{P([[1,1],[7,1],[6,9],[2,9]],'#bfe8ff');P([[2,4],[6,4],[6,9],[2,9]],'#4fe3ec');R(2,2,1,6,'#fff')},'#0b0722',9,11)),mesa:()=>Gatos.sobre(Gatos.lienzo(18,18),()=>layer(()=>{R(8,5,2,11,'#7a3a1a');R(4,15,10,2,'#7a3a1a');E(8.5,4,7.5,2.6,'#c8701e');E(8.5,3.4,6,1.4,'#e89a4a')},'#0b0722',18,18)),caja:()=>Gatos.sobre(Gatos.lienzo(34,24),()=>layer(()=>{R(3,6,28,16,'#c8935a');R(3,6,28,3,'#8a5a30');P([[3,6],[0,1],[12,1],[15,6]],'#dcae74');P([[31,6],[33,1],[22,1],[19,6]],'#dcae74');R(15,9,4,13,'#e8c890');E(8,16,2,1.5,'#8a5a30');R(24,13,4,6,'#a8743e')},'#0b0722',34,24))};
const pieza=(n,x,y,k)=>{const s=new PIXI.Sprite(V.ras['g_'+n]??=nitida(AT[n]()));s.anchor.set(.5,1);s.scale.set(1.9);s.position.set(x,y);V.cosas.addChild(s);s.zIndex=k;return s};
const finGesto=()=>{if(!ges)return;for(const s of ges.p)s.destroy();ges=null;yo.q.rotation=0;yo.q.x=0;yo.q.alpha=1;yo.dur=0};
const gesto=k=>{finGesto();yo.ruta=[];meta=null;V.marca.visible=false;yo.v='f';ges={k,t:0,p:[]};const x=enX(yo.x),y=enY(yo.z);if(k==='vaso'){yo.v='d';ges.p=[pieza('mesa',x+36,y+3,yo.z+.1),pieza('vaso',x+34,y-25,yo.z+.2)]}if(k==='caja')ges.p=[pieza('caja',x,y+7,yo.z+.2)];if(k==='laser'){const s=new PIXI.Graphics().circle(0,0,9).fill({color:0xff2040,alpha:.35}).rect(-4,-3,8,6).fill(0xff3050).rect(-2,-2,4,3).fill(0xffe0e0);V.cosas.addChild(s);s.zIndex=yo.z+.3;ges.p=[s];ges.x=0}};
const pasoGesto=(anda,dt)=>{const g=ges;if(!g)return;if(anda||quieta||g.t>({baila:5,tumba:9,gira:.75,vaso:2.4,caja:9,laser:6.2,pompas:6,magia:3.6})[g.k])return finGesto();const a=g.t,q=suave.matches;g.t+=dt;const n=g.t,H=23*yo.tam;
 if(g.k==='baila'){const i=Math.floor(n*4.4);yo.v=['f','d','f','i'][i%4];if(i!==Math.floor(a*4.4)&&i%2)yo.salto=0;if(Math.floor(n*2)!==Math.floor(a*2)){nota_(yo);yo.feliz=.4}}
 if(g.k==='tumba'){yo.q.rotation=Math.min(1,n*4)*1.5;yo.q.x=-22;yo.q.y=-9;yo.q.texture=yo.tex.f[n%3<2?6:7]}
 if(g.k==='gira'&&!q){const r=ease(lim(n/.7))*6.283;yo.q.rotation=r;yo.q.x=-H*Math.sin(r);yo.q.y=-H+H*Math.cos(r)-Math.sin(lim(n/.7)*3.14)*44;if(n>=.7&&a<.7){yo.q.rotation=0;yo.salto=0;yo.feliz=1;chispas(enX(yo.x),enY(yo.z)-10,14,yo.z)}}
 if(g.k==='vaso'){const s=g.p[1],x=enX(yo.x),y=enY(yo.z);yo.q.x=n<.62?Math.sin(n*10)*2.500:0;if(n<.62)s.x=x+34+Math.max(0,n-.2)*30;else if(n<.9){const k=(n-.62)/.28;s.x=x+47+k*12;s.y=y-25+k*k*30;s.rotation=k*2}else if(s.visible){s.visible=false;chispas(x+60,y,16,yo.z+1);yo.v='f';yo.feliz=1.1}}
 if(g.k==='laser'){const s=g.p[0],fin=n>5.2,lx=fin?0:(Math.sin(n*2.3)+Math.sin(n*3.7)*.6)*38,ly=fin?-2:6+Math.cos(n*3.1)*9;s.position.set(enX(yo.x)+lx,enY(yo.z)+ly);s.visible=!fin&&(q||Math.floor(n*20)%9>0);const d=lx-g.x;g.x+=d*Math.min(1,dt*4);yo.q.x=g.x;if(!fin){yo.v=Math.abs(d)<6?'f':d>0?'d':'i';if(Math.floor(n*1.6)!==Math.floor(a*1.6)){yo.salto=0;Sonido.paso(Math.floor(n)%2)}}else if(a<=5.2){yo.v='f';yo.feliz=1;Sonido.miau(0)}}
 if(g.k==='pompas'&&!q&&Math.floor(n*7)!==Math.floor(a*7)&&n<5){const x=V.ras['po'+(Math.random()*2|0)]??=nitida(Gatos.dibujo('pompas',Math.random()<.5?'#bfe8ff':'#ffc8f0')),s=new PIXI.Sprite(x);s.anchor.set(.5);s.scale.set(azar(1.4,3.4));V.luces.addChild(s);V.chispa.push({s,x:enX(yo.x)+azar(-8,8),y:enY(yo.z)-34,vx:azar(-46,46),vy:azar(-62,-28),g:0,t:0,d:azar(1.2,2.2)});if(Math.random()<.3)Sonido.burbuja()}
 if(g.k==='magia'){const v=n>.55&&n<2.8;yo.q.alpha=v?0:1;if(n>=.55&&a<.55||n>=2.8&&a<2.8){chispas(enX(yo.x),enY(yo.z)-22,26,yo.z+1);Sonido.pasada();if(n>2){yo.salto=0;yo.feliz=1}}}
 if(g.k==='caja'){const s=g.p[0];s.scale.set(1.9*(1+Math.sin(n*17)*Math.exp(-n*6)*.12),1.9*(1-Math.sin(n*17)*Math.exp(-n*6)*.12));yo.q.y=-2+(q?0:Math.max(0,Math.sin(n*1.7))*-6)}};
const nota_=a=>{const x=V.ras.notas_??=nitida(Gatos.dibujo('notas','#ffe04a')),s=new PIXI.Sprite(x);s.anchor.set(.5);s.scale.set(2);V.luces.addChild(s);V.chispa.push({s,x:enX(a.x)+azar(-24,24),y:enY(a.z)-78,vx:azar(-14,14),vy:-34,g:0,t:0,d:1.3})};
// Avisos sobre la cabeza: ! si tiene un encargo, … si tiene algo que contar
const AV={};const avi=c=>AV[c]??=nitida(Gatos.sobre(Gatos.lienzo(15,17),()=>layer(()=>{E(7,6.5,6,5.5,c==='!'?'#ffd23f':c==='VS'?'#e8305a':'#fff');P([[5,11],[10,11],[7,15]],c==='!'?'#ffd23f':c==='VS'?'#e8305a':'#fff');if(c==='!'){R(6,3,3,5,'#8a1a30');R(6,9,3,2,'#8a1a30')}else if(c==='VS'){R(3,3,5,7,'#ffd0dc');R(6,4,5,7,'#fff');R(8,6,2,2,'#e8305a')}else for(const x of[3,6,9])R(x,6,2,2,'#1a1040')},'#0b0722',15,17)));

function paso(dt){t+=dt;const q=suave.matches;pasoDiscos(dt);pasoCosas(dt);avisa('paso',dt);pasoRaton(dt);pasoSiesta(dt);
 let vx=0,vz=0,anda=false,vel=4.6;if(palo){vx=palo.x;vz=palo.y}else for(const k of teclas){vx+=TEC[k][0];vz+=TEC[k][1]}
 const m=Math.hypot(vx,vz);
 if(m>.16&&!quieta){if(teclas.size){yo.ruta=[];meta=null;V.marca.visible=false}const s=vel*Math.min(1,m)/m;anda=mueve(yo,vx*s,vz*s/.82,dt);vel*=Math.min(1,m)}
 else if(yo.ruta.length){anda=sigue(yo,vel,dt);if(!yo.ruta.length){if(meta&&yo.atasco)yo.ruta=camino(yo,meta);yo.atasco=0;if(!yo.ruta.length)meta?llega():V.marca.visible=false}}
 posa(yo,anda,dt,vel);pasoGesto(anda,dt);if(anda)rastro(dt);
 for(const a of gente){let an=false;if(a.cliente){if(a.ruta.length)an=sigue(a,1.7,dt);else if((a.espera-=dt)<0&&!q){a.espera=azar(3,9);for(let i=0;i<8;i++){const p={x:azar(-9,9),z:azar(4,24)};if(libre(p.x,p.z)){a.ruta=camino(a,p);break}}}}
  else if(a.ruta.length){an=sigue(a,2.6,dt)}else{const d=yo.x-a.x,cer=Math.hypot(d,yo.z-a.z)<5;a.v=cer&&Math.abs(d)>1.6?(d>0?'d':'i'):'f';if(cer&&!a.vio&&Escenario.viva==='sala'&&!quieta){a.vio=1;a.salto=0}if(!cer&&Math.hypot(d,yo.z-a.z)>8)a.vio=0}
  if(V.baile&&!an&&!q){a.bt=(a.bt??azar(0,.5))-dt;if(a.bt<0){a.bt=azar(.5,.7);a.salto=0;a.giro=(a.giro||0)+1}a.v=['f','d','f','i'][(a.giro||0)%4]}posa(a,an,dt,1.7);if(a.av)a.av.y=-104+(q?0:Math.sin(t*4+a.fase)*4)}
 // lugar que tienes a mano
 const c=abiertos().map(l=>[Math.hypot(l.x-yo.x,(l.z-yo.z)),l]).sort((a,b)=>a[0]-b[0])[0],n=c[0]<1.35&&sueno<2?c[1]:null;if(n!==cerca){cerca=n;avisa('cerca',n)}
 V.flecha.visible=!!cerca&&!quieta&&!sueno&&!ges;if(cerca){const f=[cerca.fx??cerca.x,cerca.fz??cerca.z-1.700];V.flecha.position.set(enX(f[0]),enY(f[1])-cerca.alto*M.cf*M.u-22+(q?0:Math.sin(t*5)*4))}
 if(V.marca.visible){V.marca.t+=dt;V.marca.scale.set(1+(q?0:Math.sin(V.marca.t*7)*.13))}
 for(const f of V.farol)f.s.alpha=f.al*(q?1:.94+.06*Math.sin(t*2.2+f.f));V.pant.forEach((f,i)=>f.s.alpha=f.al*(q?1:.8+.2*(Math.floor(t*(3+i*.7)+f.f)%2)));V.neon.forEach((f,i)=>f.s.alpha=f.al*(q?1:i?.92+.08*Math.sin(t*1.7+f.f):(t%9<.07||(t%9>.15&&t%9<.2))?.2:.95+.05*Math.sin(t*3)));
 for(const p of V.polvo){p.y-=p.v*dt;if(p.y<130){p.y=M.h;p.x=azar(40,M.w-40)}p.s.position.set(p.x+Math.sin(t*.6+p.f)*9,p.y);p.s.alpha=p.b*(.6+.4*Math.sin(t*2+p.f))}
 V.chispa=V.chispa.filter(c=>{c.t+=dt;c.vy+=c.g*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.s.position.set(c.x,c.y);c.s.alpha=1-(c.t/c.d)**2;if(c.t<c.d)return true;c.s.destroy();return false});
 const k=dt?Math.min(1,dt*(q?20:5)):1;cam.x+=(yo.x-cam.x)*k;cam.z+=(yo.z-cam.z)*k;const[cx,cy]=dondeCam();V.mundo.scale.set(esc);if(V.nace>0){V.nace-=dt;V.mueble.trampilla.alpha=lim(1-V.nace/1.4);V.temblor=.1}V.temblor=Math.max(0,(V.temblor||0)-dt);const te=q?0:V.temblor*14;V.mundo.position.set(-cx*esc+azar(-te,te),-cy*esc+azar(-te,te));avisa('cuadro')}

return{hueco,deja,gesto,
 // Enseña u oculta piezas de un mapa y suma los choques de las que se ven
 muestra(id,f){const m=MAPA[id].v.mueble;for(const n in m)m[n].visible=!!f(n)},
 choques(id,l){const z=MAPA[id];z.choque=[...z.fijo,...l];mallar(z);if(z===Z&&yo&&!libre(yo.x,yo.z)){const k=celda(yo);yo.x=aX(k%NX);yo.z=aZ(k/NX|0);yo.ruta=[]}},
 oculta(id,l,si){MAPA[id].lugar.find(x=>x.id===l).oculto=!!si},
 // Objetos pequeños colocados sobre los muebles
 pega(id,l){const z=MAPA[id];for(const s of z.pegado||[])s.destroy();en(z,()=>z.pegado=l.map(o=>{const s=new PIXI.Sprite(nitida(o.c));s.anchor.set(.5,.93);s.scale.set(o.s||.62);s.position.set(enX(o.x),enY(o.p??.4)-o.y*M.cf*M.u);s.zIndex=o.z;z.v.cosas.addChild(s);return s}))},
 avisos(q){for(const a of MAPA.sala.gente){const k=q[a.id]||'';if((a.avk||'')===k)continue;a.avk=k;a.av?.destroy();a.av=null;if(k){a.av=new PIXI.Sprite(avi(k));a.av.anchor.set(.5,.5);a.av.scale.set(1.8);a.av.y=-104;a.c.addChild(a.av)}}},
 invita(g,x,z,di,id){const a=en(MAPA.sala,()=>crea(g,x,z));MAPA.sala.v.cosas.addChild(a.c);a.inv=1;a.di=di;a.id=id;MAPA.sala.gente.push(a);en(MAPA.sala,()=>{chispas(enX(x),enY(z)-40,14,z)});return a},
 manda(a,x,z){a.ruta=en(MAPA.sala,()=>camino(a,{x,z}))},
 echa(a){const G=MAPA.sala.gente,i=G.indexOf(a);if(i<0)return;G.splice(i,1);a.c.destroy({children:true});a.tex.source.destroy()},
 diceA:(a,x)=>{if(donde_==='sala')dice(a,x)},baila(si){V.baile=si},notas:a=>nota_(a),cerca:a=>donde_==='sala'?Math.hypot(a.x-yo.x,a.z-yo.z):99,
 flash(a){if(donde_!=='sala'||suave.matches)return;const s=pon(luz('255,255,255'),enX(a.x)+azar(-60,60),enY(a.z)-azar(20,90),130,130,V.luces,{c:1,add:1});V.chispa.push({s,x:s.x,y:s.y,vx:0,vy:0,g:0,t:0,d:.28})},
 // A dormir en un sitio: x, z donde se levanta; a, b donde se tumba
 duerme(s){finGesto();acuesta(s)},
 CRUPIER,ponDiscos,get lugares(){return abiertos()},LUGAR,montar,ve,abreTrampilla,despierta,CHISME,habla0(){const a=Z.gente[0];a&&dice(a)},get mapa(){return donde_},
 busca:id=>Object.values(MAPA).flatMap(m=>m.lugar).find(l=>l.id===id),
 // Pasa a otro mapa y aparece en un punto
 irA(id,x,z,v='f'){despierta();finGesto();if(raton)quitaRaton();activa(id);yo.x=x;yo.z=z;yo.v=v;yo.salto=0;cam={x,z};encuadre(W,A)},
 // La estatua se abre: chispas, temblor y un susto
 secreto(){abreTrampilla(true);const m=V.mueble.trampilla;m.alpha=0;V.nace=1.4;chispas(enX(0),enY(14),40,15);yo.salto=0;if(yo.z>13&&Math.abs(yo.x)<1.5)yo.z=15},
 golpe(){V.temblor=.35;yo.salto=0;chispas(enX(0),enY(1.6)-60,8,3)},
 vestir(g){quien=g;if(yo){viste(yo,g);personal()}},
 // Entras desde la calle y das unos pasos solo
 llegar(){finGesto();if(donde_!=='sala')activa('sala');ocio=0;yo.x=0;yo.z=25.6;yo.v='e';cam={x:0,z:22.5};yo.ruta=[{x:0,z:22.3}];meta=null;for(const a of gente)a.vio=0},
 // Al volver de un juego, el gato da un salto
 volver(){yo.v='f';yo.salto=0},
 congela(v){quieta=v;ocio=0;if(v)sueltaTodo()},
 festeja(){if(yo){yo.feliz=1.6;yo.salto=0;chispas(enX(yo.x),enY(yo.z)-50,16,yo.z)}},
 lumiere(txt){dice(PERSONAL[2].a,txt)},dice:(de,txt)=>dice(PERSONAL.find(p=>p.de===de).a,txt),yoDonde:()=>donde(yo),
 _yo:()=>({x:yo.x,z:yo.z,v:yo.v,ruta:yo.ruta.length}),_pon(x,z,v='f'){yo.x=x;yo.z=z;yo.v=v;yo.ruta=[];cam={x,z}},_libre:libre,_raton:()=>raton&&{x:raton.x,z:raton.z},_suelta:sueltaRaton,_ocio(s){ocio=s},_sueno:()=>sueno,_camino:camino,_pantalla(x,z,y=0){const[cx,cy]=dondeCam();return[(enX(x)-cx)*esc,(enY(z)-y*M.cf*M.u-cy)*esc]}
}})();
