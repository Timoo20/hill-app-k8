FROM node:20-alpine

# Install nginx
RUN apk add --no-cache nginx

WORKDIR /app

COPY app/package.json .
RUN npm install

COPY app/ .
COPY pm2/ecosystem.config.js .
COPY nginx/default.conf /etc/nginx/http.d/default.conf

RUN npm install -g pm2

EXPOSE 80

CMD nginx && pm2-runtime ecosystem.config.js
