# stage 1
FROM node:26-slim AS build
WORKDIR /backend
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
# stage 2
FROM node:26-slim
WORKDIR /backend
ENV NODE_ENV=production
COPY --from=build /backend/dist ./dist
COPY --from=build /backend/package.json /backend/package-lock.json ./
COPY --from=build /backend/migrations ./migrations
RUN npm ci --omit=dev
CMD ["node", "dist/index.js"]