# Use a small Node image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /usr/src/app

# Copy package files first (better for caching)
COPY package*.json ./

# Install production dependencies
RUN npm install --only=production

# Copy the rest of the app source code
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Start the app
CMD ["node", "server.js"]
