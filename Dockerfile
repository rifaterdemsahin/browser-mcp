FROM nginx:alpine
COPY index.html capabilities.html waiting.html usecases.html styles.css menu.js /usr/share/nginx/html/
COPY images/ /usr/share/nginx/html/images/
EXPOSE 80
