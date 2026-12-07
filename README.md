# ANAX · Landing de la empresa

Portada principal de ANAX: software a medida + carrusel con los productos (ANAX Reservas y ANAX Firma).
Mismo sistema visual que las dos landings de producto: zonas negras arriba y abajo, papel en medio,
Unbounded en titulares, Instrument Sans para leer, píldoras blancas y la X azul `#2e7bff` como único acento.

HTML + CSS + JS sin dependencias ni build.

- `index.html` — todo el contenido
- `assets/css/anax.css` — estilos
- `assets/js/main.js` — carrusel, apariciones al hacer scroll, formulario → WhatsApp, botón flotante móvil

## Ver en local

```bash
python3 -m http.server 8080
```

## Desplegar en Easypanel

App desde este repo con el `Dockerfile` incluido (nginx, puerto 80).

## Pendiente de revisar

- Enlaces legales del pie (`href="#"`).
- Fotos del equipo (ahora salen iniciales).
- Datos de la ficha del hero y del carrusel: son de ejemplo (ficticios).
