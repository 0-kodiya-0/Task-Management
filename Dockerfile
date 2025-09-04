FROM node:23-alpine AS base

ENV NODE_ENV=production

WORKDIR /app

COPY ["package.json", "package-lock.json*", "./"]
COPY ["frontend/package.json", "./frontend/"]
COPY ["backend/package.json", "./backend/"]

FROM base AS deps

RUN npm install --include=dev

COPY . .

FROM deps AS frontend-builder

WORKDIR /app

# Build frontend
RUN npm run build:frontend

FROM deps AS backend-builder

WORKDIR /app

# Build backend
RUN npm run build:backend

FROM nginx:alpine AS frontend-production

COPY --from=frontend-builder /app/frontend/dist /usr/share/nginx/html

# Copy custom nginx configuration
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

FROM node:23-alpine AS backend-production

WORKDIR /app

# Copy built backend files
COPY --from=backend-builder /app/backend/dist ./dist
COPY --from=backend-builder /app/backend/package.json ./
COPY --from=backend-builder /app/package-lock.json ./

# Install only production dependencies
RUN npm ci --omit=dev && npm cache clean --force

# Set environment variables
ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

CMD ["node", "dist/index.cjs"]
