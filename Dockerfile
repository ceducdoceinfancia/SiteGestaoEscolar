# Use a lightweight Node.js 20 image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Ensure 'data' and 'assets/images' directories exist and have proper permissions
RUN mkdir -p data assets/images data/private_uploads && \
    chmod -R 777 data assets/images

# Expose the application port
EXPOSE 3000

# Start the server
CMD ["npm", "start"]
