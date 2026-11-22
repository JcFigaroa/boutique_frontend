# ---------- Stage 1: build the React app with Node ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install packages first (Docker caches this step if package files don't change)
COPY package*.json ./
RUN npm ci

# Copy the rest of the source code and build
COPY . .
ARG VITE_API_URL=http://localhost:5267/api
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# ---------- Stage 2: serve the built files with nginx ----------
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
