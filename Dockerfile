# Use official Node runtime
FROM node:18

# Set working directory inside container
WORKDIR /usr/src/app

# Copy dependency files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your app
COPY . .

# Cloud Run uses port 8080
ENV PORT=8080
EXPOSE 8080

# Set env to production
ENV NODE_ENV=production

# Start the app
CMD ["node", "app.js"]
