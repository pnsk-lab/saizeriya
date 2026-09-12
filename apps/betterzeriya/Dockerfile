FROM node:24-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/betterzeriya/package.json apps/betterzeriya/package.json
COPY apps/betterzeriya-server/package.json apps/betterzeriya-server/package.json
COPY packages/client/package.json packages/client/package.json
COPY packages/server/package.json packages/server/package.json

RUN npm ci

FROM deps AS build

COPY . .

RUN npm run --workspace=saizeriya.js build
RUN npm run --workspace=betterzeriya build
RUN NODE=1 NITRO_PRESET=node-server npm run --workspace=betterzeriya-server build

FROM node:24-alpine AS runtime

ENV HOST=0.0.0.0
ENV NODE_ENV=production
ENV PORT=3000

WORKDIR /app

COPY --from=build /app/apps/betterzeriya/build ./betterzeriya-build
COPY --from=build /app/apps/betterzeriya-server/.output ./betterzeriya-server-output
COPY apps/betterzeriya-server/docker-entry.mjs ./docker-entry.mjs

EXPOSE 3000

CMD ["node", "docker-entry.mjs"]
