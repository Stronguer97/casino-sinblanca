/* Un solo lienzo de PixiJS para la sala y los juegos. Cada escena trae {nodo, paso(dt), encuadre(w,h)}. */
window.Escenario=(()=>{
const suave=matchMedia('(prefers-reduced-motion:reduce)'),azar=(a,b)=>a+Math.random()*(b-a),lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>k*k*(3-2*k);
const escenas={},fijos=[];let app,viva='',mano=false;
const mancha=tono=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${tono},1)`);q.addColorStop(.25,`rgba(${tono},.45)`);q.addColorStop(1,`rgba(${tono},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return PIXI.Texture.from(c)};
const luces={};const luz=t=>luces[t]??=mancha(t);
const nitida=c=>{const t=PIXI.Texture.from(c,true);t.source.scaleMode='nearest';return t};
const pon=(tex,x,y,w,h,en,o={})=>{const s=new PIXI.Sprite(tex);s.anchor.set(o.c?.5:0);s.position.set(x,y);s.width=w;s.height=h;if(o.add)s.blendMode='add';s.alpha=o.a??1;en.addChild(s);return s};
const mide=()=>{for(const k in escenas)escenas[k].encuadre(app.screen.width,app.screen.height)};
return{ritmo:1,azar,lim,ease,luz,pon,nitida,suave,get app(){return app},get viva(){return viva},
 async montar(sitio){app=new PIXI.Application();await app.init({preference:['webgl','canvas'],backgroundColor:0x0a0820,resolution:Math.min(devicePixelRatio||1,2),autoDensity:true,antialias:false,resizeTo:sitio,autoStart:false});
  PIXI.Assets.setPreferences({preferWorkers:false});sitio.append(app.canvas);app.stage.eventMode='static';app.stage.hitArea={contains:()=>true};
  app.renderer.on('resize',mide);app.ticker.add(q=>{if(mano)return;const d=Math.min(q.deltaMS,50)/1000*Escenario.ritmo;escenas[viva]?.paso(d);for(const f of fijos)f(d)})},
 // Tiñe el tapete de una mesa; el de la casa ya viene dibujado
 fieltro(s,luz,m){const k=Tienda.puesto('tap');s.visible=k!=='casa';if(s.visible){const v=s.texture;s.texture=PIXI.Texture.from(Tienda.enMesa(k,luz,m),true);s.setSize(520,1000);if(s.pu)v.source.destroy();s.pu=1}},
 cargar:(base,ns)=>Promise.all(ns.map(async n=>[n,await PIXI.Assets.load(`${base}${n}.webp`)])).then(Object.fromEntries),
 siempre:f=>fijos.push(f),
 alta(n,e){escenas[n]=e;e.nodo.visible=false;app.stage.addChild(e.nodo);e.encuadre(app.screen.width,app.screen.height)},
 ver(n){viva=n;for(const k in escenas)escenas[k].nodo.visible=k===n;if(!app)return;if(escenas[n]){app.resize();escenas[n].encuadre(app.screen.width,app.screen.height);app.start()}else app.stop()},
 // Para capturas: el tiempo avanza a mano
 _avanza(s,dt=1/60){mano=true;for(let t=0;t<s;t+=dt){escenas[viva].paso(dt);for(const f of fijos)f(dt)}app.render()},_suelta(){mano=false}
}})();
