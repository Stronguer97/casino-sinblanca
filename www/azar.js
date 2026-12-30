/* Las probabilidades de verdad, a la vista. Cada juego calcula las suyas con sus propias reglas; aquí se enseñan junto a los resultados de quien juega.
   Ningún juego consulta el saldo, la racha ni el tiempo jugado para decidir un resultado: no añadir nunca algo así. */
window.Azar=(()=>{
const pc=(x,d=1)=>`${(x*100).toFixed(d).replace('.',',').replace(/,0+$/,'')} %`,uno=p=>p<=0?'Nunca':p>=.095?pc(p):`1 de cada ${Fiesta.N(Math.round(1/p))}`;
const filas=l=>`<dl class="datos">${l.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
const tuyo=(S,j)=>{const q=S.est.juegos[j];if(!q?.n||!q.ap)return'';const N=Fiesta.N;return`<h3>Tus números</h3>${filas([['Jugadas',N(q.n)],['Apostado',N(q.ap)],['Cobrado',N(q.ga)],['Te ha devuelto',pc(q.ga/q.ap)]])}<p class="nota">${q.n<500?'Con pocas jugadas, la suerte manda: puede salir muy por encima o muy por debajo.':'Cuantas más jugadas, más se acerca a lo que toca.'}</p>`};
const panel=(S,j,t,l,n='')=>`<h3>${t}</h3>${filas(l)}${n?`<p class="nota">${n}</p>`:''}${tuyo(S,j)}<h3>Sin trampa</h3><p>Todo se sortea con el azar del móvil. El juego no mira tus fichas, tu racha ni cuánto llevas jugando.</p>`;
return{pc,uno,filas,tuyo,panel}})();
