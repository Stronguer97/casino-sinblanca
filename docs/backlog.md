# Etapas

Aprobadas por Gabriel el 30-12-2026. La esencia: que hacer cualquier cosa sea satisfactorio.

0. **APK instalable y que se actualiza sola.** Hecha: el botón Actualizar está confirmado con la 0.1.3.
1. **Entrada.** Hecha: Gabriel la probó en el móvil con la 0.1.4.
2. **Sala y recepción.** Hecha: Gabriel la probó con la 0.1.5 y le gusta mucho, sobre todo la cantidad de acciones. La sala es un mapa por el que anda tu gato, tocando un sitio o arrastrando el dedo. Fichas solo en recepción, tarjeta a fondo, música, ajustes, chapas y vestidor.
3. **Tragaperras de gatos** rehecha. Hecha con la 0.1.5.

**Ahora mismo**, por delante del blackjack y en dos versiones:
   - a) Tarjeta sin "falsa", secretos (sótano, ratón, máquina rota y siesta), copia de seguridad y resumen de rachas.
   - b) Más satisfacción: gramola con discos escondidos, repetición a cámara lenta, minijuegos sin apostar y vibración acompasada.

4. **Blackjack**
   Después, **economía, banco y tamagotchi** (ver abajo).
5. **Ruleta**
6. **Bar Paco y tragaperras de neón.** Bar Paco vuelve como máquina propia (el tema antiguo se quitó en la etapa 3; sus dibujos están en el historial de git). La de neón lleva tiradas gratis.
7. **Más cosméticos**: dorsos de cartas, fichas y tapetes. La ropa del gato ya está en el vestidor
8. **Rasca y gana, y después póker** contra los gatos, cada uno con su forma de jugar

No se empieza una etapa sin cerrar la anterior. Las ideas nuevas se apuntan debajo.

## Economía, banco y tamagotchi

Propuesta que Gabriel ve bien (30-12-2026). La moneda se llama **bigotes** (elegido por Gabriel: "más gracioso"), nunca euros. El nombre está solo en `MONEDA` (`casino.js`). De momento el cambio sigue siendo 10 fichas por bigote.

- **Tres monedas.** Los bigotes viven en las cuentas y pagan comida, apartamento, acciones y fichas. Las fichas solo sirven para apostar y se cambian de vuelta al salir. Las chapas se ganan jugando, son para cosméticos y no se cambian.
- **Se acaba el dinero gratis.** Dinero inicial, paga diaria, encargos y minijuegos. Quien se arruina friega platos en el bar: nunca se queda sin jugar.
- **Banco.** Varias cuentas y traspasos. Cada tarjeta va unida a una cuenta, con su diseño y un límite opcional.
- **Acciones.** Empresas inventadas con noticias que mueven los precios, sin conexión.
- **Tamagotchi.** Hambre, energía, higiene y ánimo. Un gato contento trae regalos y desbloquea gestos. Nunca enferma ni muere.

## Decisiones

- Estilo gráfico: pixel art con luces reales (profundidad, brillos y chispas), en una noche de neón y terciopelo.
- Los gatos son el personal: Lumiere en recepción, Levi de crupier y Nami en la ruleta.
- El dinero ficticio no se agota hasta que llegue la economía. El recibo lleva la cuenta de lo gastado.
- Ni la tarjeta ni el pago dicen "falsa" o "de mentira". Que no hay dinero real se explica en Ajustes.
- Dos monedas: fichas (se compran en recepción) y chapas (se ganan por jugar, ganes o pierdas, y no se compran).
- La sala no es una imagen fija: el mapa se amplía poco a poco. Los juegos sin abrir ya tienen su sitio y dicen "próximamente".
- Cada tirada da una chapa. Si eliges un gato del personal, Isa le cubre el turno.
- Música: jazz suave de salón, con volumen aparte de los efectos.
- Audio de terceros: solo con licencia clara. Los efectos de casino de Kenney son CC0.
- PixiJS para luces, partículas y animación, guardado dentro de la app para que funcione sin conexión.
- Lo que devuelve menos de lo apostado no se celebra como premio.

## Los gatos

- Levi: negro. Es el comodín, con chistera.
- Nobara: negra, tuerta del ojo izquierdo (a la derecha del dibujo).
- Lumiere: blanca y peluchona.
- Isa: grande y muy naranja, sin rayas.
- Nami: naranja atigrada, más clara que Isa para no confundirse.

## Ideas aprobadas

Todas le gustan a Gabriel. Lo prioritario es "Más satisfacción" y "Útiles".

- **Más satisfacción:** vibración acompasada con rodillos, cartas y fichas · repetición a cámara lenta de los premios enormes, para guardarla o compartirla · gramola con discos escondidos por el mapa · minijuegos sin apostar (pescar en la fuente, máquina de gancho, dardos).
- **Útiles:** copia de seguridad de la partida · resumen de rachas, premios y juego favorito.
- **Easter eggs:** puerta secreta a un sótano clandestino · ratón que da chapas si lo pillas · máquina rota que funciona a golpes · dormirse en un sofá y soñar · cosas según la hora o la fecha (noche, Navidad, Halloween, cumpleaños).
- **Un casino con vida:** clientes habituales con historias que avanzan · encargos del personal · eventos sorpresa (apagón, concierto, famoso) · zonas nuevas (bar, azotea, sala VIP, jardín).
- **Tu rincón:** apartamento para decorar · vitrina de trofeos · gestos del gato (bailar, tumbarse, tirar un vaso).

## Otras ideas

- Fichas que se arrastran, se apilan y suenan distinto según el montón
- Celebraciones por tamaño: de un detalle a la sala entera
- Retos diarios, álbum de logros y gatos que reaccionan a las rachas
- Cosméticos: dorsos de cartas, fichas, tapetes, tarjetas y sombreros para los gatos
- Ruleta: Nami persigue la bola
- Póker: Levi va de farol y Lumiere es prudente
