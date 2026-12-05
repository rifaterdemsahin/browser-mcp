FROM nginx:alpine
COPY index.html capabilities.html waiting.html styles.css menu.js /usr/share/nginx/html/
EXPOSE 80
