# Stage 1: Install dependencies & build
FROM node:18-alpine AS builder

# Tetapkan direktori kerja
WORKDIR /app

# Atur environment
ENV NODE_ENV=production

# Salin hasil build dan aset statis
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

RUN npm run build

# Salin manifest dan lockfile untuk install production deps
COPY --from=builder /app/package.json /app/yarn.lock ./

# Install semua dependencies
RUN npm install --frozen-lockfile --production

# Buka port aplikasi
EXPOSE 3000

# Jalankan aplikasi
CMD ["next", "start"]