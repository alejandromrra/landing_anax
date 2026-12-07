# ANAX · Landing de la empresa

Portada principal de ANAX: software a medida + carrusel con los productos (ANAX Reservas y ANAX Firma).
Mismo sistema visual que las dos landings de producto: zonas negras arriba y abajo, papel en medio,
Unbounded en titulares, Instrument Sans para leer, píldoras blancas y la X azul `#2e7bff` como único acento.

HTML + CSS + JS sin dependencias ni build.

- `index.html` — todo el contenido
- `assets/css/anax.css` — estilos
- `assets/js/main.js` — carrusel, apariciones al hacer scroll, formulario → WhatsApp, botón flotante móvil
- `Dockerfile` y `deploy/nginx.conf.template` — imagen de producción

## Ver en local

```bash
python3 -m http.server 8080
```

## Publicar en Easypanel

El repositorio incluye un `Dockerfile` listo para Easypanel (nginx sirviendo la web estática).

1. En Easypanel, abre tu proyecto (o crea uno) y dentro crea un servicio **App**.
2. En **Source**, elige **GitHub**, el repositorio `alejandromrra/landing_anax` y la rama `main`.
   (Si el repositorio es privado, conecta antes tu cuenta de GitHub en Easypanel.)
3. En **Build**, selecciona **Dockerfile** (ruta `Dockerfile`).
4. En **Domains**, deja el dominio que te propone o añade el tuyo, apuntando al puerto **80**.
5. Pulsa **Deploy**. En un minuto la web está en el dominio.

No necesita volúmenes, base de datos ni variables de entorno.

- Variable opcional `PORT` (por defecto `80`): si la cambias, apunta el dominio a ese puerto.
- `GET /salud` responde `ok` y lo usa el healthcheck de Docker.
- Para que cada push a `main` se publique solo, activa **Auto Deploy** en el servicio.

Probarlo con Docker en local:

```bash
docker build -t anax-landing .
docker run --rm -p 8080:80 anax-landing
```

## Pendiente de revisar

- Enlaces legales del pie (`href="#"`).
- Fotos del equipo (ahora salen iniciales).
- Datos de la ficha del hero y del carrusel: son de ejemplo (ficticios).
