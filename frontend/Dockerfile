FROM node:20-alpine3.20

WORKDIR /app

COPY package*.json .

RUN npm install

COPY public public
COPY src src
COPY .env .env
COPY index.html index.html

COPY tsconfig.json tsconfig.json
COPY tsconfig.app.json tsconfig.app.json
COPY tsconfig.node.json tsconfig.node.json
COPY vite.config.ts vite.config.ts

EXPOSE 4173

RUN npm run build

CMD ["npm", "run", "start"]
