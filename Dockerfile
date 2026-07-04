# Stroke & Signal — Portfolio Website
# Lightweight static site image served via nginx

FROM nginx:alpine

# Remove default nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy our website files into nginx's web root
COPY webapp/ /usr/share/nginx/html/

# Optional: custom nginx config (gzip, caching, health endpoint)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -q --spider http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
