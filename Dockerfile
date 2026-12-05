FROM nginx:alpine
COPY index.html capabilities.html styles.css menu.js /usr/share/nginx/html/
EXPOSE 80
