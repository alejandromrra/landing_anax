# ANAX · Landing de la empresa — imagen de producción para Easypanel (o cualquier host con Docker).
# Web estática (HTML + CSS + JS) servida con nginx. Sin build ni dependencias.
FROM nginx:1.27-alpine

# Puerto en el que escucha nginx. En Easypanel, el dominio debe apuntar a este puerto.
ENV PORT=80

# La imagen oficial de nginx sustituye ${PORT} en las plantillas al arrancar.
RUN rm -f /etc/nginx/conf.d/default.conf
COPY deploy/nginx.conf.template /etc/nginx/templates/default.conf.template

COPY index.html favicon.svg /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider "http://127.0.0.1:${PORT}/salud" || exit 1
