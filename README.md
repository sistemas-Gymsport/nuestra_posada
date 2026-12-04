# Invitación digital · Posada Navideña 2026 · GYMSPORT & GEO GYM

Invitación web interactiva (React + Vite, JavaScript/JSX y CSS nativo) para la Posada Navideña 2026 y el 18.º aniversario de GYMSPORT. Todo es frontend estático: no hay backend, base de datos ni formularios.

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # compilación de producción en dist/
npm run preview  # revisar la compilación localmente
```

## Dónde se edita la información

Todo el contenido del evento está en **`src/config/eventConfig.js`**: textos, fecha, horarios, itinerario, rutas de logotipos, archivo de calendario y parámetros de animación.

### Ubicación del salón

En `src/config/eventConfig.js`:

```js
location: {
  venueName: 'Nombre del salón',
  address: 'Calle, número, colonia, Querétaro, Qro.',
  mapsUrl: 'https://maps.app.goo.gl/xxxxxxxx',
},
```

- Mientras los tres valores estén vacíos se muestra «Próximamente te compartiremos la ubicación de nuestra celebración».
- El botón «Ver ubicación» sólo aparece si `mapsUrl` es un enlace `https` de Google Maps (`google.com`, `google.com.mx`, `maps.app.goo.gl`, `goo.gl`).
- El nombre y la dirección también se incluyen automáticamente en el archivo `.ics` de «Agregar a mi calendario».

## Música de fondo

Coloca la canción en **`public/audio/cancion_mp3.mp3`**. Empieza a sonar al pulsar «Abrir mi invitación» (o «Omitir animación»), se repite en loop y no tiene controles. Se silencia sola si el invitado cambia de app o pestaña y continúa al volver. Para cambiar el volumen o desactivarla: `music` en `src/config/eventConfig.js`.

## Publicar en Vercel

1. Sube esta carpeta (`invitacion-posada`) a un repositorio de GitHub, GitLab o Bitbucket.
2. En Vercel: **Add New → Project**, importa el repositorio y, si el repositorio contiene más carpetas, define **Root Directory = `invitacion-posada`**.
3. Configuración (ya incluida en `vercel.json`): Framework **Vite**, Install `npm install`, Build `npm run build`, Output `dist`.
4. Deploy. No se requieren variables de entorno ni servicios de pago.

### Imagen de WhatsApp / Open Graph

WhatsApp y otras redes necesitan la URL **absoluta** de `og-image.jpg`. La compilación la genera así:

- En Vercel (producción) se usa automáticamente el dominio de producción del proyecto (`VERCEL_PROJECT_PRODUCTION_URL`).
- Si usas un dominio propio, agrega en Vercel → Settings → Environment Variables: `SITE_URL = https://tu-dominio.com` y vuelve a desplegar.
- Si no hay ninguno de los dos (por ejemplo, compilación local), la imagen queda con ruta relativa `/og-image.jpg`.

Después de publicar, puedes comprobar la vista previa con el depurador de Facebook (developers.facebook.com/tools/debug); WhatsApp guarda en caché la previsualización, así que conviene revisarla antes de compartir el enlace por primera vez.

## Estructura

```
public/            logotipos oficiales optimizados, og-image.jpg, favicon.svg
src/config/        eventConfig.js (datos centralizados)
src/components/
  invitation/      sobre de apertura
  sections/        portada, 18 años, mensaje, cuenta regresiva, fecha y lugar,
                   itinerario, sorteo, espíritu navideño, cierre
  decorations/     SVG: ramas de pino, esferas, luces, regalos, árbol, ornamentos
  animations/      canvas de nieve y partículas doradas, confeti
  ui/              logotipos y barra de progreso
src/hooks/         revelado por scroll, parallax, línea de tiempo, movimiento reducido
src/utils/         generación ICS, validación de Google Maps, utilidades de dispositivo
src/styles/        variables, global, animaciones, apertura, secciones, responsive
```

## Notas

- La cuenta regresiva apunta a `2026-12-11T16:00:00-06:00` (hora de Querétaro) y muestra «¡Llegó el gran día de nuestra celebración!» al llegar la fecha.
- El archivo de calendario no define hora de término porque sólo se conoce el horario de la comida.
- Con «Reducir movimiento» activado en el dispositivo, se desactivan nieve, partículas y animaciones intensas.
