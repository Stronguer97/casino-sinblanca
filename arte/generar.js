// Abre entrada.html en Chromium y guarda cada capa en /tmp/capas.
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const tipo={'.js':'text/javascript','.html':'text/html'};
const s=http.createServer((q,r)=>fs.readFile(path.join(__dirname,path.normalize(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':tipo[path.extname(q.url)]||'text/plain'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('pageerror',e=>console.error(e.message));
 await p.goto(`http://127.0.0.1:${s.address().port}/entrada.html`);await p.waitForFunction(()=>window.medidas,null,{timeout:40000});
 const{c,m}=await p.evaluate(()=>({c:capas,m:medidas}));fs.mkdirSync('/tmp/capas',{recursive:true});
 for(const n in c)fs.writeFileSync(`/tmp/capas/${n}.png`,Buffer.from(c[n].split(',')[1],'base64'));fs.writeFileSync('/tmp/capas/medidas.json',JSON.stringify(m));
 await b.close();s.close()});
