FROM node:16
WORKDIR /app

COPY ./package*.json ./

RUN npm install
RUN npm install nodemon
COPY . .
EXPOSE 7000

CMD ["npm","run","dev"]
