// Abre cada escena en Chromium y guarda sus capas en /tmp/capas/<escena>.
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),raiz=path.join(__dirname,'..');
const tipo={'.js':'text/javascript','.html':'text/html'},escenas=process.argv.slice(2);if(!escenas.length)escenas.push('entrada','sala','sotano','miau','blackjack','patio','paco','neon','galeria','azotea','vip','poker','socios','feria');
const s=http.createServer((q,r)=>fs.readFile(path.join(raiz,path.normalize(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':tipo[path.extname(q.url)]||'text/plain'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 await Promise.all(escenas.map(async n=>{const p=await b.newPage();p.on('pageerror',e=>console.error(n,e.message));
  await p.goto(`http://127.0.0.1:${s.address().port}/arte/${n}.html`);await p.waitForFunction(()=>window.medidas,null,{timeout:50000});
  const{c,m}=await p.evaluate(()=>({c:capas,m:medidas})),d='/tmp/capas/'+n;fs.mkdirSync(d,{recursive:true});
  for(const k in c)fs.writeFileSync(`${d}/${k}.png`,Buffer.from(c[k].split(',')[1],'base64'));fs.writeFileSync(d+'/medidas.json',JSON.stringify(m))}));
 await b.close();s.close()});
