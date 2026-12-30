// Dibujo en píxeles sobre el lienzo T: trazos básicos, gatos y letras.
const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const px=(x,y,k)=>{T.fillStyle=k;T.fillRect(x|0,y|0,1,1)},R=(x,y,w,h,k)=>{T.fillStyle=k;T.fillRect(x|0,y|0,w|0,h|0)};
const E=(cx,cy,rx,ry,k)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)px(x,y,k)};
const P=(p,k)=>{const ys=p.map(q=>q[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++){const X=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))X.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))});X.sort((a,b)=>a-b);for(let i=0;i<X.length;i+=2)R(Math.round(X[i]),y,Math.max(1,Math.round(X[i+1])-Math.round(X[i])),1,k)}};
const grad=(x0,y0,w,h,cols)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=y/h*(cols.length-1),i=Math.floor(v);px(x0+x,y0+y,cols[(v-i)*16>B[(x+x0&3)+(y+y0&3)*4]+.5?Math.min(i+1,cols.length-1):i])}};
const glow=(cx,cy,rx,ry,k,m=1)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const d=(1-Math.hypot(x/rx,y/ry))*16*m;if(d>B[((cx+x)&3)+((cy+y)&3)*4]+1)px(cx+x,cy+y,k)}};
const layer=(f,o)=>{const l=new OffscreenCanvas(195,422),old=T;T=l.getContext('2d');f();const d=T.getImageData(0,0,195,422).data;T=old;if(o)for(let y=1;y<421;y++)for(let x=1;x<194;x++){const a=(x,y)=>d[(y*195+x)*4+3]>0;if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))px(x,y,o)}T.drawImage(l,0,0)};
const cat=(X,f,k)=>layer(()=>{const p=T,x=v=>X+f*v;
 for(let i=0;i<26;i++)E(x(13+8*Math.sin(i/9)+(k.cola||0)*i*i/160),346-i,k.fl?4:2,k.fl?4:2,i>20?k.l:k.b);
 E(X,338,15,17,k.b);E(X-8*1,340,6,12,k.l);if(k.fl)P([[X-15,322],[X+15,322],[X+9,332],[X+5,329],[X,337],[X-5,329],[X-9,332]],'#fff');
 E(X-7,353,6,3,k.l);E(X+7,353,6,3,k.l);R(X,342,1,10,k.d);
 P([[X-18,308],[X-17,287],[X-5,298]],k.b);P([[X+18,308],[X+17,287],[X+5,298]],k.b);P([[X-15,302],[X-15,292],[X-9,299]],'#ff8fa8');P([[X+15,302],[X+15,292],[X+9,299]],'#ff8fa8');
 E(X,310,18,14,k.b);E(X-7,303,8,4,k.l);if(k.fl){[-19,18].forEach(q=>{R(X+q,312,2,3,k.b);R(X+q,317,2,3,k.b)})}
 if(k.ojos)[-8,7].forEach(q=>{const y=k.ojos=='feliz'?1:-1;R(X+q-3,311+y,2,2,k.b=='#2c2446'?k.e:'#0a0a18');R(X+q-1,311-y,3,2,k.h?k.e:'#0a0a18');R(X+q+2,311+y,2,2,k.h?k.e:'#0a0a18')});else [-8,7].forEach(q=>{E(X+q,310,4,5,k.e);R(X+q-1,307,3,7,'#0a0a18');R(X+q,307,2,2,'#fff')});
 R(X-1,315,3,2,'#ff7a90');px(X,317,k.w);R(X-3,318,3,1,k.w);R(X+1,318,3,1,k.w);px(X-4,317,k.w);px(X+4,317,k.w);R(X-21,314,5,1,k.w);R(X+17,314,5,1,k.w);R(X-20,317,4,1,k.w);R(X+17,317,4,1,k.w);
 P([[X,328],[X-9,323],[X-9,333]],'#ff3b5c');P([[X,328],[X+9,323],[X+9,333]],'#ff3b5c');R(X-1,326,3,4,'#ffd23f');
 if(k.h){R(X-15,295,31,3,'#0f0b22');R(X-10,273,21,22,'#2a2148');R(X-10,289,21,4,'#ff3b5c');R(X-8,275,3,13,'#5a4a90');R(X-10,273,21,1,'#5a4a90')}
},'#080a1c');
const F={S:'01111100001000001110000010000111110',I:'11111001000010000100001000010011111',N:'10001110011110110111100111000110001',B:'11110100011000111110100011000111110',L:'10000100001000010000100001000011111',A:'01110100011000111111100011000110001',C:'01111100001000010000100001000001111'};const btn=(x,y,w,h,a,b,d)=>{layer(()=>{R(x+2,y,w-4,h+4,d);R(x,y+2,w,h,d);R(x+2,y,w-4,h,a);R(x,y+2,w,h-4,a);R(x+3,y+1,w-6,2,b);R(x+1,y+3,2,h-10,b)},'#080a1c')};

const LEVI={b:'#2c2446',l:'#4a3d70',d:'#0f0b22',e:'#ffd23f',w:'#cfc4f0',h:1},LUMI={b:'#dfe4fa',l:'#ffffff',d:'#8f98c8',e:'#4fb8f0',w:'#6f78ac',fl:1};
const big=(x,y,z,cols,sh,step)=>[[1,2,()=>sh],[0,0,j=>cols[j<2?0:j<4?1:2]]].forEach(([dx,dy,k])=>[...'SINBLANCA'].forEach((h,n)=>[...F[h]].forEach((v,i)=>+v&&R(x+n*step+i%5*z+dx,y+(i/5|0)*z+dy,z,z,k(i/5|0)))));
F.O='01110100011000110001100011000101110';const word=(s,x,y,z,k)=>[...s].forEach((h,n)=>[...F[h]].forEach((v,i)=>+v&&R(x+n*z*6+i%5*z,y+(i/5|0)*z,z,z,k)));
Object.assign(F,{M:'10001110111010110001100011000110001',U:'10001100011000110001100011000101110',R:'11110100011000111110101001001010001',E:'11111100001000011110100001000011111',K:'10001100101010011000101001001010001',P:'11110100011000111110100001000010000'});
