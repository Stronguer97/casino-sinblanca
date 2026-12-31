# Casino Sinblanca

App de Android (Capacitor) con juegos de casino de mentira. Todo el texto, en español de España.

- `www/`: la app, sin compilar. Única librería permitida: PixiJS, guardada en `www/` para funcionar sin conexión.
  - `casino.js`: partida guardada, marcadores, ventanas (recepción, vestidor, ajustes, resumen) y paso entre pantallas. `banco.js`: cuentas, tarjetas y bolsa; todo pago en bigotes pasa por `Banco.paga` o `Banco.mueve`. `mimos.js`: el cariño del gato, sus gestos y la barra. `gramola.js`: los discos y sus escondites. `discos.js`: canciones que carga cada uno (IndexedDB) y lector de MIDI; de serie, solo música que se pueda repartir. `recreo.js`: pesca, garra y dardos. `repe.js`: repetición de premios y vídeo para compartir. `vida.js`: clientes con historia, encargos, sorpresas, fechas y gestos. `rivales.js`: trato con los personajes, charlas con respuesta y duelos a las siete y media. `torneos.js`: torneos de póker y blackjack (`S.tor`); ambos juegos leen fichas y mano de `K`, que es la partida o el torneo. `carne.js`: carné de socio, niveles y retos; los puntos cuentan jugadas, nunca lo apostado. `galeria.js`: trofeos, peluches, mejores jugadas y la devolución del piso antiguo. `tienda.js`: barajas, tapetes y fichas (`S.mesa`); cada diseño es una entrada en `BARAJA`, `TAPETE` o `FICHA`. `novedades.js`: historial y actualizaciones.
  - `sala.js`: los mapas por los que anda el gato (`MAPA`). Para ampliarlos: mueble en `arte/<mapa>.html` y su `lugar` y `choque` en `sala.js`.
  - `miau.js`: la tragaperras de gatos, reglas incluidas. `escenario.js`: el lienzo de PixiJS que comparten la sala y los juegos.
  - `blackjack.js`, `ruleta.js`: un juego por archivo, con `montar`, `entrar`, `salir` y `ocupada`; se dan de alta en `JUEGOS` (`casino.js`). El resultado se guarda antes de animarlo. `paco.js`, `neon.js`: las otras dos tragaperras, con `rodillos.js` en común. `poker.js`: póker en la sala VIP. `carreras.js`, `plinko.js` y `dados.js`: los de la planta loca (mapa `feria`). `rasca.js`: rasca y gana (ventana, sin escena). `cartas.js`: la baraja. `azar.js`: las probabilidades reales y los resultados del jugador, a la vista en cada juego. `fiesta.js`: relojes, premios y monedas que comparten.
  - `gatos.js`: razas, ropa y posturas. Una prenda nueva es una entrada en `ROPA`. `dibujos.js`: símbolos, fichas y tarjeta. `pixel.js`: trazos básicos, compartidos con `arte/`.
  - `entrada.js`: la fachada. `sonido.js` y `musica.js`: todo el audio, generado sin archivos.
- `arte/`: dibuja las capas de `www/img/`. No van a mano: se cambia el dibujo y se ejecuta `sh arte/generar.sh [entrada|sala|sotano|patio|galeria|azotea|vip|socios|feria|poker|miau|blackjack|paco|neon]`.
- `android/`: proyecto nativo. `UpdaterPlugin.java` descarga e instala las actualizaciones; `CopiaPlugin.java` guarda y abre la copia de seguridad y comparte vídeos.
- `.github/workflows/apk.yml`: cada subida a `main` compila, firma y publica la versión `0.1.N`.
- Firma: está solo en el secreto `FIRMA` de GitHub. Nunca se escribe en el repositorio.
- `docs/backlog.md`: etapas y límite de alcance. Leerlo antes de añadir nada.

## Reglas

- El casino es solo casino: sin necesidades del gato ni piso (decisión de Gabriel, 30-12-2026). `S.vida` y `S.piso` se conservan en la partida guardada: no borrarlos.
- El mensaje del commit sale en la app como novedades de la versión: escribirlo para quien juega. Las líneas `Co-Authored-By` y `Claude-Session` se quitan solas.
- No cambiar `appId`, la clave de firma ni la clave de guardado `sinblanca1`: se perderían las actualizaciones o las partidas.
- El repositorio es la fuente de actualizaciones y debe ser público. No subir nada privado.
- La tragaperras devuelve el 94,4 % exacto. Si se tocan `STR` o `PAY`, recalcularlo y corregir el texto de Premios (`miau.js`).
- Bar Paco devuelve el 94,5 % con los avances bien jugados (`Paco.RTP` lo calcula) y Neón, el 96,0 %. Si se tocan `T` o `PAY`, recalcularlo y corregir su texto de Premios.
- El rasca devuelve el 92 % (`Rasca.RTP`). Si se toca `TABLA`, sus probabilidades son por diez mil.
- El azar es limpio (petición de Gabriel, 30-12-2026): todo se sortea con `Fiesta.rnd` y ningún resultado puede depender del saldo, la racha ni el tiempo jugado. Las probabilidades se enseñan con `Azar`; si cambian las reglas del blackjack, volver a simular las que van escritas.
- Nunca dinero real, anuncios ni marcas reales de bancos.
