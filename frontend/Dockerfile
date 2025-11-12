# ---- Stage 1: Build ----
FROM node:20-alpine AS build

# Робоча директорія всередині контейнера
WORKDIR /app

# Копіюємо package.json та package-lock.json (або yarn.lock)
COPY package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо весь проект
COPY . .

# Збираємо Vite проект для production
RUN npm run build

# ---- Stage 2: Serve ----
FROM nginx:stable-alpine

# Копіюємо зібраний проект у папку nginx для статичних файлів
COPY --from=build /app/dist /usr/share/nginx/html

# Копіюємо кастомний конфіг nginx, якщо потрібно (опціонально)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Відкриваємо порт 80
EXPOSE 80

# Команда для запуску nginx
CMD ["nginx", "-g", "daemon off;"]
