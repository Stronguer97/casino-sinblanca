# Casino Sinblanca

App de Android (Capacitor) con juegos de casino de mentira. Todo el texto, en español de España.

- `www/index.html`: la tragaperras, la caja, las novedades y las actualizaciones. Sin compilar. Única librería permitida: PixiJS, guardada en `www/` para funcionar sin conexión.
- `www/entrada.js` y `entrada.css`: la fachada animada y los botones de píxeles. `www/sonido.js`: todos los efectos, generados sin archivos.
- `arte/`: dibuja las capas de `www/img/`. No van a mano: se cambia el dibujo y se ejecuta `sh arte/generar.sh`.
- `android/`: proyecto nativo. `UpdaterPlugin.java` descarga e instala las actualizaciones.
- `.github/workflows/apk.yml`: cada subida a `main` compila, firma y publica la versión `0.1.N`.
- Firma: está solo en el secreto `FIRMA` de GitHub. Nunca se escribe en el repositorio.
- `docs/backlog.md`: etapas y límite de alcance. Leerlo antes de añadir nada.

## Reglas

- El mensaje del commit sale en la app como novedades de la versión: escribirlo para quien juega. Las líneas `Co-Authored-By` y `Claude-Session` se quitan solas.
- No cambiar `appId`, la clave de firma ni la clave de guardado `sinblanca1`: se perderían las actualizaciones o las partidas.
- El repositorio es la fuente de actualizaciones y debe ser público. No subir nada privado.
- La tragaperras devuelve el 94,4 % exacto. Si se tocan `STR` o `PAY`, recalcularlo y corregir el texto de Premios.
- Nunca dinero real, anuncios ni marcas reales de bancos.
