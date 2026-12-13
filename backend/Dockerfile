# syntax=docker/dockerfile:1
# ---------------------------------------------------------------
# MegaByte API — imagem de produção (multi-stage)
# ---------------------------------------------------------------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Build: gera o Prisma Client e compila o TypeScript.
# Também é usada pelo serviço "migrate" do docker-compose (precisa da CLI do Prisma).
FROM deps AS build
COPY . .
RUN npm run build

# Runtime enxuto: apenas dependências de produção + código compilado.
FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3333
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3333/api/v1/health || exit 1
CMD ["node", "dist/server.js"]
