# ---------- Build Stage ----------
FROM node:20-alpine AS build

WORKDIR /app

# copy package files
COPY package*.json ./

# install dependencies
RUN npm install

# copy project files
COPY . .

# build production app
RUN npm run build



# ---------- Production Stage ----------
FROM node:20-alpine

WORKDIR /app

# install static server
RUN npm install -g serve

# copy built app
COPY --from=build /app/dist ./dist

EXPOSE 3000

# start server
CMD ["serve", "-s", "dist", "-l", "3000"]
