#build
FROM node:22-alpine AS build
WORKDIR /app

COPY owmq-frontend/package*.json ./
RUN npm ci

COPY owmq-frontend/ ./

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

#runs typescript linter then build into dist folder
RUN npm run build 

#run
FROM nginx:alpine AS run

#move custom config into defaults, then copy dist to default director nginx serves from
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /app/www

EXPOSE 80

#nginx:alpine image does this, but explicitly written for clarity
#g flag with dameon off; argument forces nginx to run in foreground, stopping docker from killing container since main process is running
CMD ["nginx", "-g", "daemon off;"]