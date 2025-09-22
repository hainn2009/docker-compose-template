FROM node:22-alpine AS base
WORKDIR /usr/src/app
COPY package*.json ./

# ========================
# Stage: Development
# ========================
FROM base AS dev
RUN npm install
COPY . . 
# expose here only for reference, real exposed in docker-compose
EXPOSE 3000 9229
CMD ["npm", "run", "dev"]

# ========================
# Stage: Production
# ========================
FROM base AS prod
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
