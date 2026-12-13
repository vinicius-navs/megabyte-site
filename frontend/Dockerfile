# syntax=docker/dockerfile:1
# ---------------------------------------------------------------
# MegaByte — site (build estático pré-renderizado servido pelo Nginx)
# ---------------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Variáveis públicas do site (embutidas no build — nunca coloque segredos aqui).
ARG VITE_SITE_URL=""
ARG VITE_API_URL="/api/v1"
ARG VITE_WHATSAPP_NUMBER=""
ARG VITE_INSTAGRAM_URL=""
ARG VITE_INSTAGRAM_HANDLE=""
ARG VITE_CONTACT_EMAIL=""
ENV VITE_SITE_URL=$VITE_SITE_URL \
    VITE_API_URL=$VITE_API_URL \
    VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER \
    VITE_INSTAGRAM_URL=$VITE_INSTAGRAM_URL \
    VITE_INSTAGRAM_HANDLE=$VITE_INSTAGRAM_HANDLE \
    VITE_CONTACT_EMAIL=$VITE_CONTACT_EMAIL
RUN npm run build

FROM nginx:1.29-alpine AS runtime
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
